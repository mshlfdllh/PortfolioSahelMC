import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroImg from "@/assets/hero-developer.png";
import { useLang } from "@/lib/i18n";
import { CodeGlyph, SpeedLines } from "./decor";

export function Hero() {
  const { t, lang } = useLang();

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-24 pt-32 sm:px-6 sm:pt-40 lg:px-10">
      <CodeGlyph className="absolute left-6 top-32 text-5xl sm:text-7xl">{"{"}</CodeGlyph>
      <CodeGlyph className="absolute right-8 bottom-24 text-5xl sm:text-7xl" delay={1}>
        {"}"}
      </CodeGlyph>
      <CodeGlyph className="absolute left-1/2 top-24 hidden text-sm lg:block" delay={0.4}>
        const developer = () =&gt; awesome;
      </CodeGlyph>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="min-w-0"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-ink px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            <span className="mono-label !text-foreground">{t.hero.badge}</span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,8vw,5.5rem)] font-bold uppercase leading-[0.88]">
            M Sahel
            <br />
            Fadillah
            <span className="caret ml-2 inline-block h-[0.8em] w-[0.09em] translate-y-[0.05em] bg-ink align-middle" />
          </h1>

          <p className="mt-4 font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground">
            {t.hero.role}
          </p>

          <figure className="relative mt-8 border-l-2 border-ink pl-5">
            <div className="absolute -left-[2px] top-0 h-6 w-[2px] bg-background" />
            <blockquote className="font-display text-lg font-medium italic leading-snug sm:text-xl">
              “{t.hero.quote}”
            </blockquote>
          </figure>

          <div className="mt-7 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            {t.hero.desc.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-background transition-transform duration-300 hover:-translate-y-1"
            >
              {t.hero.cta1}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-background"
            >
              {t.hero.cta2}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <SpeedLines className="absolute -left-6 top-10 h-24 w-32 rotate-180" />
          <div className="panel-ink relative overflow-hidden">
            <div className="flex items-center gap-1.5 border-b-2 border-ink px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full border border-ink" />
              <span className="h-2.5 w-2.5 rounded-full border border-ink" />
              <span className="h-2.5 w-2.5 rounded-full border border-ink" />
              <span className="ml-2 font-mono text-[10px] text-muted-foreground">
                ~/sahel/hero.tsx
              </span>
            </div>
            <div className="relative bg-halftone">
              <img
                src={heroImg}
                alt="Monochrome comic illustration of a software engineer coding on a laptop"
                width={1024}
                height={1024}
                fetchPriority="high"
                className="h-auto w-full mix-blend-multiply"
              />
              <div className="pointer-events-none absolute inset-0 bg-diagonal opacity-40 [mask-image:linear-gradient(to_top,black,transparent_45%)]" />
            </div>
            <div className="flex items-center justify-between border-t-2 border-ink px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>build: passing</span>
              <span>chapter 00</span>
            </div>
          </div>
          <div className="panel absolute -bottom-5 -left-4 hidden rounded-2xl px-4 py-2 font-mono text-xs shadow-[var(--shadow-ink-sm)] sm:block">
            git commit -m &quot;keep going&quot;
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mx-auto mt-20 flex max-w-6xl items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden />
        {t.hero.scroll}
        <span className="h-px flex-1 bg-border" />
      </motion.div>
    </section>
  );
}
