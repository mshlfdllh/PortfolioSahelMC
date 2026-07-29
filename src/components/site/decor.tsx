import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Subtle page-wide manga + code texture layer. */
export function BackgroundTexture() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-halftone-lg opacity-40 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-halftone opacity-40 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-halftone-lg opacity-30 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-border" />
    </div>
  );
}

/** Floating monospace code glyph decoration. */
export function CodeGlyph({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className={`pointer-events-none select-none font-mono text-muted-foreground/35 ${className}`}
    >
      <motion.span
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut" }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

export function SpeedLines({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`bg-speedlines opacity-[0.18] ${className}`} />;
}

/** Editorial section heading with comic kicker. */
export function SectionHeading({
  kicker,
  title,
  sub,
  align = "left",
}: {
  kicker: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={align === "center" ? "text-center" : ""}
    >
      <div
        className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
      >
        <span className="h-px w-8 bg-ink" />
        <span className="mono-label">{kicker}</span>
      </div>
      <h2 className="mt-4 text-4xl font-bold uppercase leading-[0.95] sm:text-6xl md:text-7xl">
        {title}
      </h2>
      {sub ? (
        <p
          className={`mt-4 max-w-xl text-base text-muted-foreground ${align === "center" ? "mx-auto" : ""}`}
        >
          {sub}
        </p>
      ) : null}
    </motion.header>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
