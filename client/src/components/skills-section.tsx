import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/language-context";
import { resolveIcon } from "@/lib/icons";
import { getCategories, getSoft } from "@/services/skills.service";
import { Code, Brain } from "lucide-react";
import { EASE, SectionHeader, Stagger, fadeUp } from "@/components/site/primitives";

/** Visual weight of each level token (bar fill, in %). Not user-visible text. */
const LEVEL_FILL: Record<string, number> = {
  expert: 95,
  certified: 90,
  advanced: 80,
  intermediate: 62,
  basic: 38,
};

export default function SkillsSection() {
  const { t } = useLanguage();
  const categories = getCategories();
  const softSkills = getSoft();

  return (
    <section className="section-spacing bg-surface">
      <div className="container-spacing">
        <SectionHeader icon={Code} eyebrow={t("skills.title")} title={t("skills.subtitle")} />

        <Stagger className="grid gap-4 md:grid-cols-2" gap={0.08}>
          {categories.map((category) => {
            const Icon = resolveIcon(category.iconName);
            return (
              <motion.article key={category.key} variants={fadeUp} className="m3-card p-6 sm:p-7">
                <h3 className="flex items-center gap-3 text-lg font-bold">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-container text-primary-container-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  {t("skills." + category.key)}
                </h3>
                <ul className="mt-6 space-y-4">
                  {category.items.map((item, index) => (
                    <li key={index}>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2 font-semibold">
                          <span aria-hidden>{item.emoji}</span>
                          {item.name}
                        </span>
                        <span className="rounded-full bg-secondary-container px-2.5 py-0.5 text-xs font-semibold text-secondary-container-foreground">
                          {t("skills." + item.levelToken)}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-high">
                        <motion.div
                          className="h-full rounded-full bg-primary"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${LEVEL_FILL[item.levelToken] ?? 50}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, ease: EASE, delay: 0.15 + index * 0.08 }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </Stagger>

        <div className="mt-12">
          <h3 className="mb-5 flex items-center justify-center gap-2.5 text-lg font-bold">
            <Brain className="h-5 w-5 text-tertiary" />
            {t("skills.softSkills")}
          </h3>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.07}>
            {softSkills.map((skill, index) => {
              const SkillIcon = resolveIcon(skill.iconName);
              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className="m3-card m3-interactive p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tertiary-container text-tertiary-on-container">
                    <SkillIcon className="h-6 w-6" />
                  </span>
                  <h4 className="mt-4 font-bold">{t(skill.titleKey)}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">{t(skill.descKey)}</p>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
