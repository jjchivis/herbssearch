# Marketplace waitlist, survey and newsletter

Pre-launch tools for the Herbs Search Marketplace: a waitlist, an optional
consumer survey, a general newsletter sign-up, confirmation emails, and an
admin dashboard. Nothing here sells anything, and nothing here sends the
marketplace launch announcement.

## What's on the site

| Where | What |
|---|---|
| Homepage, below the library statistics | "The Herbs Search Marketplace Is Coming" section with two buttons. No pop-up. |
| Header | "Marketplace · Coming Soon" link to `/marketplace`. |
| `/marketplace` | Hero, six **planned** product categories (botanical illustrations, labelled as such), waitlist form, survey link. |
| `/marketplace/survey` | Six optional questions, about a minute. No health questions; write-ins ask people not to include medical information. |
| Footer (every page except Herbal Kitchen, `/email/*`, `/admin/*`) | "Rooted in Knowledge. Growing Together." newsletter sign-up. |
| `/about` | The same newsletter panel (source `about`), reached from the page's "Subscribe to Our Newsletter" button; the footer copy is hidden there. |
| `/herbal-kitchen` and each recipe page | The same newsletter panel. (The site has no blog yet; add `<NewsletterSignup source="blog" />` there when one exists, and add `"blog"` to `SIGNUP_SOURCES`.) |
| `/privacy` | Privacy Policy describing exactly what these features do. **Review before going live.** |
| `/email/confirm`, `/email/confirmed`, `/email/preferences` | Pages reached from email links. Not indexed. |
| `/admin/marketplace` | Password-protected dashboard with CSV export. |

## How consent works

- **Two separate consents.** `launchNotify` (the one-time marketplace launch
  notice) and `marketingConsent` (newsletter, recipes, offers). The waitlist's
  marketing box is optional and unticked. The newsletter form is marketing
  only. Taking the survey subscribes you to nothing.
