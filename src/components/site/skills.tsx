import { motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./decor";

type Item = { name: string; sub: string; subId: string; slug?: string; customSvg?: string; icon?: string };

const STACK: Item[] = [
  { name: "HTML", sub: "Markup Language", subId: "Bahasa Markup", slug: "html5" },
  { name: "CSS", sub: "Styling", subId: "Penataan Gaya", slug: "css" },
  { name: "JavaScript", sub: "Programming Language", subId: "Bahasa Pemrograman", slug: "javascript" },
  { name: "Tailwind CSS", sub: "Utility CSS Framework", subId: "Framework CSS", slug: "tailwindcss" },
  { name: "Vite", sub: "Build Tool", subId: "Alat Build", slug: "vite" },
  { name: "PHP", sub: "Backend Language", subId: "Bahasa Backend", slug: "php" },
  { name: "Laravel", sub: "PHP Framework", subId: "Framework PHP", slug: "laravel" },
  { name: "MySQL", sub: "Relational Database", subId: "Basis Data Relasional", slug: "mysql" },
  { name: "Git", sub: "Version Control", subId: "Kontrol Versi", slug: "git" },
  { name: "GitHub", sub: "Code Collaboration", subId: "Kolaborasi Kode", slug: "github" },
  { name: "TypeScript", sub: "Typed JavaScript", subId: "JavaScript Bertipe", slug: "typescript" },
  { name: "ReactJS", sub: "UI Library", subId: "Pustaka UI", slug: "react" },
  { name: "Dart", sub: "Programming Language", subId: "Bahasa Pemrograman", slug: "dart" },
  { name: "Flutter", sub: "Cross-Platform SDK", subId: "SDK Lintas Platform", slug: "flutter" },
  { name: "Figma", sub: "Design Tool", subId: "Alat Desain", slug: "figma" },
];

const AI: Item[] = [
    {
    name: "Gemini",
    sub: "Google Ai Model",
    subId: "Model AI Google",
    icon: "/gemini.png" // <-- Langsung mengarah ke file di folder public
  },
  {
    name: "ChatGPT",
    sub: "OpenAI Assistant",
    subId: "Asisten OpenAI",
    icon: "/chatgpt.svg" // <-- Langsung mengarah ke file di folder public
  },
  { name: "Claude", sub: "Anthropic Assistant", subId: "Asisten Anthropic", slug: "claude" },
  { name: "Notion", sub: "Workspace & Notes", subId: "Ruang Kerja & Catatan", slug: "notion" },
  {
    name: "Bolt",
    sub: "AI App Builder",
    subId: "Pembuat Aplikasi AI",
    icon: "/bolt.svg" // <-- Langsung mengarah ke file di folder public
  },
  { name: "Replit", sub: "Cloud IDE", subId: "IDE Cloud", slug: "replit" },
  {
    name: "Rork",
    sub: "Ai Mobile Builder",
    subId: "Pembuat Mobile AI",
    icon: "/rork.svg" // <-- Langsung mengarah ke file di folder public
  },
  {
    name: "Lovable",
    sub: "Ai Web Builder",
    subId: "Pembuat Web AI",
    icon: "/lovable.svg" // <-- Langsung mengarah ke file di folder public
  },
  { name: "Cursor", sub: "AI Code Editor", subId: "Editor Kode AI", slug: "cursor" },
  { name: "DeepSeek", sub: "Reasoning Model", subId: "Model Penalaran", slug: "deepseek" },
];

function Logo({ item }: { item: Item }) {
  const [failed, setFailed] = useState(false);

  // <-- TAMBAHKAN BLOK INI SUPAYA PROPERTY 'icon' BISA DIBACA -->
  if (item.icon && !failed) {
    return (
      <img
        src={item.icon}
        alt={`${item.name} logo`}
        width={40}
        height={40}
        onError={() => setFailed(true)}
        className="h-10 w-10 object-contain transition-transform duration-500 group-hover:scale-110"
      />
    );
  }

  if (!item.slug || failed) {
    return (
      <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink font-display text-base font-bold">
        {item.name.charAt(0)}
      </span>
    );
  }
  return (
    <img
      src={`https://cdn.simpleicons.org/${item.slug}`}
      alt={`${item.name} logo`}
      width={40}
      height={40}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-10 w-10 object-contain transition-transform duration-500 group-hover:scale-110"
    />
  );
}

function Card({ item, index }: { item: Item; index: number }) {
  const { lang } = useLang();
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 5) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotate: -1.2 }}
      className="group relative"
    >
      <div className="panel lift relative h-full overflow-hidden p-5">
        <div className="pointer-events-none absolute inset-0 bg-halftone opacity-0 transition-opacity duration-500 group-hover:opacity-60" />
        <div className="relative flex items-start justify-between gap-3">
          <Logo item={item} />
          <span className="font-mono text-[10px] text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="relative mt-5 font-display text-lg font-bold leading-none">{item.name}</h3>
        <p className="relative mt-1.5 text-xs text-muted-foreground">
          {lang === "id" ? item.subId : item.sub}
        </p>
      </div>
    </motion.li>
  );
}

function Grid({ items }: { items: Item[] }) {
  return (
    <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item, i) => (
        <Card key={item.name} item={item} index={i} />
      ))}
    </ul>
  );
}

export function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t.skills.kicker} title={t.skills.title} sub={t.skills.sub} />
        <Grid items={STACK} />

        <div className="mt-24">
          <SectionHeading kicker="//" title={t.skills.aiTitle} sub={t.skills.aiSub} />
          <Grid items={AI} />
        </div>
      </div>
    </section>
  );
}