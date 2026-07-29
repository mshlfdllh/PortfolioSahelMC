import { motion } from "framer-motion";
import bioImg from "@/assets/bio-coding.png";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./decor";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="panel p-4 sm:p-5">
      <p className="mono-label">{label}</p>
      <div className="mt-2 font-display text-lg font-semibold leading-tight sm:text-xl">
        {children}
      </div>
    </div>
  );
}

export function Biography() {
  const { t } = useLang();

  return (
    <section id="biography" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t.bio.kicker} title={t.bio.title} sub={t.bio.sub} />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal className="sm:col-span-2">
              <div className="panel-ink relative overflow-hidden p-6 sm:p-8">
                <div className="pointer-events-none absolute inset-0 bg-halftone opacity-40" />
                <p className="mono-label">{t.bio.name}</p>
                <p className="mt-2 font-display text-3xl font-bold uppercase leading-none sm:text-5xl">
                  M Sahel Fadillah
                </p>
                <p className="mt-4 max-w-md text-sm text-muted-foreground">{t.bio.note}</p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <Field label={t.bio.birth}>
                {t.bio.birthPlace}
                <span className="block font-sans text-sm font-normal text-muted-foreground">
                  {t.bio.birthDate}
                </span>
              </Field>
            </Reveal>
            <Reveal delay={0.1}>
              <Field label={t.bio.classLabel}>{t.bio.className}</Field>
            </Reveal>
            <Reveal delay={0.15} className="sm:col-span-2">
              <Field label={t.bio.education}>{t.bio.school}</Field>
            </Reveal>
            <Reveal delay={0.2} className="sm:col-span-2">
              <div className="panel p-5">
                <p className="mono-label">{t.bio.history}</p>
                <ol className="mt-4 space-y-4">
                  {[t.bio.h1, t.bio.h2].map((h, i) => (
                    <li key={h} className="flex items-start gap-3">
                      <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[10px]">
                        {i + 1}
                      </span>
                      <span className="font-display text-base font-semibold">{h}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="panel-ink relative flex flex-col overflow-hidden"
          >
            <div className="border-b-2 border-ink px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              profile.panel
            </div>
            <div className="relative flex-1 bg-halftone-lg">
              <img
                src={bioImg}
                alt="Monochrome comic illustration of a laptop, terminal and coffee representing web development"
                width={1024}
                height={1024}
                loading="lazy"
                className="h-full w-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="border-t-2 border-ink px-4 py-3 font-mono text-xs">
              <span className="text-muted-foreground">function </span>
              buildFuture()
              <span className="text-muted-foreground"> {"{ ... }"}</span>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
