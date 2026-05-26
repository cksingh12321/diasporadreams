/**
 * Split rendered article HTML at the closing tag of the Nth top-level
 * paragraph so an ad slot can be inserted between two HTML chunks while
 * preserving the document structure. If the body has fewer paragraphs than
 * `n`, returns the whole body and an empty tail (the ad is then suppressed).
 */
export function splitAfterParagraph(html: string, n: number): [string, string] {
  let count = 0;
  const re = /<\/p>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    count++;
    if (count === n) {
      const cut = m.index + m[0].length;
      return [html.slice(0, cut), html.slice(cut)];
    }
  }
  return [html, ""];
}
