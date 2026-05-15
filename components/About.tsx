"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "9+", label: "Projects Delivered" },
  { value: "2", label: "Domains" },
  { value: "Real", label: "Client Work" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase mb-4">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 leading-tight">
            Turning complex problems into{" "}
            <span className="gradient-text">working systems</span>
          </h2>

          <div className="space-y-4 text-[#94a3b8] text-lg leading-relaxed max-w-3xl">
            <p>
              I&apos;m Zaid Muslim, a CS-backed developer who builds at the intersection
              of artificial intelligence and business automation. I design and ship
              end-to-end systems — from custom NLP models and RAG pipelines to
              multi-channel AI agents and workflow automations — that clients rely
              on daily.
            </p>
            <p>
              My projects span luxury medspas, B2B sales teams, e-commerce stores,
              and engineering firms. Whether it&apos;s a 35-node n8n workflow or a
              transformer architecture built from scratch in PyTorch, I care about
              one thing: does it solve the problem reliably?
            </p>
            <p>
              I work fast, communicate clearly, and deliver systems that actually
              get used — not ones that gather dust in a repository.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex flex-col items-center px-8 py-5 rounded-2xl border border-[#1f1f1f] bg-[#111111]"
              >
                <span className="text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </span>
                <span className="text-sm text-[#94a3b8]">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
