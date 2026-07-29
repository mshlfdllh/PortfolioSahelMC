import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./decor";

type Project = {
  title: string;
  desc: string;
  descId: string;
  tags: string[];
  video: string;
};

const V = "https://storage.googleapis.com/gtv-videos-bucket/sample";

const PROJECTS: Project[] = [
  {
    title: "Modern E-Commerce Platform",
    desc: "A full storefront with product search, cart, checkout flow and an admin dashboard for stock and order management. Built for speed on mobile connections.",
    descId: "Toko online lengkap dengan pencarian produk, keranjang, alur checkout, dan dasbor admin untuk stok serta pesanan. Dioptimalkan untuk koneksi mobile.",
    tags: ["Laravel", "MySQL", "Tailwind"],
    video: `${V}/ForBiggerBlazes.mp4`,
  },
  {
    title: "School Management System",
    desc: "Attendance, grading and class scheduling in one place, with role-based access for teachers, students and staff plus exportable academic reports.",
    descId: "Absensi, penilaian, dan jadwal kelas dalam satu tempat, dengan akses berbasis peran untuk guru, siswa, dan staf serta laporan akademik yang bisa diekspor.",
    tags: ["PHP", "MySQL", "Chart.js"],
    video: `${V}/ForBiggerEscapes.mp4`,
  },
  {
    title: "Portfolio Website",
    desc: "A monochrome editorial portfolio with comic-panel layouts, motion-driven scroll reveals and full English / Indonesian localization.",
    descId: "Portofolio editorial monokrom dengan tata letak panel komik, animasi saat menggulir, dan lokalisasi penuh Inggris / Indonesia.",
    tags: ["React", "TypeScript", "Motion"],
    video: `${V}/ForBiggerFun.mp4`,
  },
  {
    title: "AI Notes Application",
    desc: "A note workspace that summarizes long documents, extracts action items and answers questions about your own notes through an AI assistant.",
    descId: "Ruang kerja catatan yang meringkas dokumen panjang, mengekstrak tugas, dan menjawab pertanyaan tentang catatan Anda melalui asisten AI.",
    tags: ["React", "Vite", "AI API"],
    video: `${V}/ForBiggerJoyrides.mp4`,
  },
  {
    title: "Finance Dashboard",
    desc: "Personal finance tracking with budget envelopes, recurring transaction detection and clean data visualizations of monthly cash flow.",
    descId: "Pelacakan keuangan pribadi dengan amplop anggaran, deteksi transaksi berulang, dan visualisasi arus kas bulanan yang rapi.",
    tags: ["Flutter", "Dart", "SQLite"],
    video: `${V}/ForBiggerMeltdowns.mp4`,
  },
];

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const { lang, t } = useLang();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group panel relative flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-ink)]"
    >
      <div className="relative aspect-video overflow-hidden border-b-2 border-ink bg-muted">
        <video
          src={p.video}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${p.title} preview`}
          className="h-full w-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-halftone opacity-30 mix-blend-multiply" />
        <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-background px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold leading-tight">{p.title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {lang === "id" ? p.descId : p.desc}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {p.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-border pt-4 text-xs font-semibold uppercase tracking-widest">
          {t.projects.view}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? PROJECTS : PROJECTS.slice(0, 3);

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t.projects.kicker} title={t.projects.title} sub={t.projects.sub} />

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.title} p={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-background"
          >
            {expanded ? t.projects.less : t.projects.more}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
