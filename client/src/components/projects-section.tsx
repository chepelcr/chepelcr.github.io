import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/language-context";
import { getFeatured, getOther } from "@/services/projects.service";
import type { Project } from "@/repositories/projects.repository";
import { pickLang } from "@/lib/i18n-field";
import { parseRichText } from "@/lib/rich-text";
import { ArrowUpRight, Check, Github, LayoutGrid, Lock } from "lucide-react";
import { BrandLogo, SectionHeader, Stagger, brandStyle, fadeUp } from "@/components/site/primitives";

function ProjectActions({ project, size = "md" }: { project: Project; size?: "md" | "sm" }) {
  const { t, navigateToSection } = useLanguage();
  const sizeClass = size === "sm" ? "m3-btn-sm" : "";
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.accessMode === "link" && project.liveUrl ? (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`m3-btn m3-btn-filled ${sizeClass}`}>
          {t("projects.accessSite")}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      ) : (
        <button className={`m3-btn m3-btn-tonal ${sizeClass}`} onClick={() => navigateToSection("contact")}>
          <Lock className="h-4 w-4" />
          {t("projects.requestAccess")}
        </button>
      )}
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="m3-icon-btn"
          aria-label={t("projects.visitGithub")}
          title={t("projects.visitGithub")}
        >
          <Github className="h-5 w-5" />
        </a>
      ) : null}
    </div>
  );
}

function FeaturedCard({ project, wide }: { project: Project; wide: boolean }) {
  const { t, language } = useLanguage();
  const title = pickLang(project.title, language);

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className={`group m3-card-elevated m3-interactive flex flex-col overflow-hidden p-3 ${
        wide ? "lg:col-span-2 lg:flex-row" : ""
      }`}
    >
      <div
        style={brandStyle(project.brandColor)}
        className={`brand-panel relative flex items-center justify-center overflow-hidden ${
          wide ? "min-h-[220px] lg:w-[42%] lg:min-h-[360px]" : "h-[200px]"
        }`}
      >
        <span
          aria-hidden
          className="brand-dot absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-[0.12] transition-transform duration-700 group-hover:scale-125"
        />
        <BrandLogo
          src={project.image}
          darkSrc={project.logoDark}
          alt={title}
          className={`relative w-auto object-contain drop-shadow-sm transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
            wide ? "max-h-40 max-w-[70%]" : "max-h-32 max-w-[65%]"
          }`}
        />
      </div>

      <div className={`flex flex-1 flex-col p-4 sm:p-5 ${wide ? "lg:p-8" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-bold tracking-tight ${wide ? "text-3xl" : "text-2xl"}`}>{title}</h3>
          <span className="m3-chip-tonal mt-0.5 shrink-0">{project.type}</span>
        </div>
        {project.tagline ? (
          <p className="mt-1 font-semibold text-primary">{pickLang(project.tagline, language)}</p>
        ) : null}
        <p className="mt-3 leading-relaxed text-on-surface-variant">
          {parseRichText(pickLang(project.description, language))}
        </p>

        {project.features.length > 0 && (
          <ul className={`mt-5 grid gap-2.5 ${wide ? "sm:grid-cols-2" : ""}`}>
            {project.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-on-surface">
                <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-primary-container text-primary-container-foreground">
                  <Check className="h-3 w-3" />
                </span>
                {parseRichText(pickLang(feature, language))}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5" aria-label={t("projects.technologiesUsed")}>
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-md bg-surface-high px-2 py-1 text-xs font-medium text-on-surface-variant">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <ProjectActions project={project} />
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const { t, language } = useLanguage();
  const featured = getFeatured();
  const other = getOther();

  return (
    <section className="section-spacing bg-surface-low">
      <div className="container-spacing">
        <SectionHeader icon={LayoutGrid} eyebrow={t("projects.title")} title={t("projects.subtitle")} />

        <Stagger className="grid gap-5 lg:grid-cols-2" gap={0.1}>
          {featured.map((project, index) => (
            <FeaturedCard key={project.id} project={project} wide={index === 0} />
          ))}
        </Stagger>

        {other.length > 0 && (
          <div className="mt-14">
            <h3 className="mb-5 text-center text-lg font-bold">{t("projects.otherProjects")}</h3>
            <Stagger className="mx-auto grid max-w-3xl gap-4" gap={0.08}>
              {other.map((project) => (
                <motion.article
                  key={project.id}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className="m3-card-elevated m3-interactive flex flex-col items-center gap-5 p-4 sm:flex-row"
                >
                  <div
                    style={brandStyle(project.brandColor)}
                    className="brand-panel flex h-24 w-full shrink-0 items-center justify-center sm:w-32"
                  >
                    <BrandLogo
                      src={project.image}
                      darkSrc={project.logoDark}
                      alt={pickLang(project.title, language)}
                      className="max-h-14 w-auto max-w-[70%] object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1 text-center sm:text-left">
                    <h4 className="text-lg font-bold">{pickLang(project.title, language)}</h4>
                    {project.tagline ? (
                      <p className="text-sm font-semibold text-primary">{pickLang(project.tagline, language)}</p>
                    ) : null}
                    <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
                      {parseRichText(pickLang(project.description, language))}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <ProjectActions project={project} size="sm" />
                  </div>
                </motion.article>
              ))}
            </Stagger>
          </div>
        )}
      </div>
    </section>
  );
}
