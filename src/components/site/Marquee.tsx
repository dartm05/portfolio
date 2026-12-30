export function Marquee({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  const tones = ["text-primary", "text-on-surface"];
  const dots = ["text-secondary", "text-tertiary"];
  const track = (suffix: string) =>
    items.map((text, i) => (
      <span key={`${suffix}-${i}`} className="flex items-center gap-gutter-xl">
        <span
          className={`px-gutter-lg font-display text-headline-md font-semibold ${tones[i % 2]}`}
        >
          {text}
        </span>
        <span className={`font-label text-label-sm ${dots[i % 2]}`}>◈</span>
      </span>
    ));

  return (
    <div
      className="select-none overflow-hidden border-y border-outline bg-surface-low py-gutter-md"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee-dune items-center gap-gutter-xl hover:[animation-play-state:paused]">
        {track("a")}
        {track("b")}
      </div>
    </div>
  );
}
