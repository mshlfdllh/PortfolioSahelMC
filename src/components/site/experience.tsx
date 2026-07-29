import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./decor";

export function Experience() {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(false);

  // Mengambil data dari i18n, dibatasi 3 item jika belum di-expand
  const visibleList = expanded ? t.experience.list : t.experience.list.slice(0, 3);

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          kicker={t.experience.kicker}
          title={t.experience.title}
          sub={t.experience.sub}
        />

        <div className="mt-12 space-y-8">
          <AnimatePresence mode="popLayout">
            {visibleList.map((item, index) => (
              <Reveal key={item.role + index} className="w-full">
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="panel-ink relative overflow-hidden p-6 sm:p-9"
                >
                  <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 bg-halftone opacity-50 [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]" />

                  <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-ink">
                      <Briefcase className="h-6 w-6" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
                        {item.type}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-4 w-4" aria-hidden />
                          {item.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" aria-hidden />
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 space-y-4 border-t border-border pt-6 text-[15px] leading-relaxed text-muted-foreground">
                    <p>{item.p1}</p>
                    <p>{item.p2}</p>
                  </div>

                  {/* Render foto secara dinamis berdasarkan data foto milik masing-masing item pengalaman */}
                  {item.photos && item.photos.length > 0 && (
                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                      {item.photos.map((photo, i) => (
                        <motion.figure
                          key={`${item.role}-photo-${i}`}
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                          className="group relative overflow-hidden rounded-3xl border-2 border-ink shadow-[var(--shadow-ink-sm)] transition-shadow duration-500 hover:shadow-[var(--shadow-ink)]"
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            width={900}
                            height={700}
                            loading="lazy"
                            className="h-56 w-full object-cover grayscale transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-halftone opacity-25 mix-blend-multiply" />
                        </motion.figure>
                      ))}
                    </div>
                  )}
                </motion.article>
              </Reveal>
            ))}
          </AnimatePresence>
        </div>

        {/* Tombol Show More / Show Less */}
        {t.experience.list.length > 3 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-background"
            >
              {expanded ? t.experience.less : t.experience.more}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}