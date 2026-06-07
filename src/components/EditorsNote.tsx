/**
 * Editor's Note — the homepage voice block.
 *
 * Sits between the trending news strip and the cover story, signalling
 * that this is a publication with a person at the helm — not an
 * algorithmic content feed. Visually distinct from news content:
 * serif italic body, stone-tinted background, left-border ink.
 *
 * Content lives in src/lib/editors-note.ts so updates are single-file
 * edits.
 */
import { CURRENT_NOTE } from "@/lib/editors-note";

export function EditorsNote() {
  const note = CURRENT_NOTE;
  const signature = note.signature || "— The Editor";

  return (
    <aside
      aria-label="Editor's note"
      // Narrow margin-note treatment: pinned right on desktop, full width on mobile.
      // Reads as 'editor's hand in the margin', not as a content block competing
      // with the cover story for attention.
      className="w-full md:w-[28rem] md:ml-auto bg-stone-50 border-l-4 border-ink rounded-r-md px-5 py-4"
    >
      <div className="flex items-baseline justify-between flex-wrap gap-2 mb-2">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.2em] font-semibold text-ink">
          From the editor&apos;s desk
        </p>
        <p className="font-sans-ui text-[11px] text-neutral-500 italic">
          {note.effectiveDate}
        </p>
      </div>

      <div className="font-serif-read text-[14px] leading-snug text-neutral-800 italic space-y-2">
        {note.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <p className="mt-3 font-sans-ui text-[11px] text-neutral-600 font-semibold">
        {signature}
      </p>
    </aside>
  );
}
