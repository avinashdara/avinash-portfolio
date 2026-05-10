export const stats = [
  { value: "10+", label: "AI Initiatives Launched" },
  { value: "25K+", label: "LinkedIn Followers & Thought Leadership" },
  { value: "30K", label: "Paid subscribers grown" },
  { value: "1M+", label: "Users across public utility deployments" }
];

export const career = [
  { year: "Oct 2025 – now", company: "Enterprise SaaS", role: "Product Lead – AI · L&D Agent, JIT Microlearning, Agentic Authoring" },
  { year: "2022 – Sep 2025", company: "EdTech", role: "Head of Product – AI & Platform · Grew paid subs 800 → 30,000" },
  { year: "2018 – 2022", company: "CyberEye", role: "Senior PM – Enterprise IoT & SaaS · Delivered large-scale public utility deployments" },
  { year: "2014 – 2017", company: "iBuild", role: "Founding Product Manager" },
  { year: "2012 – 2014", company: "NVIDIA", role: "ASIC Design Engineer" }
];

export const education = [
  { year: "2008 – 2012", institution: "IIIT Hyderabad", degree: "B.Tech, Electronics and Communication Engineering (ECE)" },
  { year: "2024", institution: "Reforge", degree: "Product Leadership Program" }
];

export const projects = {
  saas: [
    {
      name: "JIT Microlearning — Pre-Call Microprep & Adaptive Skills Coach",
      type: "Two working Next.js prototypes + system architecture",
      desc: "Delivers bite-sized training to sales reps at the exact moment a deal or meeting needs a specific skill. Built two complementary prototypes: a 60-second pre-call prep flow with AI buyer roleplay and rubric-based scoring, and a near-pixel-accurate shell with in-app JIT modal and 7-tab activity timeline.",
      tags: [["AI Agents", "blue"], ["Next.js / React 19", ""], ["Signal Architecture", "teal"], ["GPT-4o", ""]],
      impact: "Canonical JIT Input Contract defined. Signal engine spans AMF scores, deal warnings, calendar stage, and peer benchmarks.",
      role: "Product Lead",
      skills: "Full-stack prototyping, signal-engine design, executive comms, marketing video storyboarding"
    },
    {
      name: "SCORM Content Intelligence",
      type: "Platform Strategy & AI Architecture",
      desc: "Platform-layer architecture that cracks open SCORM training packages, fingerprints authoring tools at upload, and writes one canonical text field. This single ingestion pipeline automatically lights up every downstream AI service (Search, Agent Q&A, JIT, Quiz Me, Adaptive, dedup) with no per-service ingestion needed.",
      tags: [["Content Intelligence", "teal"], ["Platform Layer", "blue"], ["Strategy", "amber"]],
      impact: "Proposed a canonical content layer feeding many AI services. Led the end-to-end strategy, including pitch decks, cinematic video plan, and technical design.",
      role: "Product Lead",
      skills: "Product strategy, technical narrative, AI architecture design"
    },
    {
      name: "Agentic Course Authoring MVP",
      type: "End-to-End Live Agent Experience",
      desc: "End-to-end agent building experience integrated with core AI services and deployed live for creating net-new courses. Features a three-stage AI authoring flow grounded in real instructional design: Course Plan → Lesson Outline → Lesson Content within a Tiptap canvas and Notion/Cursor-style chat sidebar.",
      tags: [["Agentic UX", "blue"], ["Live Deployment", "teal"], ["Gemini / OpenAI", ""]],
      impact: "Enabled instructional designers and sales enablement teams to accelerate course creation from weeks to hours.",
      role: "Product Lead",
      skills: "Agentic UX design, structured-output prompting, applied pedagogy, platform integration"
    },
    {
      name: "Meeting Simulator (Boardroom)",
      type: "Working React/Vite prototype + Tech Design",
      desc: "Simulates a realistic boardroom: 8 AI executive personas (CMO, CTO, CFO, etc.) debate a strategic question, then an AI facilitator synthesizes responses into consensus points. Integrated ElevenLabs voice cloning with full consent governance.",
      tags: [["Multi-agent Orchestration", "blue"], ["Voice Cloning", "amber"], ["React Prototype", ""]],
      impact: "Demonstrated multi-agent orchestration and established a pilot runbook for synthetic voice consent governance.",
      role: "Product Lead",
      skills: "Multi-agent orchestration UX, voice/TTS pilot design, security-grade tech design"
    }
  ],
  edtech: [
    {
      name: "AI Tutor — Personalized Doubt-Solving Copilot",
      type: "Shipped product",
      desc: "Student-side tutor that solves doubts in the moment, personalized to the student's progress, what's on their screen, and how expert human tutors actually teach — scaffolding, hinting, asking back, and adjusting depth dynamically.",
      tags: [["Pedagogy-aware RAG", "teal"], ["Context-grounded", ""], ["EdTech", "blue"], ["Shipped", ""]],
      impact: "Progress-aware + on-screen context combined in one tutor persona. Distinct from generic LLM chat.",
      role: "Product Lead",
      skills: "Pedagogical prompt design, context-grounded RAG, conversational UX"
    },
    {
      name: "Institute Copilot",
      type: "Shipped product",
      desc: "Decision-support copilot for institute leaders that ingests 12+ feedback channels — students, parents, teachers, ops, partners — and produces one synthesized view ranking issues by impact and recurrence. Replaced 12 dashboards and 5 spreadsheets.",
      tags: [["Multi-source Synthesis", "teal"], ["Executive UX", ""], ["Shipped", ""], ["Prioritization", "amber"]],
      impact: "12+ distinct data sources unified. Leadership clarity on where to act, not just what happened.",
      role: "Product Lead",
      skills: "Multi-source qualitative + quantitative synthesis, executive decision-support UX"
    },
    {
      name: "Classroom Intelligence",
      type: "Shipped product",
      desc: "Helps instructors improve by analyzing classroom audio alongside student performance signals. Surfaces which segments lost engagement, which concepts struggled downstream, and how delivery correlates with outcomes — turning each lecture into a coaching loop.",
      tags: [["Audio + Behavioral Data", "coral"], ["Coaching Loop", "teal"], ["Shipped", ""]],
      impact: "Lecture-to-coaching feedback loop with measurable downstream outcome correlation.",
      role: "Product Lead",
      skills: "Audio + behavioral data fusion, coaching-loop product design"
    },
    {
      name: "Podcast Copilot",
      type: "Shipped product",
      desc: "Lets a listener chat directly with the podcast guest — ask follow-ups, dig deeper — grounded in that guest's actual perspective, not a generic LLM. Converts passive listening into a personal conversation with the expert.",
      tags: [["Persona-grounded RAG", "blue"], ["Conversational UX", ""], ["Shipped", ""]],
      impact: "Character-faithful response generation from long-form audio. Novel inversion of passive media.",
      role: "Product Lead",
      skills: "Persona-grounded RAG, conversational UX over long-form audio"
    }
  ],
  enterprise_iot: [
    {
      name: "Strategic Asset Intelligence",
      type: "Shipped product · Enterprise IoT & SaaS",
      desc: "Delivered large-scale deployments for public utilities. Built the end-to-end hardware, firmware, SaaS platform, and deployment network specifically designed for zero coverage areas.",
      tags: [["Enterprise IoT", "blue"], ["SaaS Platform", "teal"], ["Hardware & Firmware", "coral"], ["Zero Coverage Network", "amber"]],
      impact: "Drove ₹300 Cr value impact and provided real-time visibility for 1M+ users.",
      role: "Product Lead",
      skills: "Hardware/Firmware architecture, Enterprise SaaS rollout, large-scale deployment strategy"
    },
    {
      name: "OctaBrix — All-in-One IoT Development Module",
      type: "Hardware product — IoT learning platform",
      desc: "One of the first all-in-one IoT development modules made in India. A single board that bundled everything a beginner needs to start building IoT projects — sensors, LEDs, actuators. Features multi-IDE and multi-language support.",
      tags: [["Hardware Product", "amber"], ["IoT", "teal"], ["Made in India", ""]],
      impact: "Flattened the 'Day 1 of IoT' learning curve for institutions and makers.",
      role: "Product Lead",
      skills: "Hardware product design, India-first hardware manufacturing, SDK/firmware design"
    },
    {
      name: "LoRa Long-Range Tracker",
      type: "End-to-end hardware product",
      desc: "A long-range asset/location tracker built on LoRaWAN, designed and produced entirely in-house — concept, schematic, RF design, power design, PCB layout, certification, and production.",
      tags: [["Hardware", "amber"], ["LoRaWAN", "teal"], ["RF Design", ""]],
      impact: "Holds a verified field record of 120+ km node-to-gateway communication.",
      role: "Product Lead",
      skills: "RF/wireless engineering, LPWAN systems, PCB & power design, taking hardware to production"
    },
    {
      name: "Smart Home Appliances Portfolio",
      type: "Hardware portfolio",
      desc: "A portfolio of home automation hardware built in-house, including a Smart Mirror with ambient display, smart switchboards/doors, and motion sensors designed to interoperate as a single home automation stack.",
      tags: [["Home Automation", "blue"], ["Embedded Systems", "coral"], ["Sensor Integration", ""]],
      impact: "Designed a family of interoperable devices sharing a common control layer.",
      role: "Product Lead",
      skills: "Embedded systems, sensor/actuator integration, home automation architecture"
    }
  ],
  side: [
    {
      name: "Personalized Story Creator",
      type: "End-to-end AI side project",
      desc: "Takes a child's name, age, interests, and theme and produces a full custom storybook PDF — AI generates the story, then a matching illustration per page, then renders both into a print-ready artifact. Maintains character and style consistency across multiple image generations.",
      tags: [["Multimodal AI", "blue"], ["PDF Pipeline", ""], ["Consumer Product", "amber"]],
      impact: "Full pipeline: story gen → image gen → PDF render. Polished consumer artifact, not just chat output.",
      role: "Solo build",
      skills: "Multimodal AI orchestration, consumer-grade output design"
    },
    {
      name: "Market Intelligence Agent",
      type: "Side project · Automated competitive monitoring",
      desc: "Continuously scans configured competitors and produces structured periodic briefings on news releases, product launches, funding rounds, M&A, leadership changes, pricing shifts, and partnership announcements — pre-digested signals, not raw links.",
      tags: [["Agentic Research", "teal"], ["Competitive Intel", ""], ["Structured Summarization", ""]],
      impact: "PM/founder stays current on competitive landscape without manual trawling.",
      role: "Solo build",
      skills: "Multi-source ingestion, agent-driven research, executive summarization"
    },
    {
      name: "Buyer Copilot (SaaS Procurement Agent)",
      type: "Concept · Inversion of the sales AI stack",
      desc: "Buyer-side copilot that sits in on vendor pitch calls, listens across multiple SaaS vendors, and synthesizes a recommendation tailored to the buyer's actual needs. Inverts the usual dynamic: seller has the AI, buyer has spreadsheets.",
      tags: [["Concept", "amber"], ["Agentic", "blue"], ["Procurement", ""]],
      impact: "Structural inversion thinking on an established market dynamic.",
      role: "Ideated",
      skills: "Inversion thinking, agent-driven multi-call synthesis, recommendation framing"
    }
  ],
  outbound: [
    {
      name: "Uber AI Solutions — The Activation Layer",
      type: "Single-link interactive prototype + concept brief",
      desc: "A self-contained interactive artifact built ahead of a formal application for the Lead PM role. The thesis: Uber's moat isn't supply, it's activation — lowest time-to-trusted-task (TTTT) wins this market. Features a simulated worker view for a courier in Mexico City, an ops dashboard for PMs, and an enterprise view.",
      tags: [["Interactive Prototype", "blue"], ["Marketplace Strategy", "teal"], ["Outbound Craft", "amber"]],
      impact: "Built a 4-view interactive prototype, a 10-slide pitch deck, and complete outreach package to start a high-signal conversation.",
      role: "Product Lead & Prototype Builder",
      skills: "Cold-start product thinking, interactive prototype-as-deliverable, end-to-end outbound craft"
    }
  ]
};
