# Look and feel — the brief

The Art Director reads this file first. It says what the owner wants the magazine to look and feel like, and how far today's site is from it.

## The reference

*Computer + Video Games*, issue 89, March 1989 (100 pages). The owner named it on 2026-12-02 (D-012). It is the issue where "The YOB" first answers the Mailbag, so it is the direct ancestor of our Yob.

The PDF is the owner's copy. It stays outside the repo. The session that runs a team review may render pages from it and give you the image paths. With no images, work from this text and say so under NOT CHECKED.

Pages worth a look: 1 (cover), 4–5 (contents), 8 (Fax), 15 (the reviews index with reviewer photos), 16–20 (a review with its score box), 55–56 (Mailbag), 86–96 (Mean Machines), 97 (Next Month).

## What the reference does

1. **Bright paper.** White or cream pages. Loud flat colours on top: red, cyan-blue, hot pink, yellow, green.
2. **Pictures lead.** About half of each editorial page is screenshots, each with a joke caption.
3. **Shapes.** Circles, triangles, tilted blocks, stripes, halftone dots. Headline letters filled with texture.
4. **A sticker logo for each section.** "Reviews" is a yellow circle, "Fax" a red square, "Mailbag" is hand-drawn.
5. **Short text.** Four or five narrow columns. A review has a header box (supplier, price, reviewer) and a score box (graphics, sound, value, playability, overall, in %). A "C+VG HIT!" stamp marks the best.
6. **People.** Reviewers have photos, nicknames and favourite games. The staff tease each other in print.
7. **Readers take part.** Competitions, a voting coupon, a T-shirt for the best letter. YOB's replies are one to three bold sentences.
8. **A painted cover.** An airbrushed monster, a dashed yellow border, chunky red cover lines, a price.

## Our sections map to it

| C+VG #89 | CTRL+WATCH |
|---|---|
| Fax | Now Loading |
| Reviews | Player Profiles |
| Charts | High Scores |
| Mailbag | Yob's Save Point |

## The gap

Measured on issue #021 on 2026-12-02. The first view was read again on 2026-12-23.

- The page is a dark neon "terminal". The reference is bright paper.
- The issue has 0 `<img>` tags. The reference is half pictures.
- One long text column. A review runs about 800 words.
- One visual style for every section. No section logos.
- No reviewer personas.
- Yob's replies run 150 words or more.
- Issues #020 and #021 open with the masthead and the tabs out of the first view.
- The closest part today is the painted splash cover. On the #018 cover the flash text runs out of its starbursts.

## The 1989 checklist

You score a page against these seven points. Each is a yes or a no, with evidence. A page **matches** when every point that applies to it is a yes.

1. **Paper:** the page background is light and the body text is dark.
2. **Pictures:** every screen of editorial content shows at least one picture. On a phone (owner, 2026-12-24, D-050): a new-look issue shows no more than about one and a half screens with no picture. The rule for a desktop stays. What counts as a picture (owner, 2026-12-25, D-051): a Player Card, a painted cover, a sticker, a drawn sign, Yob, and a score graphic (the ranking chart, the round bars of a Boss Fight, a score box).
3. **First view:** the masthead and the section navigation are in the first view, on a desktop and on a phone.
4. **Section identity:** each section has its own logo or colour block, not one shared style.
5. **Short text:** body text sits in two or more columns on a desktop, and no block runs past about 150 words without a picture, a box or a pull quote. Exception (owner, 2026-12-24, D-049): reader letters and parody ads sit in one column on a desktop. Each letter and each ad is a box of its own, as in the mockup that the owner approved.
6. **People:** a review shows who reviewed it. How a new-look issue meets it (owner, design of 2026-12-24): each review prints "Reviewed by: the C+W desk", and Yob gives a second opinion. No reviewer persons are invented.
7. **Readers:** the page shows one way for a reader to take part.

## Limits

- **Pictures of YouTube videos.** A thumbnail or a screenshot of someone's video is their work. No plan may use one before the owner says yes. Ask it as a decision.
- **Phones first.** A change that makes a page hard to read on a phone is a serious miss.
- **Old issues.** Issue HTML that is already published is not edited by hand. A change for all issues goes in `public/issues/_shell.css`. The look of a new issue (#023 and later) lives in `public/issues/_look89.css`; the `ctrlwatch-html-generation` skill and its skeleton say how to build the page.
- **The new look exists.** The issue pages of #023 and later, and of the rebuilt old issues (#021 was the first), are bright by default (`public/issues/_look89.css`; the page to look at is `/issues/021/`). The other pages and the old issues have the `[MAGAZINE]` mode, which gives a light serif page (`src/styles/print-mode.css`, and the `html.mode-print` rules in `public/issues/_shell.css`). Look at both before you propose a new bright theme.
- **Voice stays.** The words and the scoring rubric are the Editor-in-Chief's.
