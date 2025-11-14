export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tech: string[];
  impact?: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  links?: {
    github?: string;
    demo?: string;
    article?: string;
  };
}

export const heroData = {
  name: "Viplav Fauzdar",
  title: "IT Architect & Senior Software Engineer",
  subtitle: "25+ Years Building Secure, Scalable Enterprise Systems",
  tagline: "Specializing in AI-Powered Solutions, Cloud-Native Architecture & DevSecOps",
  cta: "View My Work",
  email: "viplav.fauzdar@gmail.com",
  phone: "678-462-4453",
  location: "Decatur, GA",
  socials: {
    linkedin: "https://linkedin.com/in/viplavfauzdar",
    github: "https://github.com/viplavfauzdar",
    medium: "https://medium.com/@viplav.fauzdar",
  }
};

export const aboutData = {
  summary: `IT Architect and Senior Software Engineer with 25+ years delivering secure, scalable enterprise applications for Fortune 1000 companies and government agencies. Expert in Java, Spring Boot, cloud-native platforms (AWS, GCP, Azure), and DevSecOps with deep security tooling integration across CI/CD pipelines.`,
  aiFocus: `Recent focus on AI-powered solutions using LangChain, RAG, Ollama, OpenAI API, PyTorch, and TensorFlow — building intelligent automation, real-time analytics, and self-hosted LLM workflows. Skilled in threat modeling, AI threat review, and secure SDLC for high-compliance environments.`,
  leadership: `Proven leader in Agile and Scrum environments, mentoring teams and modernizing legacy systems with cutting-edge technology.`
};

export const skillsData = {
  languages: ["Java (8-21)", "Python", "TypeScript", "JavaScript (ES6+)", "Node.js"],
  frameworks: ["Spring Boot", "React", "Angular", "FastAPI", "Flask"],
  cloud: ["AWS", "GCP", "Azure", "Kubernetes", "Terraform", "Docker"],
  security: ["DevSecOps", "SAST/SCA/DAST", "OAuth2/JWT", "STRIDE Threat Modeling", "AI Security"],
  ai_ml: ["LangChain", "RAG", "PyTorch", "TensorFlow", "Ollama", "Hugging Face"],
  databases: ["PostgreSQL", "MySQL", "Spanner", "BigQuery", "MongoDB", "Redis"],
  tools: ["GitHub Actions", "Jenkins", "Vault", "Grafana", "Prometheus"]
};

