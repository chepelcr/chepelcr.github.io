import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Signal } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { getOrderedCourses } from "@/services/courses.service";
import { pickLang } from "@/lib/i18n-field";
import { parseRichText } from "@/lib/rich-text";
import { resolveAssetUrl } from "@/lib/media";
import { EASE, SectionHeader, Stagger, brandStyle, fadeUp } from "@/components/site/primitives";

export default function CoursesSection() {
  const { t, language } = useLanguage();
  const courses = getOrderedCourses();
  if (courses.length === 0) return null;

  return (
    <section className="section-spacing bg-surface">
      <div className="container-spacing">
        <SectionHeader icon={GraduationCap} eyebrow={t("courses.title")} title={t("courses.subtitle")} />

        <Stagger className="space-y-5" gap={0.1}>
          {courses.map((course) => {
            const title = pickLang(course.title, language);
            return (
              <motion.article
                key={course.id}
                variants={fadeUp}
                className="group m3-card-elevated grid overflow-hidden p-3 lg:grid-cols-[0.9fr_1.1fr]"
              >
                <div
                  style={brandStyle(course.brandColor)}
                  className="brand-panel relative flex min-h-[340px] items-center justify-center overflow-hidden pb-6"
                >
                  {/* Faux terminal backdrop */}
                  <div
                    aria-hidden
                    className="absolute inset-x-6 top-6 rounded-2xl bg-[color-mix(in_oklab,var(--on-surface)_6%,transparent)] p-4 font-mono text-[11px] leading-6 text-on-surface-variant opacity-80"
                  >
                    <div className="flex gap-1.5 pb-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    {course.preview.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.25, duration: 0.4, ease: EASE }}
                      >
                        {line}
                      </motion.div>
                    ))}
                  </div>
                  <motion.img
                    src={resolveAssetUrl(course.image)}
                    alt={title}
                    loading="lazy"
                    className="relative mt-32 h-36 w-auto drop-shadow-xl"
                    animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>

                <div className="flex flex-col p-5 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-3xl font-bold tracking-tight">{title}</h3>
                    <span className="m3-chip-tonal mt-1 shrink-0">
                      <Signal className="h-3.5 w-3.5" />
                      {t("courses.level")}: {pickLang(course.level, language)}
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-primary">{pickLang(course.tagline, language)}</p>
                  <p className="mt-3 leading-relaxed text-on-surface-variant">
                    {parseRichText(pickLang(course.description, language))}
                  </p>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.12em] text-on-surface-variant">
                    {t("courses.topics")}
                  </p>
                  <ol className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {course.topics.map((topic, i) => (
                      <li key={i} className="flex items-center gap-3 rounded-2xl bg-surface-container px-3 py-2.5 text-sm font-medium">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                          {i + 1}
                        </span>
                        {pickLang(topic, language)}
                      </li>
                    ))}
                  </ol>

                  <div className="mt-8">
                    <a href={course.liveUrl} target="_blank" rel="noopener noreferrer" className="m3-btn m3-btn-filled m3-btn-lg">
                      {t("courses.start")}
                      <ArrowUpRight className="h-[18px] w-[18px]" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
