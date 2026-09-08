/**
 * Diaspora Voices — reader-contributed stories.
 *
 * An open invitation for ordinary readers (not pitching journalists — that's
 * /write-for-us) to share their own diaspora stories: the crossing, the family
 * history, the first festival abroad, the object they carried. Submissions come
 * in through the StoryForm and land in the /admin/inquiries inbox tagged
 * "diaspora-voices". NOTHING is auto-published: the newsroom reads, edits and
 * publishes the good ones as ordinary articles, then the slug is added below.
 *
 * Mirrors the girmitiya/books topic pattern.
 */
export const DIASPORA_VOICES = {
  intro: [
    "Diaspora Dreams is built on real stories, and the best of them belong to you. Diaspora Voices is where readers tell their own — the family that crossed an ocean, the first Diwali far from home, the grandmother's recipe that survived the move, the object that made the journey when little else did.",
    "You don't need to be a writer. Tell it plainly, in your own words, and our editors will help shape it. We read every submission, lightly edit the ones we run, and publish them here with your name — a growing archive of the diaspora, written by the diaspora.",
  ],
  /** Prompts — a blank box gets nothing; a good prompt gets a story. */
  prompts: [
    "How did your family first leave India — and why?",
    "The one object you (or your parents) carried across, and what became of it.",
    "Your first festival away from home: what was lost, what was improvised, what was found.",
    "The moment you realised you were 'the diaspora'.",
    "A word, a dish or a song that still carries the old country for you.",
    "Going back: what India was, and wasn't, when you returned to visit.",
  ],
  /** Published reader stories, newest first. Added by the newsroom after editing. */
  articleSlugs: [] as string[],
};
