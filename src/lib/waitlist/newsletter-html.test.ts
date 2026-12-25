import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { FIRST_ISSUE_AT, NEWSLETTER_ISSUES, publishedIssues } from "@/content/newsletters";
import { BUSINESS_ADDRESS_ONE_LINE } from "@/lib/business";
import { personalise, toPlainText, webVersion } from "./newsletter-html";

test("placeholders: the unsubscribe link is required, escaped, and nothing else may be left", () => {
  assert.equal(personalise('<a href="{{unsubscribe_url}}">x</a>', "https://e.co/?s=1&t=2"), '<a href="https://e.co/?s=1&amp;t=2">x</a>');
  assert.throws(() => personalise("<p>Hi</p>", "https://e.co"), /unsubscribe_url/);
  assert.throws(() => personalise("{{unsubscribe_url}} {{mailing_address}}", "https://e.co"), /mailing_address/);
});

test("author notes are removed but Outlook comments stay", () => {
  const out = personalise("<!-- private {{x}} --><!--[if mso]><i><![endif]-->{{unsubscribe_url}}", "u");
  assert.equal(out, "<!--[if mso]><i><![endif]-->u");
});

test("nothing is public until midnight Eastern on January 1, 2027", () => {
  assert.equal(new Date(FIRST_ISSUE_AT).toISOString(), "2027-01-01T05:00:00.000Z");
  assert.deepEqual(publishedIssues(new Date("2027-01-01T04:59:59Z")), []);
  assert.deepEqual(publishedIssues(new Date("2027-01-01T05:00:00Z")).map((i) => i.slug), ["2027-01"]);
});

for (const issue of NEWSLETTER_ISSUES) {
  test(`issue ${issue.slug} is ready to send`, () => {
    const file = `src/content/newsletters/${issue.slug}.html`;
    assert.ok(existsSync(file));
    assert.match(issue.sendAt, /T\d\d:\d\d:\d\d-0[45]:00$/);
    const eastern = new Date(issue.sendAt).toLocaleString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "numeric", hourCycle: "h23" });
    assert.equal(eastern, "00:00", "sendAt should be midnight Eastern");
    const html = personalise(readFileSync(file, "utf8"), "https://e.co/?s=1&t=2");
    assert.ok(html.includes(BUSINESS_ADDRESS_ONE_LINE), "needs the mailing address");
    assert.ok(!html.includes("EMAIL CAMPAIGN SETUP"));
    assert.ok(Buffer.byteLength(html) < 100_000, "Gmail cuts off emails over about 102 KB");
    const text = toPlainText(html);
    assert.ok(text.includes("Unsubscribe (https://e.co/?s=1&t=2)"));
    assert.ok(text.includes(BUSINESS_ADDRESS_ONE_LINE));
    assert.doesNotMatch(text, /<[a-z]|&[a-z]+;/i);
    const web = webVersion(readFileSync(file, "utf8"));
    assert.doesNotMatch(web, /unsubscribe|receiving this email|<style|<body|\{\{/i);
    assert.equal(web.match(/<table/g)?.length, web.match(/<\/table>/g)?.length);
    assert.equal(web.match(/<h1/g)?.length, 1);
  });
}
