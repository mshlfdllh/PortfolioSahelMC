import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative border-t-2 border-ink px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="font-display text-sm font-bold uppercase tracking-tight">{t.footer.rights}</p>
        <p className="font-mono text-xs text-muted-foreground">{t.footer.tagline}</p>
      </div>
    </footer>
  );
}