- **Double opt-in.** Every sign-up gets a confirmation email. Nobody is sent
  anything else until `emailVerifiedAt` is set by pressing the button on
  `/email/confirm`. (Opening the link does nothing, so email scanners can't
  confirm on someone's behalf.)
- **Repeat sign-ups** get the same on-screen answer as new ones, so the forms
  can't reveal who's on the list. A confirmed address that asks for something
  new, or comes back after unsubscribing, has the request held in
  `pendingLaunchNotify` / `pendingMarketingConsent` until it confirms again.
  At most one confirmation email per address every 10 minutes.
- **Consent record.** `marketingConsentAt`, `marketingConsentSource`
  (`waitlist-checkbox` or `newsletter-form`) and `marketingConsentVersion`
  (date of the wording in `src/lib/waitlist/options.ts`; bump it if the wording
  changes).
- **Unsubscribe.** Every email has a preferences link (keep either list, or
  unsubscribe from all) and `List-Unsubscribe` + `List-Unsubscribe-Post`
  headers for Gmail/Yahoo one-click unsubscribe (`POST /api/email/unsubscribe`).

## Database (migration `20261217120000_marketplace_waitlist`)

Additive only: four new tables, nothing existing changes.

- **Subscriber** — `id`, `email` (trimmed, lower-cased, unique), `firstName`,
  `source`, `utmSource`, `utmMedium`, `utmCampaign`, `referrerHost` (host
  only), `launchNotify`, `waitlistJoinedAt`, `marketingConsent`,
  `marketingConsentAt`, `marketingConsentSource`, `marketingConsentVersion`,
  `pendingLaunchNotify`, `pendingMarketingConsent`, `emailVerifiedAt`,
  `confirmationSentAt`, `unsubscribedAt`, `surveyCompletedAt`, `createdAt`
  (registration date), `updatedAt`.
- **SurveyResponse** — `id`, `subscriberId` (optional, unique: one response per
  subscriber, a second one replaces the first), `productCategories[]`,
  `productOther`, `botanicals[]`, `botanicalsOther`, `purchaseFrequency`,
  `priorities[]` (max 3), `priceRange`, `channels[]`, `channelsOther`, `source`,
  `createdAt`.
- **SurveyStart** — one row when someone gives a first survey answer; used only
  for the completion rate.
- **FormRateLimit** — fixed-window counters. The key is a keyed SHA-256 of the
  form name and IP, so no IP addresses are stored. Old rows are cleared
  automatically.

A survey is linked to a subscriber only by a signed reference: the `hs_survey`
cookie (set for a brand-new waitlist sign-up or after confirming) or the
`?ref=` link in the welcome email. Otherwise it's anonymous.

## Security

- Server-side validation of every field (`src/lib/waitlist/validation.ts`);
  unknown survey choices reject the submission.
- Rate limits per connection: sign-ups 5 / 10 min, survey 5 / hour, email-link
  actions 20 / 10 min, admin sign-in 5 / 15 min.
- Bot checks: hidden honeypot field and a minimum fill time. Bots get a normal
  "success" answer and nothing is stored.
- No public endpoint returns email addresses or survey answers. The only reads
  are the admin pages and CSV exports, which check the admin session.
- Signed tokens (HMAC-SHA256, `EMAIL_TOKEN_SECRET`) for confirm, preferences and
  survey links. Confirmation links only work once and only the newest one works.
- Analytics never receive tokens: query strings are stripped from page views of
  `/email/*`, `/admin/*` and `/marketplace/survey`, and the server-side
  confirmation event doesn't pass the page address.
- CSV exports neutralise spreadsheet formulas.

## Admin dashboard

`/admin/marketplace` (robots.txt already disallows `/admin/`). The live site has
no user accounts yet — the Better Auth sign-in exists only on the marketplace
test branch — so the dashboard uses one password from
`ADMIN_DASHBOARD_PASSWORD`. Sessions last 12 hours, are signed with
`ADMIN_SESSION_SECRET`, and end for everyone if the password changes. Without
both variables every `/admin` page is a 404. When the marketplace launches with
accounts, replace `requireAdmin()` in `src/lib/waitlist/admin-auth.ts` with the
account-based admin check.

Filters: quick ranges, custom from/to dates (whole UTC days), group by
day/week/month. Exports: subscribers (includes emails — keep private) and survey
answers (subscriber id only, no emails).

### Definitions used on the dashboard

| Figure | Definition |
|---|---|
| Waitlist registrations | Everyone with `waitlistJoinedAt` set, confirmed or not, including people who later unsubscribed. |
| Confirmed waitlist | `launchNotify` and confirmed and not unsubscribed — the people who would get the launch notice. |
| Unconfirmed waitlist | `launchNotify` but not confirmed. Not emailed. |
| Newsletter subscribers | `marketingConsent` and confirmed and not unsubscribed. |
| Confirmed subscribers | Confirmed and not unsubscribed, any list. |
| Confirmation rate | Of waitlist sign-ups in the period, the share now confirmed. |
| Survey participation | Of waitlist sign-ups in the period, the share who also answered the survey. |
| Survey completion | Survey starts in the period (first answer given) that were submitted. |
| Answer shares | Share of survey respondents in the period choosing each answer. Multiple-choice answers add up to more than 100%. |

These are sign-ups and opinions, not purchases or revenue. Present them that way
to investors and grant reviewers.

### Analytics events (Vercel Web Analytics custom events)

`marketplace_page_view`, `waitlist_cta_clicked` (`location`),
`waitlist_signup_completed` (`source`, `marketing_opt_in`),
`waitlist_email_confirmed` (server side), `marketplace_survey_started`,
`marketplace_survey_completed` (`linked_to_waitlist`),
`newsletter_signup_completed` (`source`). Each also carries `utm_source` and
`utm_campaign` when the visit arrived with them. No emails, names or survey
answers are ever sent. Each event is sent once per action (a repeat within two
seconds is ignored).

Suggested conversion rates in Vercel Analytics:
- **Marketplace page → waitlist:** `waitlist_signup_completed` (source
  `marketplace`) ÷ `marketplace_page_view`.
- **CTA → waitlist:** `waitlist_signup_completed` ÷ `waitlist_cta_clicked`.
- **Survey completion:** `marketplace_survey_completed` ÷
  `marketplace_survey_started`.
- **Confirmation:** `waitlist_email_confirmed` ÷ `waitlist_signup_completed`
  (the dashboard's database figure is more exact).

Custom events need a Vercel plan that includes them (Pro or above).

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Needed for | Notes |
|---|---|---|
| `RESEND_API_KEY` | Sending email | From Resend, after the domain is verified. Without it in production, sign-ups are still saved but no email goes out (an error is logged). |
| `EMAIL_FROM` | Sending email | e.g. `Herbs Search <hello@herbssearch.com>` — must be on the verified domain. |
| `EMAIL_REPLY_TO` | Optional | e.g. `support@herbssearch.com`. |
| `EMAIL_TOKEN_SECRET` | Signed links, cookie, rate-limit hashing | Random, 32+ characters. Changing it breaks links in emails already sent. |
| `ADMIN_DASHBOARD_PASSWORD` | Dashboard | 12+ characters; long and random. |
| `ADMIN_SESSION_SECRET` | Dashboard | Random, 32+ characters. |
| `EMAIL_LINK_BASE_URL` | Local testing only | Production always links to `https://www.herbssearch.com`. |

## Email setup (before sending to real people)

1. Create a Resend account and add the domain `herbssearch.com` (or a
   subdomain such as `mail.herbssearch.com`).
2. Add the DNS records Resend shows — SPF (TXT) and DKIM (TXT/CNAME) — where the
   domain's DNS is managed, and wait for Resend to show "Verified".
3. Add a DMARC record, starting with monitoring:
   `_dmarc.herbssearch.com TXT "v=DMARC1; p=none; rua=mailto:support@herbssearch.com"`.
   Move to `p=quarantine` once reports look clean.
4. Set `RESEND_API_KEY`, `EMAIL_FROM` and the secrets above in Vercel.
5. Send yourself a test sign-up and check it isn't in spam (Gmail "Show
   original" should show SPF, DKIM and DMARC = PASS).

## Local development

```
npm run dev:waitlist      # http://localhost:3004, uses the marketplace-dev Neon branch
npm run test:waitlist     # unit tests for validation, tokens and CSV
```

`dev:waitlist` goes through `scripts/with-marketplace-env.sh`, which refuses to
run if `.env.marketplace` points at the live database. Without
`RESEND_API_KEY`, emails are printed to the server log.

## Sending the monthly newsletter

`/admin/newsletters` (same password as the dashboard) previews each issue,
sends a test, and takes the owner's approval. Approved issues go out by
themselves at their `sendAt` time to `marketingConsent = true`, confirmed,
not-unsubscribed people.

To add an issue: save the email as `src/content/newsletters/YYYY-MM.html` with
`{{unsubscribe_url}}` as the unsubscribe link, and add an entry with its
subject and `sendAt` to `index.ts` there. Nothing can be sent before `sendAt`,
and editing an approved issue cancels its approval.

- **Public page.** From `sendAt`, each issue can also be read at
  `/the-botanical-edit`, and "The Botanical Edit" appears in the site menu.
  Before then the page answers 404 and nothing links to it. This goes by date
  only; it doesn't wait for the email approval.
- **Timer.** `vercel.json` calls `/api/cron/newsletter` every 10 minutes from
  04:00 to 06:59 UTC, which covers midnight Eastern all year. It sends up to 40
  people per call and keeps trying for 48 hours. Setting `CRON_SECRET` in
  Vercel makes the address refuse other callers; without it, a visit can only
  start a send that is already approved and due.
- **No duplicates.** `NewsletterDelivery` has one row per person per issue,
  written before the email is sent. Refused emails are retried; emails with no
  clear answer are retried only while Resend's idempotency key protects them.
- **Where it works.** Only on the live site. Previews and plain local copies
  refuse, because they share the live database but can't send.
  `npm run dev:waitlist` is a practice copy that prints emails to the log.
- `npm run test:newsletter` tests all of this on the practice database.

## The launch announcement

Not built, on purpose. When the business owner authorises it, send only to
`launchNotify = true AND emailVerifiedAt IS NOT NULL AND unsubscribedAt IS NULL`,
with the same preferences link and unsubscribe headers. Marketing email goes
only to `marketingConsent = true` with the same confirmed / not-unsubscribed
conditions.
