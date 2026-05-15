export type Category = "ai" | "automation";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  category: Category;
  gradient: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    title: "Multihop RAG System",
    description:
      "Financial QA engine that decomposes complex queries into sub-questions, iteratively retrieves evidence from a FAISS vector index, and aggregates multi-hop reasoning chains. Parallel indexing infrastructure benchmarked against Amdahl's Law.",
    tags: ["RAG", "FAISS", "PyTorch", "LLM", "Parallel Processing", "FinQA"],
    category: "ai",
    gradient: "from-cyan-500/20 to-blue-500/20",
    highlights: [
      "LLM-based query decomposition with dependency tracking",
      "Parallel corpus indexing — 1.5–2.5× speedup at N=4 workers",
      "Evaluated on FinQA & MultiHop-RAG with Exact Match + F1",
    ],
  },
  {
    title: "Transformer Encoder-Decoder RAG",
    description:
      "Complete RAG pipeline built entirely from scratch in pure PyTorch. Multi-task encoder predicts sentiment + helpfulness and produces dense embeddings for retrieval. Autoregressive decoder generates grounded explanations for Amazon product reviews.",
    tags: [
      "PyTorch",
      "Transformers",
      "Multi-task Learning",
      "Dense Retrieval",
      "Attention",
    ],
    category: "ai",
    gradient: "from-violet-500/20 to-purple-500/20",
    highlights: [
      "Zero HuggingFace — every layer hand-implemented",
      "Weight-tied decoder saves 1.92M parameters",
      "1.28 perplexity; 69.1% retrieval sentiment agreement",
    ],
  },
  {
    title: "BBC Urdu NLP Pipeline",
    description:
      "End-to-end NLP system for Urdu text progressing from classical word embeddings to sequence labeling to topic classification. Covers TF-IDF, PPMI co-occurrence, Skip-gram Word2Vec, BiLSTM-CRF for POS/NER, and a custom Transformer encoder — all from scratch.",
    tags: ["BiLSTM-CRF", "Word2Vec", "NER", "POS Tagging", "Transformers", "Urdu NLP"],
    category: "ai",
    gradient: "from-emerald-500/20 to-teal-500/20",
    highlights: [
      "Non-English language — full Urdu text processing pipeline",
      "CRF decoder with Viterbi for structured sequence prediction",
      "Systematic 4-condition ablation study across embedding methods",
    ],
  },
  {
    title: "Medspa AI Agent",
    description:
      "Unified AI communication platform for a luxury medspa clinic handling SMS, WhatsApp, Instagram, Facebook, and Gmail from a single 35-node n8n workflow. Books appointments, sends automated reminders, runs no-show follow-ups, and generates monthly performance reports.",
    tags: ["n8n", "OpenAI", "Twilio", "WhatsApp", "Instagram", "CRM"],
    category: "automation",
    gradient: "from-pink-500/20 to-rose-500/20",
    highlights: [
      "5 channels unified into one AI assistant",
      "Aesthetic Record CRM integration for appointment sync",
      "Monthly marketing campaign with personalized GPT-4 messaging",
    ],
  },
  {
    title: "Smart Email Router",
    description:
      "30-node LLM-powered system that classifies incoming customer emails and routes them to the right B2B sales rep. Rules (manufacturer, topic, trailer type) are pulled live from Google Sheets; GPT-4 mini matches emails against the rule set and forwards with all attachments.",
    tags: ["n8n", "GPT-4", "Gmail", "Rule-Based AI", "Google Sheets"],
    category: "automation",
    gradient: "from-amber-500/20 to-orange-500/20",
    highlights: [
      "Ad-filter step stops spam before it hits the routing logic",
      "Dynamic rules loaded from Sheets — no redeployment needed",
      "Original attachments preserved through forwarding chain",
    ],
  },
  {
    title: "Google Drive Organizer",
    description:
      "26-node workflow that watches a Google Drive inbox and uses GPT-4 Vision to classify uploaded files (PDFs, images, DOCX) and move them to PARA-method folders with a new standardized filename. Low-confidence classifications trigger a Telegram alert for manual review.",
    tags: ["n8n", "GPT-4 Vision", "Google Drive", "PARA Method", "Telegram"],
    category: "automation",
    gradient: "from-sky-500/20 to-cyan-500/20",
    highlights: [
      "OCR via GPT-4 Vision for scanned images and PDFs",
      "Confidence threshold gates automatic vs. manual review",
      "Full audit trail logged to Google Sheets",
    ],
  },
  {
    title: "Salla E-Commerce Suite",
    description:
      "Three-workflow system for a Saudi 3D-printing store: a bilingual (Arabic/English) WhatsApp chatbot powered by GPT-4 mini, an order-capture pipeline to Supabase, and an automated order-status notifier that polls for updates every 5 minutes.",
    tags: ["n8n", "WhatsApp", "Salla", "Supabase", "GPT-4", "Bilingual"],
    category: "automation",
    gradient: "from-green-500/20 to-emerald-500/20",
    highlights: [
      "Auto-detects language and responds in Arabic or English",
      "Real-time order status pushed via WhatsApp templates",
      "Supabase used as the live order sync database",
    ],
  },
  {
    title: "Automated Report Analyzer",
    description:
      "Monitors an engineering company's Gmail inbox every 5 minutes for PDF attachments, extracts the text, runs GPT-4 analysis, and emails a formatted HTML summary to the QA team with processing metadata and error notifications.",
    tags: ["n8n", "GPT-4", "Gmail", "PDF Processing", "HTML Email"],
    category: "automation",
    gradient: "from-indigo-500/20 to-violet-500/20",
    highlights: [
      "Fully automated — zero manual steps from PDF receipt to report",
      "Graceful error handling with fallback notification emails",
      "Rich HTML output with metadata, summary stats, and analysis",
    ],
  },
  {
    title: "B2B Lead Generation System",
    description:
      "Form-driven workflow where a user specifies a company type and region. The system queries Google Maps via RapidAPI, scrapes up to 50 matching businesses, and populates a Google Sheet with a fresh tab per search — ready for outreach.",
    tags: ["n8n", "RapidAPI", "Google Maps", "Google Sheets", "Lead Gen"],
    category: "automation",
    gradient: "from-yellow-500/20 to-amber-500/20",
    highlights: [
      "Dynamic tab creation keeps searches neatly separated",
      "Up to 50 leads per search with name, website, address, phone",
      "Targets German-market businesses across any industry or region",
    ],
  },
];
