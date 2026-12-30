import type { Content } from "@/content";

export function Footer({ name, footer }: { name: string; footer: Content["footer"] }) {
  return (
    <footer className="relative z-20 border-t border-outline bg-surface-low md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-gutter-md px-gutter-md py-gutter-lg md:px-gutter-lg">
        <p className="font-display text-headline-sm font-semibold text-primary">
          {name}
          {footer.title ? ` · ${footer.title}` : ""}
        </p>
        {footer.note ? (
          <p className="font-label text-label-sm text-on-surface-variant">{footer.note}</p>
        ) : null}
      </div>
    </footer>
  );
}
