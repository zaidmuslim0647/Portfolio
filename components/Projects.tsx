"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

type Filter = "all" | "ai" | "automation";

const tabs: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All Projects", count: projects.length },
  {
    id: "ai",
    label: "AI & ML",
    count: projects.filter((p) => p.category === "ai").length,
  },
  {
    id: "automation",
    label: "Automation",
    count: projects.filter((p) => p.category === "automation").length,
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase mb-4">
            Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Projects that{" "}
            <span className="gradient-text">shipped & ran</span>
          </h2>
          <p className="text-[#94a3b8] max-w-xl mx-auto">
            A selection of AI systems and automation workflows built for real
            clients and research.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-10"
        >
          <div className="flex gap-2 p-1 rounded-full border border-[#1f1f1f] bg-[#111111]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  filter === tab.id
                    ? "text-[#080808]"
                    : "text-[#94a3b8] hover:text-[#f1f5f9]"
                }`}
              >
                {filter === tab.id && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, #22d3ee 0%, #a78bfa 100%)",
                    }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">
                  {tab.label}{" "}
                  <span className="opacity-60">({tab.count})</span>
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
