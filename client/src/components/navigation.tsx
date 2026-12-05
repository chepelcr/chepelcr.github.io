import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage, type Section } from "@/contexts/language-context";
import { useLocation } from "wouter";
import { getNavigation } from "@/repositories/navigation.repository";
import { getBranding } from "@/repositories/branding.repository";
import { pickLang } from "@/lib/i18n-field";
import { ADMIN_ENABLED } from "@/lib/admin-enabled";
import { EASE } from "@/components/site/primitives";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t, language } = useLanguage();
  const [location] = useLocation();

  const currentSection = ((location.split("/").filter(Boolean)[1] as Section) || "home") as Section;
  const brandName = getBranding().shortName;

  const navigationItems = [...getNavigation().items]
    .sort((a, b) => a.order - b.order)
    .map((item) => ({
      section: item.section as Section,
      label: pickLang(item.label, language),
    }));

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (section: Section) => {
    setIsOpen(false);
    const newPath = section === "home" ? `/${language}` : `/${language}/${section}`;
    window.history.pushState({}, "", newPath);
    setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 ${
          isScrolled
            ? "bg-[color-mix(in_oklab,var(--surface-container)_82%,transparent)] shadow-[var(--elevation-2)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <button
          onClick={() => handleClick("home")}
          className="flex items-center gap-2.5 text-base font-bold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[13px] font-extrabold text-primary-foreground">
            {brandName
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("")}
          </span>
          <span className="hidden sm:inline">{brandName}</span>
        </button>

        {/* Desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => {
            const active = currentSection === item.section;
            return (
              <button
                key={item.section}
                onClick={() => handleClick(item.section)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-secondary-container-foreground" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-secondary-container"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          {ADMIN_ENABLED && (
            <a href="/admin" className="m3-btn m3-btn-text m3-btn-sm hidden lg:inline-flex">
              Admin
            </a>
          )}
          <LanguageToggle />
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button className="m3-icon-btn lg:hidden" aria-label={t("nav.menu")}>
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] rounded-l-[28px] border-0 bg-surface-low p-6">
              <SheetTitle className="sr-only">{brandName}</SheetTitle>
              <div className="mt-10 flex flex-col gap-1">
                {navigationItems.map((item, index) => {
                  const active = currentSection === item.section;
                  return (
                    <motion.button
                      key={item.section}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.4, ease: EASE }}
                      onClick={() => handleClick(item.section)}
                      className={`rounded-full px-5 py-3 text-left text-base font-medium transition-colors ${
                        active
                          ? "bg-secondary-container text-secondary-container-foreground"
                          : "text-on-surface-variant hover:bg-surface-high"
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
