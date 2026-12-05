import { Heart } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { getFooter } from "@/repositories/footer.repository";
import { getPersonalInfo } from "@/repositories/personal-info.repository";
import { resolveIcon } from "@/lib/icons";
import { pickLang } from "@/lib/i18n-field";
import { Reveal } from "@/components/site/primitives";

export default function Footer() {
  const { t, language } = useLanguage();
  const footer = getFooter();
  const personalInfo = getPersonalInfo();

  const description = pickLang(footer.description, language) || t("footer.description");
  const copyrightYear = footer.copyrightYear === "auto" ? new Date().getFullYear() : footer.copyrightYear;

  return (
    <footer className="bg-surface px-3 pb-3 pt-10 sm:px-4">
      <Reveal className="mx-auto max-w-6xl rounded-[32px] bg-surface-container px-6 py-10 text-center sm:px-10">
        <h3 className="text-2xl font-bold tracking-tight">{personalInfo.name}</h3>
        <p className="mx-auto mt-3 max-w-2xl text-on-surface-variant">{description}</p>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {footer.social.map((link, index) => {
            const Icon = resolveIcon(link.iconName);
            return (
              <a
                key={index}
                href={link.href}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-high text-on-surface-variant transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground"
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={link.label}
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>

        <div className="mt-8 border-t border-outline-variant pt-6 text-sm text-on-surface-variant">
          <p>
            &copy; {copyrightYear} {personalInfo.name}. {t("footer.rights")}
          </p>
          <p className="mt-1.5 flex items-center justify-center">
            {t("footer.developedWith")} <Heart className="mx-1 h-4 w-4 fill-current text-primary" /> {t("footer.modernTech")}
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
