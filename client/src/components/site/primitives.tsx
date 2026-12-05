import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useInView, type Variants } from "framer-motion";
import { resolveAssetUrl } from "@/lib/media";

/** Material 3 "emphasized decelerate" easing. */
export const EASE = [0.05, 0.7, 0.1, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Reveals its children once when they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** A container whose direct `motion` children (using `fadeUp`) animate in sequence. */
export function Stagger({
  children,
  className,
  gap,
  delay,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

/** Centered section heading: eyebrow chip, title and supporting text. */
export function SectionHeader({
  icon: Icon,
  eyebrow,
  title,
  subtitle,
}: {
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Stagger className="mx-auto mb-14 max-w-2xl text-center lg:mb-16" gap={0.1}>
      <motion.div variants={fadeUp} className="flex justify-center">
        <span className="m3-eyebrow">
          <Icon className="h-3.5 w-3.5" />
          {eyebrow}
        </span>
      </motion.div>
      <motion.h2 variants={fadeUp} className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p variants={fadeUp} className="mt-4 text-base text-on-surface-variant sm:text-lg">
          {subtitle}
        </motion.p>
      ) : null}
    </Stagger>
  );
}

/** Logo that swaps to its dark-surface variant in dark mode (pure CSS, no flash). */
export function BrandLogo({
  src,
  darkSrc,
  alt,
  className = "",
}: {
  src: string;
  darkSrc?: string;
  alt: string;
  className?: string;
}) {
  if (!darkSrc) {
    return <img src={resolveAssetUrl(src)} alt={alt} loading="lazy" className={className} />;
  }
  return (
    <>
      <img src={resolveAssetUrl(src)} alt={alt} loading="lazy" className={`${className} dark:hidden`} />
      <img src={resolveAssetUrl(darkSrc)} alt={alt} loading="lazy" className={`${className} hidden dark:block`} />
    </>
  );
}

/** Inline style that exposes a brand color to `.brand-panel` (see index.css). */
export function brandStyle(color?: string): CSSProperties {
  return color ? ({ "--brand": color } as CSSProperties) : {};
}

/** Counts up to a value like "5+" or "20+" when it scrolls into view. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const [display, setDisplay] = useState(match ? `${match[1]}0${match[3]}` : value);

  useEffect(() => {
    if (!inView || !match) return;
    const [, pre, num, post] = match;
    const controls = animate(0, Number(num), {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => setDisplay(`${pre}${Math.round(v)}${post}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
