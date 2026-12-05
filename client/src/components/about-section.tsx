import { motion } from "framer-motion";
import { User, Briefcase, Flag, Languages, Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { formatPhoneDisplay, formatPhoneHref } from "@/lib/phone";
import { getAbout } from "@/repositories/about.repository";
import { getPersonalInfo } from "@/repositories/personal-info.repository";
import { pickLang } from "@/lib/i18n-field";
import { parseRichText } from "@/lib/rich-text";
import { SectionHeader, Stagger, fadeUp } from "@/components/site/primitives";

export default function AboutSection() {
  const { t, language } = useLanguage();
  const about = getAbout();
  const personalInfo = getPersonalInfo();
  const phone = personalInfo.phone;
  // The summary leads; the community paragraph closes (the others repeat the summary).
  const closing = about.profileParagraphs[2];

  const facts = [
    { icon: Flag, label: pickLang(about.personalInfo.nationalityLabel, language), value: pickLang(personalInfo.nationality, language) },
    { icon: Languages, label: pickLang(about.personalInfo.languagesLabel, language), value: pickLang(personalInfo.languages, language) },
    { icon: MapPin, label: t("contact.location"), value: pickLang(personalInfo.location, language) },
    { icon: Phone, label: pickLang(about.personalInfo.phoneLabel, language), value: formatPhoneDisplay(phone), href: formatPhoneHref(phone) },
    { icon: Mail, label: t("contact.email"), value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  ];

  return (
    <section className="section-spacing bg-surface-low">
      <div className="container-spacing">
        <SectionHeader icon={User} eyebrow={t("about.title")} title={t("about.subtitle")} />

        <Stagger className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-5">
          <motion.article variants={fadeUp} className="m3-card-elevated p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-container text-primary-container-foreground">
                <Briefcase className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold">{t("about.professionalProfile")}</h3>
            </div>
            <p className="mt-6 text-lg font-medium leading-relaxed text-on-surface">
              {parseRichText(pickLang(about.description, language))}
            </p>
            {closing ? (
              <p className="mt-6 border-t border-outline-variant pt-6 leading-relaxed text-on-surface-variant">
                {parseRichText(pickLang(closing, language))}
              </p>
            ) : null}
          </motion.article>

          <motion.aside variants={fadeUp} className="m3-card-elevated p-7 sm:p-9">
            <h3 className="text-xl font-bold">{t("about.personalInfo")}</h3>
            <ul className="mt-6 space-y-2">
              {facts.map((fact, index) => {
                const Icon = fact.icon;
                const body = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-secondary-container-foreground">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-on-surface-variant">{fact.label}</span>
                      <span className="block truncate font-semibold">{fact.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={index}>
                    {fact.href ? (
                      <a
                        href={fact.href}
                        className="flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-surface-container"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-2">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.aside>
        </Stagger>
      </div>
    </section>
  );
}
