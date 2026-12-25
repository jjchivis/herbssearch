// Run with: npm run test:newsletter (practice database only). Uses a made-up
// issue date and its own @newsletter-test.invalid people, and removes them.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { NEWSLETTER_ISSUES } from "@/content/newsletters";
import { prisma } from "@/lib/prisma";
import { EmailRejectedError, type Message } from "./email";
import { approvalState, approveIssue, cancelApproval, newsletterMode, sendDueIssues, sendIssue, sendTestIssue } from "./newsletter";

const issue = NEWSLETTER_ISSUES.find((i) => i.slug === "2027-01")!;
const DUE = new Date("2027-01-01T05:00:00Z");
const EARLY = new Date("2027-01-01T04:59:59Z");
const DOMAIN = "@newsletter-test.invalid";
const mine = { email: { endsWith: DOMAIN } };
const yes = { marketingConsent: true, emailVerifiedAt: new Date() };

let outbox: Message[] = [];
const ours = () => outbox.map((m) => m.to).filter((to) => to.endsWith(DOMAIN)).sort();
const send = async (m: Message) => void outbox.push(m);
const run = (over = {}) => sendIssue(issue, { send, pauseMs: 0, now: DUE, ...over });
const clear = () => prisma.newsletterDelivery.deleteMany({ where: { issue: issue.slug } });

before(async () => {
  assert.equal(newsletterMode(), "practice");
  await prisma.subscriber.deleteMany({ where: mine });
  await clear();
  await cancelApproval(issue);
  await prisma.subscriber.createMany({
    data: [
      { email: `a${DOMAIN}`, source: "test", ...yes },
      { email: `b${DOMAIN}`, source: "test", ...yes },
      { email: `unconfirmed${DOMAIN}`, source: "test", marketingConsent: true },
      { email: `waitlist-only${DOMAIN}`, source: "test", launchNotify: true, emailVerifiedAt: new Date() },
      { email: `left${DOMAIN}`, source: "test", ...yes, unsubscribedAt: new Date() },
    ],
  });
});
after(async () => {
  await clear();
  await cancelApproval(issue);
  await prisma.subscriber.deleteMany({ where: mine });
  await prisma.$disconnect();
});

test("nothing goes out without approval, or before midnight Eastern on the date", async () => {
  await assert.rejects(run(), /approved/);
  assert.deepEqual(await sendDueIssues({ send, pauseMs: 0, now: DUE }), [{ issue: "2027-01", approval: "none" }]);
  await approveIssue(issue);
  await assert.rejects(run({ now: EARLY }), /before/);
  assert.deepEqual(await sendDueIssues({ send, pauseMs: 0, now: EARLY }), []);
  assert.equal(outbox.length, 0);
});

test("editing the issue after approval stops it", async () => {
  assert.equal(await approvalState(issue), "approved");
  const edited = { ...issue, subject: "Something else" };
  assert.equal(await approvalState(edited), "changed");
  await assert.rejects(sendIssue(edited, { send, pauseMs: 0, now: DUE }), /approved/);
});

test("the timer sends only to confirmed newsletter subscribers, each with their own link", async () => {
  await sendDueIssues({ send, pauseMs: 0, now: DUE });
  assert.deepEqual(ours(), [`a${DOMAIN}`, `b${DOMAIN}`]);
  const [a, b] = outbox.filter((m) => m.to.endsWith(DOMAIN));
  const link = (m: Message) => m.html.match(/\/email\/preferences\?s=[^"]+/)![0];
  assert.notEqual(link(a), link(b));
  assert.ok(a.headers!["List-Unsubscribe"].includes("/api/email/unsubscribe"));
  assert.notEqual(a.idempotencyKey, b.idempotencyKey);
});

test("a second run sends nothing", async () => {
  outbox = [];
  assert.equal((await run()).sent, 0);
  assert.equal(outbox.length, 0);
});

test("two runs at the same moment don't email anyone twice", async () => {
  await clear();
  outbox = [];
  await Promise.all([run(), run(), run()]);
  assert.deepEqual(ours(), [`a${DOMAIN}`, `b${DOMAIN}`]);
});

test("refused emails are retried; unclear ones wait, then retry only within a day", async () => {
  await clear();
  outbox = [];
  const flaky = async (m: Message) => {
    if (m.to.startsWith("a@")) throw new EmailRejectedError(422, "no");
    if (m.to.startsWith("b@")) throw new Error("timeout");
    outbox.push(m);
  };
  const first = await run({ send: flaky });
  assert.equal(first.failed, 1);
  assert.equal(first.unclear, 1);

  outbox = [];
  await run();
  assert.deepEqual(ours(), [`a${DOMAIN}`]);

  const b = await prisma.subscriber.findUniqueOrThrow({ where: { email: `b${DOMAIN}` } });
  const age = (hours: number) =>
    prisma.newsletterDelivery.updateMany({ where: { subscriberId: b.id }, data: { claimedAt: new Date(Date.now() - hours * 3_600_000) } });
  outbox = [];
  await age(30);
  await run();
  assert.deepEqual(ours(), []);
  await age(1);
  await run();
  assert.deepEqual(ours(), [`b${DOMAIN}`]);
});

test("someone who unsubscribes during the run isn't emailed", async () => {
  await clear();
  outbox = [];
  await run({
    send: async (m: Message) => {
      outbox.push(m);
      const other = m.to === `a${DOMAIN}` ? `b${DOMAIN}` : `a${DOMAIN}`;
      if (m.to.endsWith(DOMAIN)) await prisma.subscriber.updateMany({ where: { email: other }, data: { unsubscribedAt: new Date() } });
    },
  });
  assert.equal(ours().length, 1);
});

test("a test copy is marked and isn't recorded", async () => {
  await clear();
  outbox = [];
  assert.equal((await sendTestIssue(issue, "guest@example.com", send)).hasWorkingUnsubscribe, false);
  assert.equal((await sendTestIssue(issue, `a${DOMAIN}`, send)).hasWorkingUnsubscribe, true);
  assert.ok(outbox.every((m) => m.subject.startsWith("[Test] ")));
  assert.equal(await prisma.newsletterDelivery.count({ where: { issue: issue.slug } }), 0);
});

test("previews and plain local copies can't send", async () => {
  const saved = process.env.NEWSLETTER_PRACTICE;
  delete process.env.NEWSLETTER_PRACTICE;
  try {
    assert.equal(newsletterMode(), "off");
    await assert.rejects(run(), /can't be sent/);
  } finally {
    process.env.NEWSLETTER_PRACTICE = saved;
  }
});