export const experienceData: Experience[] = [
  {
    title: "AI Engineer – Independent Consultant",
    company: "Self-Employed",
    location: "Atlanta, GA",
    period: "Jan 2025 – Present",
    bullets: [
      "Embedded AI-powered threat modeling into CI pipeline using STRIDE + OpenAI API, auto-generating Markdown risk reports from code diffs",
      "Integrated LangChain + Ollama (gpt-oss:20b) with ELK stack for semantic log analysis, accelerating root cause analysis by 60%",
      "Fine-tuned GPT-2 with LoRA on Apple Silicon, built interactive Gradio UI for real-time local LLM inference",
      "Developed AI-powered stock trading bot with LangChain + PyTorch for live strategy generation and automated trading",
      "Built multimedia RAG app with OCR, audio/video transcription, and semantic search via Streamlit UI"
    ],
    tech: ["LangChain", "Ollama", "OpenAI", "PyTorch", "LoRA", "RAG", "Gradio", "Streamlit"],
    impact: "Delivered 5+ production-ready AI prototypes"
  },
  {
    title: "Senior Software Engineer (Contractor)",
    company: "The Home Depot Warehouse",
    location: "Atlanta, GA",
    period: "Sept 2024 – Jan 2025",
    bullets: [
      "Developed REST/gRPC services with Java 17 & Spring Boot on GCP (Spanner, BigQuery, Pub/Sub)",
      "Integrated DevSecOps tooling into GitHub Actions, reducing CVEs by 45%",
      "Automated infrastructure with Terraform & Kubernetes",
      "Built observability dashboards using Grafana"
    ],
    tech: ["Java 17", "Spring Boot", "GCP", "Terraform", "Kubernetes", "DevSecOps"],
    impact: "Reduced CVEs by 45%"
  },
  {
    title: "Software Engineering Coach DevSecOps (Contractor)",
    company: "CVS Health / Aetna",
    location: "Atlanta, GA",
    period: "May 2022 – Jun 2023",
    bullets: [
      "Led DevSecOps maturity model adoption across 8+ teams",
      "Reduced security alert noise by 40% through false-positive tuning",
      "Enabled secure-by-default infrastructure with Azure Key Vault",
      "Mentored 50+ engineers in TDD/BDD and secure CI/CD"
    ],
    tech: ["Azure", "Spring Boot", "Jenkins", "GitHub Actions", "BDD/TDD"],
    impact: "Coached 50+ engineers, reduced noise by 40%"
  },
  {
    title: "Senior Software Engineer (Contractor)",
    company: "The Home Depot (Cart Commons)",
    location: "Atlanta, GA",
    period: "May 2020 – Nov 2021",
    bullets: [
      "Enhanced transaction engine powering HD.com",
      "Migrated data pipelines to GCP, improving efficiency by 30%",
      "Led Solr → Elasticsearch evaluation",
      "Applied TDD/BDD achieving 85%+ test coverage"
    ],
    tech: ["Java 11", "Spring Boot", "GCP", "Dataflow", "BigQuery", "Elasticsearch"],
    impact: "Improved efficiency by 30%"
  },
  {
    title: "Anchor / Senior Software Engineer",
    company: "The Home Depot (Finance IT)",
    location: "Atlanta, GA",
    period: "Feb 2014 – Mar 2019",
    bullets: [
      "Led teams across Finance IT products (SOX/PII/PCI compliance)",
      "Migrated 30+ legacy apps to PCF with OAuth2",
      "Modernized mainframe apps to Angular/Node.js",
      "Built secure multi-threaded backend systems"
    ],
    tech: ["Java/J2EE", "Spring", "PCF", "Angular", "Node.js", "OAuth2"],
    impact: "Migrated 30+ applications"
  }
];

export const projectsData: Project[] = [
  {
    title: "AI Threat Modeling Pipeline",
    description: "Automated STRIDE threat modeling in GitHub Actions CI. Generates Markdown risk reports from code diffs using OpenAI API.",
    tech: ["LangChain", "OpenAI API", "GitHub Actions", "STRIDE"],
    links: { github: "#", article: "#" }
  },
  {
    title: "Semantic Log Analyzer",
    description: "Natural language log querying with LangChain + Ollama (20B LLM) integrated with ELK stack.",
    tech: ["LangChain", "Ollama", "Elasticsearch", "Logstash", "Kibana"],
    links: { github: "#", demo: "#" }
  },
  {
    title: "LoRA Fine-Tuning Toolkit",
    description: "Apple Silicon optimized LLM pipeline. Fine-tunes GPT-2 with LoRA using Hugging Face PEFT.",
    tech: ["PyTorch", "LoRA", "PEFT", "Hugging Face", "Gradio"],
    links: { github: "#" }
  },
  {
    title: "Multimedia RAG Application",
    description: "Production RAG with OCR, audio/video transcription, semantic search via Streamlit UI.",
    tech: ["RAG", "OCR", "Whisper", "ChromaDB", "Streamlit"],
    links: { github: "#", demo: "#" }
  },
  {
    title: "AI Stock Trading Bot",
    description: "Live trading bot with LangChain for strategy generation and PyTorch for predictions.",
    tech: ["LangChain", "PyTorch", "Alpaca SDK", "Pandas"],
    links: { github: "#" }
  },
  {
    title: "Smart Garage IoT Controller",
    description: "Raspberry Pi + Flask + Siri Shortcuts. Pre-dates mainstream smart home devices.",
    tech: ["Raspberry Pi", "Flask", "Python", "IoT"],
    links: { github: "#" }
  }
];

export const contactData = {
  email: "viplav.fauzdar@gmail.com",
  phone: "678-462-4453",
  location: "Decatur, GA",
  availability: "Available for AI/ML & DevSecOps Consulting",
  socials: heroData.socials
};
