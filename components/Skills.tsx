"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Brain,
  Cpu,
  Database,
  MessageSquare,
  Zap,
  Globe,
  Mail,
  ShoppingCart,
} from "lucide-react";

const aiSkills = [
  { icon: Brain, label: "NLP & Transformers", desc: "RAG, attention, BERT-style encoders" },
  { icon: Cpu, label: "Deep Learning", desc: "PyTorch, CNNs, BiLSTM-CRF, fine-tuning" },
  { icon: Database, label: "Vector Databases", desc: "FAISS, dense retrieval, embeddings" },
  { icon: MessageSquare, label: "LLM Integration", desc: "OpenAI, Ollama, Gemini, prompt engineering" },
];

const automationSkills = [
  { icon: Zap, label: "n8n Workflows", desc: "End-to-end multi-step automation design" },
  { icon: Globe, label: "API Orchestration", desc: "REST APIs, webhooks, RapidAPI, Supabase" },
  { icon: Mail, label: "Google Workspace", desc: "Gmail, Drive, Sheets, Docs integration" },
  { icon: ShoppingCart, label: "Business Systems", desc: "CRM, e-commerce, Twilio, WhatsApp, Salla" },
];

interface SkillCardProps {
  icon: React.ElementType;
  label: string;
  desc: string;
  delay: number;
  inView: boolean;
}

function SkillItem({ icon: Icon, label, desc, delay, inView }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay }}
      className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#1a1a1a] transition-colors"
    >
      <div className="mt-0.5 p-2 rounded-lg bg-[#1f1f1f]">
        <Icon size={16} className="text-[#22d3ee]" />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#f1f5f9]">{label}</p>
        <p className="text-xs text-[#94a3b8] mt-0.5">{desc}</p>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="py-28 px-6 bg-[#0c0c0c]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-semibold tracking-widest text-[#a78bfa] uppercase mb-4">
            Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Two domains.{" "}
            <span className="gradient-text">One developer.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* AI Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-[#1f1f1f] bg-[#111111] p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="p-2.5 rounded-xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(34,211,238,0.15) 0%, rgba(34,211,238,0.05) 100%)",
                  border: "1px solid rgba(34,211,238,0.2)",
                }}
              >
                <Brain size={20} className="text-[#22d3ee]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#f1f5f9]">
                  AI & Machine Learning
                </h3>
                <p className="text-xs text-[#94a3b8]">
                  NLP · Deep Learning · RAG
                </p>
              </div>
            </div>
            <div className="space-y-1">
              {aiSkills.map((skill, i) => (
                <SkillItem
                  key={skill.label}
                  {...skill}
                  delay={0.2 + i * 0.07}
                  inView={inView}
                />
              ))}
            </div>
          </motion.div>

          {/* Automation Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl border border-[#1f1f1f] bg-[#111111] p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="p-2.5 rounded-xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(167,139,250,0.15) 0%, rgba(167,139,250,0.05) 100%)",
                  border: "1px solid rgba(167,139,250,0.2)",
                }}
              >
                <Zap size={20} className="text-[#a78bfa]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#f1f5f9]">
                  Workflow Automation
                </h3>
                <p className="text-xs text-[#94a3b8]">
                  n8n · API Integrations · AI Agents
                </p>
              </div>
            </div>
            <div className="space-y-1">
              {automationSkills.map((skill, i) => (
                <SkillItem
                  key={skill.label}
                  {...skill}
                  delay={0.3 + i * 0.07}
                  inView={inView}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
