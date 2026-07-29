import { motion } from "framer-motion";
import { Github, Instagram, Linkedin, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./decor";

const WHATSAPP = "6289635961213";

const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mshlfadillah", Icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/mshlf_/", Icon: Instagram },
  { name: "GitHub", href: "https://github.com/mshlfdllh", Icon: Github },
  { name: "WhatsApp", href: `https://wa.me/${WHATSAPP}`, Icon: MessageCircle },
];

export function Contact() {
  const { t } = useLang();``
  const [errors, setErrors] = useState<Record<string, string>>({});

  const schema = z.object({
    name: z.string().trim().min(1, t.contact.errName).max(100),
    email: z.string().trim().email(t.contact.errEmail).max(255),
    message: z.string().trim().min(1, t.contact.errMessage).max(1000),
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    const { name, email, message } = parsed.data;
    const text = `Hello, my name is ${name}\n\nEmail:\n${email}\n\nMessage:\n${message}\n\nI found your portfolio and would love to connect with you.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const field =
    "w-full rounded-xl border-2 border-ink bg-background px-4 py-3 text-sm outline-none transition-shadow duration-300 placeholder:text-muted-foreground focus:shadow-[var(--shadow-ink-sm)]";

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker={t.contact.kicker} title={t.contact.title} sub={t.contact.sub} />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <p className="mono-label">{t.contact.socials}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {SOCIALS.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group panel flex items-center justify-between gap-3 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-ink-sm)]"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-5 w-5" aria-hidden />
                      <span className="font-display text-sm font-semibold">{name}</span>
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">↗</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="panel mt-6 bg-halftone p-5 font-mono text-xs leading-relaxed">
              <span className="text-muted-foreground">const</span> collaboration ={" "}
              <span className="text-muted-foreground">await</span> reachOut();
              <span className="caret ml-1 inline-block h-3 w-[7px] translate-y-[1px] bg-ink" />
            </div>
          </Reveal>

          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="panel-ink space-y-5 p-6 sm:p-8"
          >
            <div>
              <label htmlFor="name" className="mono-label">
                {t.contact.name}
              </label>
              <input
                id="name"
                name="name"
                maxLength={100}
                placeholder={t.contact.namePh}
                className={`mt-2 ${field}`}
              />
              {errors.name ? <p className="mt-1.5 text-xs font-medium">{errors.name}</p> : null}
            </div>
            <div>
              <label htmlFor="email" className="mono-label">
                {t.contact.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                maxLength={255}
                placeholder={t.contact.emailPh}
                className={`mt-2 ${field}`}
              />
              {errors.email ? <p className="mt-1.5 text-xs font-medium">{errors.email}</p> : null}
            </div>
            <div>
              <label htmlFor="message" className="mono-label">
                {t.contact.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={1000}
                placeholder={t.contact.messagePh}
                className={`mt-2 resize-none ${field}`}
              />
              {errors.message ? (
                <p className="mt-1.5 text-xs font-medium">{errors.message}</p>
              ) : null}
            </div>
            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-background transition-transform duration-300 hover:-translate-y-1"
            >
              {t.contact.send}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="text-center text-xs text-muted-foreground">{t.contact.note}</p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
