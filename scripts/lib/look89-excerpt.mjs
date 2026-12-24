/**
 * The short text of a review file or a fight file: the paragraphs above the
 * cut mark (design section 6, "One text, one home").
 */
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { CUT_MARK } from './look89.mjs';

/** A fault in a content file that the writer must repair. */
export class CutMarkError extends Error {}

const NOT_A_PARAGRAPH = [
  [/^#{1,6}\s/, 'a heading'],
  [/^\|/, 'a table'],
  [/^(?:[-*+]|\d+[.)])\s/, 'a list'],
  [/^>/, 'a quote'],
  [/^(?:```|~~~)/, 'a code block'],
];

/** The markdown above the cut mark. Throws CutMarkError with the reason. */
export function shortMarkdown(body, file) {
  const at = body.indexOf(CUT_MARK);
  if (at === -1) {
    throw new CutMarkError(`${file}: no cut mark. Put one line "${CUT_MARK}" after the short text.`);
  }
  if (body.indexOf(CUT_MARK, at + CUT_MARK.length) !== -1) {
    throw new CutMarkError(`${file}: more than one cut mark.`);
  }
  const short = body.slice(0, at).trim();
  if (!short) throw new CutMarkError(`${file}: no text above the cut mark.`);
  for (const block of short.split(/\n\s*\n/)) {
    for (const [re, what] of NOT_A_PARAGRAPH) {
      if (re.test(block.trimStart())) {
        throw new CutMarkError(`${file}: ${what} above the cut mark. Only paragraphs are allowed there.`);
      }
    }
  }
  return short;
}

let processor;

/** The paragraphs above the cut mark as html: ['<p>…</p>', …]. */
export async function shortParagraphs(body, file) {
  const md = shortMarkdown(body, file);
  processor ??= await createMarkdownProcessor();
  const { code } = await processor.render(md);
  return code.match(/<p>[\s\S]*?<\/p>/g) ?? [];
}
