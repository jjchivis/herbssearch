// Run with: npm run test:waitlist
import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidEmail, normalizeEmail, cleanFirstName, cleanSource, referrerHostOf, parseSurvey, looksAutomated } from "./validation";
import { checkConfirmToken, checkPreferencesToken, confirmToken, preferencesToken, subscriberIdFromSurveyRef, surveyRef } from "./tokens";
import { toCsv } from "./csv";

test("emails are trimmed and lower-cased, tags and dots kept", () => {
  assert.equal(normalizeEmail("  Jane.Doe+Herbs@Example.COM "), "jane.doe+herbs@example.com");
  assert.equal(normalizeEmail(42), "");
});

test("email validation accepts real addresses and rejects junk", () => {
  for (const ok of ["a@b.co", "jane.doe+herbs@example.com", "x@mail.example.org"]) assert.ok(isValidEmail(ok), ok);
  for (const bad of ["", "plainaddress", "a@b", "a@b.c", "a b@c.com", "a@@b.com", ".a@b.com", "a..b@c.com", "a@-b.com", "<a>@b.com", `${"a".repeat(65)}@b.com`, "a@b.123"])
    assert.ok(!isValidEmail(bad), bad);
});

test("first names are cleaned and capped", () => {
  assert.equal(cleanFirstName("  <b>Ana</b>  "), "bAna/b");
  assert.equal(cleanFirstName("   "), null);
  assert.equal(cleanFirstName("x".repeat(100))?.length, 60);
  assert.equal(cleanFirstName(undefined), null);
});

test("unknown sources become 'other'; referrers keep only the host", () => {
  assert.equal(cleanSource("marketplace"), "marketplace");
  assert.equal(cleanSource("evil"), "other");
  assert.equal(referrerHostOf("https://www.Google.com/search?q=private"), "www.google.com");
  assert.equal(referrerHostOf("not a url"), null);
});

test("survey: valid answers pass, unknown choices and >3 priorities fail, empty fails", () => {
  const good = parseSurvey({ botanicals: ["chamomile", "other"], botanicalsOther: " Tulsi ", priorities: ["organic", "affordable"], priceRange: "7-9" });
  assert.ok(good.ok);
  if (good.ok) {
    assert.equal(good.answers.botanicalsOther, "Tulsi");
    assert.equal(good.answers.productOther, null);
  }
  assert.equal(parseSurvey({ botanicals: ["unicorn"] }).ok, false);
  assert.equal(parseSurvey({ priorities: ["organic", "affordable", "selection", "lab-testing"] }).ok, false);
  assert.equal(parseSurvey({ priceRange: "free" }).ok, false);
  assert.equal(parseSurvey({}).ok, false);
  // Write-in is dropped unless "Other" was chosen.
  const noOther = parseSurvey({ channels: ["amazon"], channelsOther: "secret" });
  assert.ok(noOther.ok && noOther.answers.channelsOther === null);
});

test("bot checks: honeypot or a too-fast submission", () => {
  assert.equal(looksAutomated({ website: "", elapsedMs: 5000 }), false);
  assert.equal(looksAutomated({ website: "spam", elapsedMs: 5000 }), true);
  assert.equal(looksAutomated({ elapsedMs: 200 }), true);
  assert.equal(looksAutomated({}), true);
});

test("tokens: confirmation links are tied to the send time; others can't be forged", () => {
  const sent = new Date("2026-12-17T10:00:00Z");
  const t = confirmToken("sub1", sent);
  assert.ok(checkConfirmToken("sub1", sent, t));
  assert.ok(!checkConfirmToken("sub1", new Date(sent.getTime() + 1), t));
  assert.ok(!checkConfirmToken("sub2", sent, t));
  assert.ok(!checkConfirmToken("sub1", null, t));
  assert.ok(checkPreferencesToken("sub1", preferencesToken("sub1")));
  assert.ok(!checkPreferencesToken("sub2", preferencesToken("sub1")));
  assert.equal(subscriberIdFromSurveyRef(surveyRef("sub1")), "sub1");
  assert.equal(subscriberIdFromSurveyRef("sub1.forged"), null);
  assert.equal(subscriberIdFromSurveyRef(undefined), null);
});

test("CSV escapes quotes and neutralises spreadsheet formulas", () => {
  const csv = toCsv(["a", "b"], [["=HYPERLINK(1)", 'say "hi", ok'], [null, 3]]);
  assert.equal(csv, `a,b\r\n'=HYPERLINK(1),"say ""hi"", ok"\r\n,3\r\n`);
});
