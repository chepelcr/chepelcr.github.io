import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/language-context";
import { Briefcase, Check, Sparkles } from "lucide-react";
import { getExperience } from "@/services/experience.service";
import { pickLang } from "@/lib/i18n-field";
import { parseRichText } from "@/lib/rich-text";
import { resolveIcon } from "@/lib/icons";
import { EASE, SectionHeader } from "@/components/site/primitives";

function Bullets({ text, icon: Icon, tone }: { text: string; icon: React.ComponentType<{ className?: string }>; tone: "primary" | "tertiary" }) {
  return (
    <ul className="space-y-2.5">
      {text
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-on-surface-variant">
            <span
              className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                tone === "primary"
                  ? "bg-primary-container text-primary-container-foreground"
                  : "bg-tertiary-container text-tertiary-on-container"
              }`}
            >
              <Icon className="h-3 w-3" />
            </span>
            <span>{parseRichText(item)}</span>
          </li>
        ))}
    </ul>
  );
}

export default function ExperienceSection() {
  const { t, language } = useLanguage();
  const experiences = getExperience();

  return (
    <section className="section-spacing bg-surface-low">
      <div className="container-spacing">
        <SectionHeader icon={Briefcase} eyebrow={t("experience.title")} title={t("experience.subtitle")} />

        <div className="relative">
          {/* Timeline rail */}
          <motion.div
            aria-hidden
            className="absolute left-[27px] top-2 bottom-2 hidden w-[2px] origin-top rounded-full bg-outline-variant md:block"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: EASE }}
          />

          <div className="space-y-6">
            {experiences.map((exp, index) => {
              const Icon = resolveIcon(exp.iconName);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="relative md:pl-20"
                >
                  <span className="absolute left-0 top-6 hidden h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[var(--elevation-2)] md:flex">
                    <Icon className="h-6 w-6" />
                  </span>

                  <article className="m3-card-elevated p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground md:hidden">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-2xl font-bold tracking-tight">{pickLang(exp.company, language)}</h3>
                      {exp.current ? <span className="m3-badge">{t("experience.current")}</span> : null}
                    </div>

                    {exp.roles.map((role, roleIndex) => (
                      <div key={roleIndex} className={roleIndex > 0 ? "mt-8 border-t border-outline-variant pt-8" : "mt-5"}>
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                          <h4 className="text-lg font-semibold text-primary">{pickLang(role.title, language)}</h4>
                          <span className="font-mono text-sm text-on-surface-variant">{pickLang(role.period, language)}</span>
                        </div>

                        <div className="mt-5 grid gap-6 lg:grid-cols-2">
                          {"responsibilities" in role && role.responsibilities ? (
                            <div>
                              <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-on-surface-variant">
                                {t("experience.responsibilities")}
                              </p>
                              <Bullets text={pickLang(role.responsibilities, language)} icon={Check} tone="primary" />
                            </div>
                          ) : null}
                          {"achievements" in role && role.achievements ? (
                            <div>
                              <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-tertiary">
                                {t("experience.achievements")}
                              </p>
                              <Bullets text={pickLang(role.achievements, language)} icon={Sparkles} tone="tertiary" />
                            </div>
                          ) : null}
                          {!("responsibilities" in role && role.responsibilities) &&
                          !("achievements" in role && role.achievements) &&
                          "description" in role ? (
                            <div className="lg:col-span-2">
                              <Bullets
                                text={pickLang((role as { description: { es: string; en: string } }).description, language)}
                                icon={Check}
                                tone="primary"
                              />
                            </div>
                          ) : null}
                        </div>
                      </div>
                    ))}

                    <div className="mt-7 flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="m3-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
