import { motion } from "framer-motion";
import { ArrowDown, Download, FileText, Mail, LayoutGrid } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { downloadCV } from "@/utils/pdf-generator";
import { ADMIN_ENABLED } from "@/lib/admin-enabled";
import { getHero } from "@/repositories/hero.repository";
import { getAbout } from "@/repositories/about.repository";
import { getPersonalInfo } from "@/repositories/personal-info.repository";
import { getFeatured } from "@/services/projects.service";
import { pickLang } from "@/lib/i18n-field";
import { parseRichText } from "@/lib/rich-text";
import { resolveAssetUrl } from "@/lib/media";
import { resolveIcon } from "@/lib/icons";
import { BrandLogo, brandStyle, CountUp, EASE, fadeUp, stagger } from "@/components/site/primitives";

export default function HeroSection() {
  const { t, language, cvData, navigateToSection } = useLanguage();
  const hero = getHero();
  const about = getAbout();
  const personalInfo = getPersonalInfo();
  const mosaic = getFeatured().slice(0, 4);

  const nameParts = personalInfo.name.split(" ");
  const nameLead = nameParts.slice(0, 2).join(" ");
  const nameAccent = nameParts.slice(2).join(" ");

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-28">
      {/* Ambient tonal color field */}
      <motion.div
        aria-hidden
        className="hero-aura"
        animate={{ x: [0, 24, -12, 0], y: [0, -16, 10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div aria-hidden className="dot-grid absolute inset-0 opacity-60" />

      <div className="container-spacing relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <motion.div
            variants={stagger(0.09, 0.15)}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
              <span className="m3-badge">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {t("hero.availableBadge")}
              </span>
            </motion.div>

            <motion.p variants={fadeUp} className="mt-6 text-lg font-medium text-on-surface-variant">
              {t("hero.greeting")}
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-1 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            >
              {nameLead} <span className="text-primary">{nameAccent}</span>
            </motion.h1>
            <motion.h2
              variants={fadeUp}
              className="mt-5 text-xl font-semibold text-on-surface sm:text-2xl"
            >
              {parseRichText(pickLang(hero.title, language))}
              <span className="mx-2 text-outline">·</span>
              <span className="text-tertiary">{parseRichText(pickLang(hero.subtitle, language))}</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-on-surface-variant sm:text-lg lg:mx-0"
            >
              {parseRichText(pickLang(hero.description, language))}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <button className="m3-btn m3-btn-filled m3-btn-lg w-full sm:w-auto" onClick={() => navigateToSection("contact")}>
                <Mail className="h-[18px] w-[18px]" />
                {t("hero.contactMe")}
              </button>
              <button
                className="m3-btn m3-btn-tonal m3-btn-lg w-full sm:w-auto"
                onClick={() => cvData && downloadCV(cvData, language, t)}
              >
                <Download className="h-[18px] w-[18px]" />
                {t("hero.downloadCV")}
              </button>
              <button className="m3-btn m3-btn-text m3-btn-lg" onClick={() => navigateToSection("projects")}>
                <LayoutGrid className="h-[18px] w-[18px]" />
                {t("hero.projectsCta")}
              </button>
              {/* Simplified, non-technical CV — dev-only, tree-shaken from prod. */}
              {ADMIN_ENABLED && (
                <button
                  className="m3-btn m3-btn-text m3-btn-lg"
                  onClick={async () => {
                    const [{ downloadSimpleCV }, { buildSimpleCvData }] = await Promise.all([
                      import("@/utils/simple-pdf-generator"),
                      import("@/services/simple-cv.service"),
                    ]);
                    downloadSimpleCV(buildSimpleCvData(language), language, t);
                  }}
                >
                  <FileText className="h-[18px] w-[18px]" />
                  {t("hero.downloadSimpleCV")}
                </button>
              )}
            </motion.div>

            <motion.dl
              variants={fadeUp}
              className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-3 lg:mx-0"
            >
              {about.stats.map((stat, index) => {
                const Icon = resolveIcon(stat.iconName);
                return (
                  <div key={index} className="m3-card px-4 py-4 text-left">
                    <Icon className="h-4 w-4 text-primary" />
                    <dd className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      <CountUp value={stat.value} />
                    </dd>
                    <dt className="mt-0.5 text-xs leading-snug text-on-surface-variant">
                      {pickLang(stat.label, language)}
                    </dt>
                  </div>
                );
              })}
            </motion.dl>
          </motion.div>

          {/* Portrait when a photo is set; otherwise a mosaic of the products I build. */}
          {hero.photo ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]"
            >
              <div className="absolute -inset-5 rounded-[56px] bg-primary-container opacity-70 dark:opacity-40" />
              <div className="relative overflow-hidden rounded-[44px] bg-surface-high shadow-[var(--elevation-3)]">
                <img
                  src={resolveAssetUrl(hero.photo)}
                  alt={`${personalInfo.name} - ${t("hero.photoAlt")}`}
                  className="aspect-[4/5] w-full object-cover object-top"
                  fetchPriority="high"
                />
              </div>
              {mosaic.slice(0, 3).map((project, index) => {
                const positions = [
                  "-left-4 top-10 sm:-left-10",
                  "-right-3 top-[46%] sm:-right-10",
                  "-left-2 bottom-10 sm:-left-8",
                ];
                return (
                  <motion.div
                    key={project.id}
                    style={brandStyle(project.brandColor)}
                    className={`brand-panel absolute ${positions[index]} flex h-14 w-28 items-center justify-center rounded-2xl px-3 shadow-[var(--elevation-2)] sm:h-16 sm:w-32`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: [0, -8, 0] }}
                    transition={{
                      opacity: { delay: 0.8 + index * 0.15, duration: 0.5 },
                      y: { delay: 0.8 + index * 0.15, duration: 5 + index, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <BrandLogo
                      src={project.image}
                      darkSrc={project.logoDark}
                      alt={pickLang(project.title, language)}
                      className="max-h-8 w-auto max-w-full object-contain sm:max-h-9"
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              variants={stagger(0.1, 0.35)}
              initial="hidden"
              animate="show"
              className="relative mx-auto grid w-full max-w-[440px] grid-cols-2 gap-3 sm:gap-4"
            >
              <div aria-hidden className="absolute -inset-6 -z-10 rounded-[56px] bg-[color-mix(in_oklab,var(--primary-container)_55%,transparent)] blur-2xl" />
              {mosaic.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={{
                    hidden: { opacity: 0, y: 24, scale: 0.94 },
                    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
                  }}
                  className={index % 2 === 1 ? "translate-y-8" : ""}
                >
                  <motion.button
                    type="button"
                    onClick={() => navigateToSection("projects")}
                    style={brandStyle(project.brandColor)}
                    className="brand-panel group flex aspect-[5/4] w-full flex-col items-center justify-center gap-3 p-5 shadow-[var(--elevation-1)]"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 5 + index * 0.7, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
                    whileHover={{ scale: 1.04 }}
                  >
                    <BrandLogo
                      src={project.image}
                      darkSrc={project.logoDark}
                      alt={pickLang(project.title, language)}
                      className="max-h-14 w-auto max-w-[80%] object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    {project.tagline ? (
                      <span className="line-clamp-1 text-center text-[11px] font-medium text-on-surface-variant">
                        {pickLang(project.tagline, language)}
                      </span>
                    ) : null}
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        <motion.button
          onClick={() => navigateToSection("about")}
          className="mx-auto mt-16 hidden items-center gap-2 text-sm font-medium text-on-surface-variant lg:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ArrowDown className="h-4 w-4" />
          </motion.span>
          {t("hero.scrollHint")}
        </motion.button>
      </div>
    </section>
  );
}
