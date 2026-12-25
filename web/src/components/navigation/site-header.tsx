"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useNavigation } from "@/components/navigation/navigation-context";

const MENU_OPEN_ICON = (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <line
      x1="2.5"
      y1="7"
      x2="17.5"
      y2="7"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <line
      x1="2.5"
      y1="13"
      x2="17.5"
      y2="13"
      stroke="currentColor"
      strokeWidth="1.4"
    />
  </svg>
);

const MENU_CLOSE_ICON = (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <line
      x1="4.5"
      y1="4.5"
      x2="15.5"
      y2="15.5"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <line
      x1="15.5"
      y1="4.5"
      x2="4.5"
      y2="15.5"
      stroke="currentColor"
      strokeWidth="1.4"
    />
  </svg>
);

export function SiteHeader() {
  const {
    state: { activeSection, isScrolled, isMobileMenuOpen },
    actions: { selectSection, toggleMobileMenu },
  } = useNavigation();

  const isAnchored = isScrolled || isMobileMenuOpen;

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8">
      <div
        className={`glass-nav mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-xl px-4 transition-[background-color,border-color,box-shadow] duration-200 sm:h-15 sm:px-6 ${
          isAnchored ? "glass-nav-scrolled" : ""
        }`}
      >
        <a
          href="#home"
          onClick={() => selectSection("home")}
          className="inline-flex touch-manipulation items-center gap-2.5 text-sm font-medium tracking-[-0.01em] text-silver-200 transition-colors duration-200 hover:text-silver-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver-400"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-silver-200 shadow-[0_0_8px_rgba(204,208,207,0.55)]"
          />
          <span>{PORTFOLIO_DATA.hero.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1.5 lg:gap-2">
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => selectSection(item.id)}
                    className={`inline-flex touch-manipulation items-center rounded-md border px-3 py-1.5 text-sm transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver-400 ${
                      isActive
                        ? "border-silver-200/15 bg-silver-200/[0.08] text-silver-200 shadow-[inset_0_1px_0_0_rgba(204,208,207,0.14)]"
                        : "border-transparent text-silver-400 hover:bg-silver-200/[0.04] hover:text-silver-200"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={
            isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-9 w-9 touch-manipulation items-center justify-center rounded-lg border border-transparent text-silver-200 transition-[background-color,border-color] duration-200 hover:border-silver-200/12 hover:bg-silver-200/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 md:hidden"
        >
          {isMobileMenuOpen ? MENU_CLOSE_ICON : MENU_OPEN_ICON}
        </button>
      </div>

      {isMobileMenuOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="glass-panel mx-auto mt-2 w-full max-w-6xl overflow-hidden rounded-xl overscroll-contain md:hidden"
        >
          <ul className="flex flex-col divide-y divide-silver-200/10 px-4 py-2">
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => selectSection(item.id)}
                    className={`flex touch-manipulation items-center justify-between py-3.5 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-400 ${
                      isActive
                        ? "font-medium text-silver-200"
                        : "text-silver-400 hover:text-silver-200"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-silver-200 shadow-[0_0_8px_rgba(204,208,207,0.55)]"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
