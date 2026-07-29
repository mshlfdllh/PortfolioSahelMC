import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import itmentor from "@/assets/ITMentor.png";
import itmentor1 from "@/assets/ITMentor2.png";
import isc from "@/assets/isc.png";
import isc1 from "@/assets/isc1.png";
import secre from "@/assets/secre.png";
import secre1 from "@/assets/secre1.png";
import hdanc from "@/assets/h&c.png";
import hdanc1 from "@/assets/h&c1.png";

export type Lang = "en" | "id";

export const dict = {
  en: {
    nav: {
      home: "Home",
      biography: "Biography",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      language: "Language",
      menu: "Menu",
    },
    hero: {
      badge: "Software Engineering Student",
      role: "Software Engineering",
      quote:
        "Code is the ink of our century — every line I write is a panel in the story of the world I am learning to build.",
      desc: [
        "I am a Software Engineering student who treats every project as a chance to build something that genuinely matters.",
        "I spend my days crafting modern web applications, refining interfaces until they feel effortless, and studying the tools that shape tomorrow's software.",
        "I love mentoring — explaining a hard concept until it finally clicks for someone else is its own kind of victory.",
        "My goal is simple: turn ideas into digital experiences that people actually enjoy using.",
      ],
      cta1: "View Projects",
      cta2: "Contact Me",
      scroll: "Scroll",
    },
    bio: {
      kicker: "Chapter 01",
      title: "Biography",
      sub: "Character profile of a developer in progress.",
      name: "Name",
      birth: "Birth",
      birthPlace: "Bekasi",
      birthDate: "19 September 2010",
      education: "Current Education",
      school: "SMK IDN Boarding School",
      classLabel: "Class",
      className: "XI RPL B",
      history: "Education History",
      h1: "SMP Nusaibah LIBS",
      h2: "SMK IDN Boarding School",
      note: "Currently focused on web engineering, clean architecture and design-driven development.",
    },
    skills: {
      kicker: "Chapter 02",
      title: "Skills",
      sub: "The stack I build with every day.",
      aiTitle: "AI Tools",
      aiSub: "The co-pilots in my daily workflow.",
    },
    projects: {
      kicker: "Chapter 03",
      title: "Projects",
      sub: "Selected work, shipped and in progress.",
      more: "Show More",
      less: "Show Less",
      view: "Case study",
    },
    experience: {
      kicker: "Chapter 04",
      title: "Experience",
      sub: "Where I have put the craft to work.",
      more: "Show More",
      less: "Show Less",
      list: [
        {
          role: "IT Mentor",
          date: "Apr 2026 – Present",
          location: "Bekasi, West Java, Indonesia",
          type: "Al Ihsan Bekasi",
          p1: "Provided mentorship in web development by guiding students through fundamental and practical concepts, including basic coding and project development. Facilitated learning sessions while improving communication skills by explaining technical topics in a clear and engaging way.",
          p2: "Supported students in solving coding challenges and debugging, while encouraging active participation to build confidence and deeper understanding in IT.",
          photos: [
            { src: itmentor, alt: "IT Mentor" },
            { src: itmentor1, alt: "IT Mentor" },
          ],
        },
        {
          role: "Social Affairs Division",
          date: "Feb 2026 – Present",
          location: "Bogor, Indonesia",
          type: "IDN Student Council",
          p1: "Actively contributed to the Social Affairs Division by serving as an MC in various student events and delivering announcements to the student community. Developed strong public speaking skills, confidence, and communication abilities, including interacting with students’ parents during visits and school surveys.",
          p2: "Collaborated within a team to enhance coordination, problem-solving, and a strong sense of responsibility in organizing and executing activities.",
          photos: [
            { src: isc, alt: "IDN Student Council" },
            { src: isc1, alt: "IDN Student Council" },
          ],
        },
        {
          role: "Secretary",
          date: "Jan 2024 – Jan 2025",
          location: "Bandung, West Java, Indonesia",
          type: "Student Council",
          p1: "Managed administrative tasks, including documenting meeting minutes, organizing schedules, and maintaining official records of the organization. Ensured effective communication within the team by coordinating information flow and supporting event preparation.",
          p2: "Developed strong organizational skills, attention to detail, and responsibility in handling important documents and deadlines.",
          photos: [
            { src: secre, alt: "Student Council" },
            { src: secre1, alt: "Student Council" },
          ],
        },
        {
          role: "Health & Cleanliness Division",
          date: "Jan 2023 – Jan 2024",
          location: "Bandung, West Java, Indonesia",
          type: "Student Council",
          p1: "Contributed to the Health & Cleanliness Division by promoting hygiene awareness and maintaining a clean and healthy school environment. Coordinated cleanliness programs and monitored student participation to ensure discipline and consistency.",
          p2: "Successfully organized and executed a major environmental event, EcoBreak, which included a 3-month waste collection initiative that significantly improved the cleanliness of the school environment. The collected waste was later utilized in a creative competition, encouraging students to transform recyclable materials into innovative projects. Collaborated with team members to solve issues related to cleanliness and health, while developing responsibility, teamwork, and problem-solving skills.",
          photos: [
            { src: hdanc, alt: "Student Council" },
            { src: hdanc1, alt: "Student Council" },
          ],
        },
      ],
    },
    contact: {
      kicker: "Chapter 05",
      title: "Let's Build Something Together.",
      sub: "Have an idea, a project, or just want to talk about code? My inbox is always open — I reply fast and I listen carefully.",
      socials: "Find me on",
      name: "Name",
      email: "Email",
      message: "Message",
      namePh: "Your name",
      emailPh: "you@email.com",
      messagePh: "Tell me about your idea...",
      send: "Send via WhatsApp",
      note: "Submitting opens WhatsApp in a new tab with your message ready.",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email.",
      errMessage: "Please write a short message.",
    },
    footer: {
      rights: "© 2026 M Sahel Fadillah",
      tagline: "Built with passion, coffee, and countless lines of code.",
    },
  },
  id: {
    nav: {
      home: "Beranda",
      biography: "Biografi",
      skills: "Keahlian",
      projects: "Proyek",
      experience: "Pengalaman",
      contact: "Kontak",
      language: "Bahasa",
      menu: "Menu",
    },
    hero: {
      badge: "Siswa Rekayasa Perangkat Lunak",
      role: "Rekayasa Perangkat Lunak",
      quote:
        "Kode adalah tinta abad ini — setiap baris yang kutulis menjadi satu panel dalam cerita dunia yang sedang kubangun.",
      desc: [
        "Saya siswa Rekayasa Perangkat Lunak yang menjadikan setiap proyek sebagai kesempatan membangun sesuatu yang benar-benar bermakna.",
        "Hari-hari saya diisi dengan membangun aplikasi web modern, merapikan antarmuka hingga terasa ringan, dan mempelajari teknologi yang membentuk masa depan.",
        "Saya senang menjadi mentor — menjelaskan konsep sulit sampai orang lain benar-benar paham adalah kemenangan tersendiri.",
        "Tujuan saya sederhana: mengubah ide menjadi pengalaman digital yang nyaman digunakan.",
      ],
      cta1: "Lihat Proyek",
      cta2: "Hubungi Saya",
      scroll: "Gulir",
    },
    bio: {
      kicker: "Bab 01",
      title: "Biografi",
      sub: "Profil karakter seorang developer yang terus berkembang.",
      name: "Nama",
      birth: "Kelahiran",
      birthPlace: "Bekasi",
      birthDate: "19 September 2010",
      education: "Pendidikan Saat Ini",
      school: "SMK IDN Boarding School",
      classLabel: "Kelas",
      className: "XI RPL B",
      history: "Riwayat Pendidikan",
      h1: "SMP Nusaibah LIBS",
      h2: "SMK IDN Boarding School",
      note: "Saat ini fokus pada rekayasa web, arsitektur yang rapi, dan pengembangan berbasis desain.",
    },
    skills: {
      kicker: "Bab 02",
      title: "Keahlian",
      sub: "Teknologi yang saya gunakan setiap hari.",
      aiTitle: "Alat AI",
      aiSub: "Rekan kerja dalam alur kerja harian saya.",
    },
    projects: {
      kicker: "Bab 03",
      title: "Proyek",
      sub: "Karya pilihan, yang sudah rilis dan sedang dikerjakan.",
      more: "Lihat Selengkapnya",
      less: "Tampilkan Lebih Sedikit",
      view: "Studi kasus",
    },
    experience: {
      kicker: "Bab 04",
      title: "Pengalaman",
      sub: "Tempat saya menerapkan keahlian ini.",
      more: "Lihat Selengkapnya",
      less: "Tampilkan Lebih Sedikit",
      list: [
        {
          role: "Mentor IT",
          date: "Apr 2026 – Sekarang",
          location: "Bekasi, Jawa Barat, Indonesia",
          type: "Al Ihsan Bekasi",
          p1: "Memberikan mentoring pengembangan web dengan membimbing siswa memahami konsep dasar dan praktik, termasuk pemrograman dasar serta pengembangan proyek. Memfasilitasi sesi belajar sekaligus mengasah kemampuan komunikasi dengan menjelaskan materi teknis secara jelas dan menarik.",
          p2: "Mendampingi siswa menyelesaikan tantangan koding dan proses debugging, serta mendorong partisipasi aktif untuk membangun kepercayaan diri dan pemahaman yang lebih mendalam di bidang IT.",
          photos: [
            { src: itmentor, alt: "IT Mentor" },
            { src: itmentor1, alt: "IT Mentor" },
          ],
        },
        {
          role: "Divisi Urusan Sosial",
          date: "Jan 2025 – Sekarang",
          location: "Bogor, Indonesia",
          type: "IDN Student Council",
          p1: "Berkontribusi aktif pada Divisi Sosial dengan berperan sebagai pembawa acara (MC) dalam berbagai kegiatan siswa serta menyampaikan pengumuman kepada komunitas siswa. Mengembangkan keterampilan berbicara di depan umum, kepercayaan diri, dan kemampuan komunikasi yang mumpuni, termasuk berinteraksi dengan orang tua siswa selama kunjungan dan survei sekolah.",
          p2: "Kolaborasi dalam tim untuk meningkatkan koordinasi, pemecahan masalah, dan rasa tanggung jawab yang kuat dalam mengorganisasi serta melaksanakan kegiatan.",
          photos: [
            { src: isc, alt: "IDN Student Council" },
            { src: isc1, alt: "IDN Student Council" },
          ],
        },
        {
          role: "Sekretaris",
          date: "Jan 2024 – Jan 202",
          location: "Bandung, Jawa Barat, Indonesia",
          type: "Organisasi Siswa Intra Sekolah",
          p1: "Mengelola tugas-tugas administratif, termasuk mendokumentasikan notulensi rapat, mengatur jadwal, dan memelihara arsip resmi organisasi. Memastikan komunikasi yang efektif di dalam tim dengan mengoordinasikan arus informasi dan mendukung persiapan acara.",
          p2: "Mengembangkan keterampilan organisasi yang kuat, ketelitian, serta rasa tanggung jawab dalam menangani dokumen penting dan tenggat waktu.",
          photos: [
            { src: secre, alt: "Student Council" },
            { src: secre1, alt: "Student Council" },
          ],
        },
        {
          role: "Divisi Kesehatan & Kebersihan",
          date: "Jan 2023 – Jan 2024",
          location: "Bandung, Jawa Barat, Indonesia",
          type: "Organisasi Siswa Intra Sekolah",
          p1: "Berkontribusi pada Divisi Kesehatan & Kebersihan dengan mempromosikan kesadaran akan kebersihan serta menjaga lingkungan sekolah yang bersih dan sehat. Mengoordinasikan program kebersihan dan memantau partisipasi siswa guna memastikan kedisiplinan dan konsistensi.",
          p2: "Berhasil menyelenggarakan dan melaksanakan acara lingkungan berskala besar, EcoBreak, yang mencakup inisiatif pengumpulan sampah selama tiga bulan dan secara signifikan meningkatkan kebersihan lingkungan sekolah. Sampah yang terkumpul kemudian dimanfaatkan dalam sebuah kompetisi kreatif yang mendorong siswa untuk mengubah bahan daur ulang menjadi proyek-proyek inovatif. Bekerja sama dengan anggota tim untuk mengatasi masalah terkait kebersihan dan kesehatan, sekaligus mengembangkan rasa tanggung jawab, kerja sama tim, dan keterampilan pemecahan masalah.",
          photos: [
             { src: hdanc, alt: "Student Council" },
            { src: hdanc1, alt: "Student Council" },
          ],
        },
      ],
    },
    contact: {
      kicker: "Bab 05",
      title: "Mari Bangun Sesuatu Bersama.",
      sub: "Punya ide, proyek, atau sekadar ingin berdiskusi tentang kode? Pesan Anda selalu saya tunggu — saya membalas cepat dan mendengarkan dengan saksama.",
      socials: "Temukan saya di",
      name: "Nama",
      email: "Email",
      message: "Pesan",
      namePh: "Nama Anda",
      emailPh: "anda@email.com",
      messagePh: "Ceritakan ide Anda...",
      send: "Kirim via WhatsApp",
      note: "Mengirim akan membuka WhatsApp di tab baru dengan pesan Anda.",
      errName: "Mohon isi nama Anda.",
      errEmail: "Mohon masukkan email yang valid.",
      errMessage: "Mohon tulis pesan singkat.",
    },
    footer: {
      rights: "© 2026 M Sahel Fadillah",
      tagline: "Dibangun dengan semangat, kopi, dan ribuan baris kode.",
    },
  },
} as const;

type Dict = (typeof dict)["en"];

const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}>({ lang: "en", setLang: () => {}, t: dict.en });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const value = useMemo(() => ({ lang, setLang, t: dict[lang] as Dict }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);