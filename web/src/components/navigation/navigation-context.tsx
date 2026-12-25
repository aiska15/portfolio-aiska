"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { PORTFOLIO_DATA, type SectionId } from "@/data/portfolio";

interface NavigationContextValue {
  state: {
    activeSection: SectionId;
    isScrolled: boolean;
    isMobileMenuOpen: boolean;
  };
  actions: {
    selectSection: (id: SectionId) => void;
    toggleMobileMenu: () => void;
    closeMobileMenu: () => void;
  };
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

const SECTION_IDS: readonly SectionId[] = PORTFOLIO_DATA.navItems.map(
  (item) => item.id,
);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const selectSection = useCallback((id: SectionId) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const nextScrolled = scrollY > 16;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (scrollY < 80) {
        setActiveSection((prev) => (prev === "home" ? prev : "home"));
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection((prev) => (prev === "contact" ? prev : "contact"));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length === 0) {
          return;
        }

        const topMost = visibleEntries.reduce((best, current) =>
          current.boundingClientRect.top < best.boundingClientRect.top
            ? current
            : best,
        );

        const nextId = topMost.target.id as SectionId;
        setActiveSection((prev) => (prev === nextId ? prev : nextId));
      },
      {
        rootMargin: "-25% 0px -58% 0px",
        threshold: 0,
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, [isMobileMenuOpen]);

  return (
    <NavigationContext
      value={{
        state: { activeSection, isScrolled, isMobileMenuOpen },
        actions: { selectSection, toggleMobileMenu, closeMobileMenu },
      }}
    >
      {children}
    </NavigationContext>
  );
}

export function useNavigation(): NavigationContextValue {
  const context = use(NavigationContext);
  if (context === null) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return context;
}
