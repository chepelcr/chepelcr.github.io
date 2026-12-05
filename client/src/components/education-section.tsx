import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/language-context";
import { GraduationCap, Award, BookOpen, ArrowUpRight, School } from "lucide-react";
import { getEducation } from "@/repositories/education.repository";
import { getCertifications } from "@/repositories/certifications.repository";
import { getGrouped } from "@/services/training.service";
import { pickLang } from "@/lib/i18n-field";
import { SectionHeader, Stagger, fadeUp } from "@/components/site/primitives";

function GroupTitle({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <h3 className="mb-5 flex items-center gap-2.5 text-lg font-bold">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tertiary-container text-tertiary-on-container">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      {children}
    </h3>
  );
}

export default function EducationSection() {
  const { t, language } = useLanguage();
  const education = getEducation();
  const certifications = getCertifications();
  const training = getGrouped();

  return (
    <section className="section-spacing bg-surface">
      <div className="container-spacing">
        <SectionHeader icon={GraduationCap} eyebrow={t("education.title")} title={t("education.subtitle")} />

        {/* Certifications */}
        <div className="mb-14">
          <GroupTitle icon={Award}>{t("education.certificationsSubtitle")}</GroupTitle>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
            {certifications.map((cert, index) => (
              <motion.article
                key={index}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="m3-card m3-interactive flex flex-col p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-container text-sm font-extrabold text-primary-container-foreground">
                    {cert.badge}
                  </span>
                  <span className="rounded-full bg-surface-high px-3 py-1 font-mono text-[11px] text-on-surface-variant">
                    {cert.date}
                  </span>
                </div>
                <h4 className="mt-5 text-base font-bold leading-snug">{cert.name}</h4>
                <p className="mt-2 flex-grow text-sm leading-relaxed text-on-surface-variant">
                  {pickLang(cert.description, language)}
                </p>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m3-btn m3-btn-text m3-btn-sm -ml-3 mt-4 self-start"
                  >
                    {t("education.verifyCredential")}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </motion.article>
            ))}
          </Stagger>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-6">
          {/* Formal education */}
          <div>
            <GroupTitle icon={School}>{t("education.educationSubtitle")}</GroupTitle>
            <Stagger className="space-y-3" gap={0.06}>
              {education.map((edu, index) => (
                <motion.div key={index} variants={fadeUp} className="m3-card flex items-center gap-4 p-5">
                  <span className="h-12 w-1.5 shrink-0 rounded-full bg-primary" />
                  <div className="min-w-0 flex-grow">
                    <h4 className="font-bold leading-snug">{pickLang(edu.degree, language)}</h4>
                    <p className="mt-0.5 text-sm text-on-surface-variant">{pickLang(edu.institution, language)}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-on-surface-variant">{edu.period}</span>
                </motion.div>
              ))}
            </Stagger>
          </div>

          {/* Training */}
          <div>
            <GroupTitle icon={BookOpen}>{t("education.trainingSubtitle")}</GroupTitle>
            <Stagger className="space-y-3" gap={0.06}>
              {training.map((item, index) => (
                <motion.div key={index} variants={fadeUp} className="m3-card p-5">
                  <h4 className="font-bold">{pickLang(item.institution, language)}</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.courses.map((course, courseIndex) => (
                      <span key={courseIndex} className="m3-chip">
                        {pickLang(course, language)}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
