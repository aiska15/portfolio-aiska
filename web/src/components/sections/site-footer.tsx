import { PORTFOLIO_DATA } from "@/data/portfolio";

export function SiteFooter() {
  const { footer } = PORTFOLIO_DATA;

  return (
    <footer className="relative z-10 mt-auto border-t border-silver-200/10 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 text-xs text-silver-400 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
        <p className="font-medium text-silver-200">{footer.name}</p>
        <p className="font-mono tracking-[0.08em] tabular-nums">
          © {footer.year} {footer.name}
        </p>
      </div>
    </footer>
  );
}
