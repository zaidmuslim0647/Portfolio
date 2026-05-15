"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";

interface Props {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: Props) {
  const isAI = project.category === "ai";
  const accentColor = isAI ? "#22d3ee" : "#a78bfa";
  const categoryLabel = isAI ? "AI & ML" : "Automation";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative flex flex-col rounded-2xl border border-[#1f1f1f] bg-[#111111] p-6 overflow-hidden hover:border-[#2a2a2a] transition-all duration-300"
    >
      {/* Gradient background on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
      />

      {/* Category badge */}
      <div className="relative flex items-start justify-between mb-4">
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{
            color: accentColor,
            background: `${accentColor}18`,
            border: `1px solid ${accentColor}30`,
          }}
        >
          {categoryLabel}
        </span>
      </div>

      {/* Title */}
      <h3 className="relative text-lg font-bold text-[#f1f5f9] mb-3 group-hover:text-white transition-colors">
        {project.title}
      </h3>

      {/* Description */}
      <p className="relative text-sm text-[#94a3b8] leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Highlights */}
      <ul className="relative space-y-1.5 mb-5">
        {project.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-xs text-[#94a3b8]">
            <span
              className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: accentColor }}
            />
            {h}
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div className="relative flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-lg bg-[#1a1a1a] text-[#94a3b8] border border-[#252525]"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
