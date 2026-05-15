"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, MessageCircle } from "lucide-react";

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

type ContactIconComponent =
  | typeof Mail
  | typeof MessageCircle
  | typeof LinkedInIcon
  | typeof GitHubIcon;

interface ContactItem {
  icon: ContactIconComponent;
  label: string;
  value: string;
  href: string;
  color: string;
}

const contacts: ContactItem[] = [
  {
    icon: Mail,
    label: "Email",
    value: "mail2zaidmuslim@gmail.com",
    href: "mailto:mail2zaidmuslim@gmail.com",
    color: "#22d3ee",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/zaid-muslim",
    href: "https://www.linkedin.com/in/zaid-muslim-2a774b225",
    color: "#a78bfa",
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "github.com/zaidmuslim0647",
    href: "https://github.com/zaidmuslim0647",
    color: "#22d3ee",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+92 316 169 0523",
    href: "https://wa.me/923161690523",
    color: "#a78bfa",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="py-28 px-6 bg-[#0c0c0c]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold tracking-widest text-[#a78bfa] uppercase mb-4">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let&apos;s build something{" "}
            <span className="gradient-text">that matters</span>
          </h2>
          <p className="text-[#94a3b8] max-w-lg mx-auto text-lg">
            Have a project in mind? I&apos;m available for freelance work,
            consulting, and collaborations. Reach out through any channel below.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="group flex items-center gap-4 p-5 rounded-2xl border border-[#1f1f1f] bg-[#111111] hover:border-[#2a2a2a] hover:bg-[#161616] transition-all duration-300 text-left"
              >
                <div
                  className="p-3 rounded-xl shrink-0 transition-transform group-hover:scale-110"
                  style={{
                    background: `${c.color}15`,
                    border: `1px solid ${c.color}30`,
                    color: c.color,
                  }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs text-[#94a3b8] mb-0.5">{c.label}</p>
                  <p className="text-sm font-semibold text-[#f1f5f9] group-hover:text-white transition-colors truncate max-w-[180px]">
                    {c.value}
                  </p>
                </div>
                <span
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                  style={{ color: c.color }}
                >
                  →
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
