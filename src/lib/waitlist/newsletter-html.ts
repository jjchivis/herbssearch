// Turns an issue's HTML file into the two versions an email needs: HTML and
// plain text. No database or network here, so it is easy to test.

const PLACEHOLDER = "{{unsubscribe_url}}";

const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", middot: "·", bull: "•", ndash: "–", mdash: "—",
  rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", rarr: "→", hellip: "…",
};

function decode(text: string) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (whole, name) => ENTITIES[name.toLowerCase()] ?? whole);
}

const escapeAttribute = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Fills in the unsubscribe link and refuses to continue if any other placeholder is left. */
export function personalise(source: string, unsubscribeUrl: string): string {
  // Leave out the author's notes, but keep Outlook's <!--[if mso]> comments.
  const html = source.replace(/<!--(?!\[if|<!\[endif)[\s\S]*?-->/g, "");
  if (!html.includes(PLACEHOLDER)) throw new Error("The newsletter has no {{unsubscribe_url}} link.");
  const filled = html.split(PLACEHOLDER).join(escapeAttribute(unsubscribeUrl));
  const leftover = filled.match(/\{\{[^}]*\}\}/);
  if (leftover) throw new Error(`The newsletter still contains ${leftover[0]}.`);
  return filled;
}

/**
 * The issue as shown on the website: just the newsletter itself, without the
 * lines that only make sense in someone's inbox.
 */
export function webVersion(source: string): string {
  const html = personalise(source, "#").replace(/<!--[\s\S]*?-->/g, "");
  const start = html.search(/<table\b[^>]*class="shell"/);
  const end = html.lastIndexOf("</table>", html.lastIndexOf("</table>") - 1);
  if (start < 0 || end < start) throw new Error("The newsletter has no table with the class \"shell\".");
  return html
    .slice(start, end + "</table>".length)
    .replace(/<p\b[^>]*>\s*You are receiving this email[^<]*<\/p>/, "")
    .replace(/<p\b[^>]*>\s*<a href="#"[^>]*>Unsubscribe<\/a>\s*<\/p>/, "");
}

/** Plain-text version, for mail apps that don't show HTML. */
export function toPlainText(html: string): string {
  const body = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(head|style)[\s\S]*?<\/\1>/gi, "")
    // The hidden preview line and decorations.
    .replace(/<div style="display:none[\s\S]*?<\/div>/gi, "")
    .replace(/<p aria-hidden="true"[\s\S]*?<\/p>/gi, "")
    .replace(/\s+/g, " ")
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href: string, inner: string) => {
      const label = inner.replace(/<[^>]+>/g, "").trim();
      return label ? `${label} (${href.replace(/^mailto:/, "")})` : "";
    })
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|h[1-6]|ul|ol|tr|table)>/gi, "\n\n")
    .replace(/<[^>]+>/g, "");
  return decode(body)
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
