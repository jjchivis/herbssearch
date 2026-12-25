// One entry per newsletter issue, newest first. The email itself is the .html
// file with the same slug in this folder. It must contain {{unsubscribe_url}},
// which is replaced with each person's own link when it is sent.
//
// Never reuse or rename a slug once an issue has gone out: the slug is how the
// site remembers who has already received it.

export type NewsletterIssue = {
  slug: string;
  title: string;
  subject: string;
  /**
   * When it goes out, once approved at /admin/newsletters. Never sent earlier.
   * Midnight Eastern is "T00:00:00-05:00" in winter and "T00:00:00-04:00" in
   * daylight saving time (mid-March to early November).
   */
  sendAt: string;
};

export const NEWSLETTER_ISSUES: NewsletterIssue[] = [
  {
    slug: "2027-01",
    title: "The Botanical Edit, January 2027",
    subject: "The Botanical Edit | Winter Wellness & Botanical Wisdom",
    sendAt: "2027-01-01T00:00:00-05:00",
  },
];

export function findIssue(slug: unknown): NewsletterIssue | null {
  return NEWSLETTER_ISSUES.find((issue) => issue.slug === slug) ?? null;
}

/** True from the issue's date onwards. Before that it is neither emailed nor shown on the site. */
export function isDue(issue: NewsletterIssue, now = new Date()) {
  return now.getTime() >= new Date(issue.sendAt).getTime();
}

/** Issues the public can read at /the-botanical-edit, newest first. */
export function publishedIssues(now = new Date()): NewsletterIssue[] {
  return NEWSLETTER_ISSUES.filter((issue) => isDue(issue, now)).sort((a, b) => Date.parse(b.sendAt) - Date.parse(a.sendAt));
}

/** When the public page and its menu tab first appear. */
export const FIRST_ISSUE_AT = Math.min(...NEWSLETTER_ISSUES.map((issue) => Date.parse(issue.sendAt)));
