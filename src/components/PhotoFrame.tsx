/**
 * Empty-state photo frame. Reserves visible space when an article has no
 * hero image so the editorial grid keeps its rhythm and editors notice the
 * missing photo. Three sizes — match the consumer's layout.
 */
export function PhotoFrame({
  aspect = "16/10",
  label = "Photo",
  className = "",
}: {
  aspect?: "16/10" | "4/3" | "1/1" | "3/4";
  label?: string;
  className?: string;
}) {
  const aspectClass =
    aspect === "4/3" ? "aspect-[4/3]" :
    aspect === "1/1" ? "aspect-square" :
    aspect === "3/4" ? "aspect-[3/4]" :
    "aspect-[16/10]";

  return (
    <div
      className={`${aspectClass} w-full bg-[#f1ece0] border border-rule flex items-center justify-center select-none ${className}`}
      aria-label="Photo placeholder"
      role="img"
    >
      <div className="text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="w-8 h-8 mx-auto text-neutral-400"
        >
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <circle cx="9" cy="11" r="1.5" />
          <path d="M3 17l5-5 4 4 3-3 6 6" />
        </svg>
        <p className="eyebrow mt-2 text-neutral-400">{label}</p>
      </div>
    </div>
  );
}
