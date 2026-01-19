// src/data/resume-data.ts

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
    medium: "https://medium.com/@viplavfauzdar",
  }
};

export const aboutData = {
  summary: `IT Architect and Senior Software Engineer with 25+ years delivering secure, scalable enterprise applications for Fortune 1000 companies and government agencies. Expert in Java, Spring Boot, cloud-native platforms (AWS, GCP, Azure), and DevSecOps with deep security tooling integration across CI/CD pipelines.`,
  aiFocus: `Recent focus on AI-powered solutions using LangChain, RAG, Ollama, OpenAI API, PyTorch, and TensorFlow — building intelligent automation, real-time analytics, and self-hosted LLM workflows. Skilled in threat modeling, AI threat review, and secure SDLC for high-compliance environments.`,
  leadership: `Proven leader in Agile and Scrum environments, mentoring teams and modernizing legacy systems with cutting-edge technology.`
};

export const skillsData = {
  languages: ["Java (8-21)", "Python", "TypeScript", "JavaScript (ES6+)", "Node.js"],
  frameworks: [
    "Spring Boot", 
    "Spring Integration", 
    "Spring AOP", 
    "React", 
    "Angular", 
    "FastAPI", 
    "Flask", 
    "gRPC", 
    "Protocol Buffers"
  ],
  cloud: [
    "AWS", 
    "GCP", 
    "Azure", 
    "Kubernetes", 
    "Terraform", 
    "Docker", 
    "Helm", 
    "Docker Compose"
  ],
  security: ["DevSecOps", "SAST/SCA/DAST", "OAuth2/JWT", "STRIDE Threat Modeling", "AI Security"],
  ai_ml: ["LangChain", "RAG", "PyTorch", "TensorFlow", "Ollama", "Hugging Face"],
  databases: [
    "PostgreSQL", 
    "MySQL", 
    "Spanner", 
    "BigQuery", 
    "MongoDB", 
    "Redis", 
    "Apache Cassandra"
  ],
  tools: [
    "GitHub Actions", 
    "Jenkins", 
    "Vault", 
    "Grafana", 
    "Prometheus", 
    "Micrometer", 
    "Gradle", 
    "Caffeine", 
    "Testcontainers", 
    "PIT Mutation Testing"
  ],
  testing: ["JUnit 5", "Mockito", "Cucumber", "JaCoCo", "BDD/TDD"]
};

export const techStackData = {
  title: "Tech Stack",
  experienceHighlight: "25+ years of enterprise delivery",
  approachHighlight: "pragmatic architecture choices over trend chasing",
  summary:
    "I build durable platforms with clear trade-offs, biasing for security, observability, and performance at scale.",
  principles: [
    "Security by default",
    "Clear ownership",
    "Operational simplicity",
    "Measured performance",
    "Automation first"
  ],
  stack: [
    { category: "Languages", text: "Java (8-21), TypeScript, Python", emoji: "🧠" },
    { category: "Frameworks", text: "Spring Boot, React, FastAPI", emoji: "🧩" },
    { category: "Cloud", text: "AWS, GCP, Azure, Kubernetes", emoji: "☁️" },
    { category: "Data", text: "PostgreSQL, BigQuery, Cassandra", emoji: "🗄️" },
    { category: "AI/ML", text: "LangChain, RAG, PyTorch, Ollama", emoji: "🤖" },
    { category: "DevSecOps", text: "GitHub Actions, Terraform, SAST/DAST", emoji: "🔒" }
  ]
};

export const experienceData: Experience[] = [
  {
    title: "Senior Software Engineer (Contractor)",
    company: "The Home Depot SFO",
    location: "Atlanta, GA",
    period: "Oct 2025 – Present",
    bullets: [
      "Platform ownership of 7+ production microservices (cache-manager, streaming, bulk-processor, data-loader, cassandra-client, integration-tests, commons-workflows) serving HD Supply Chain",
      "Designed cloud-native backend with Java 21/17, Spring Boot, Spring Integration, and AOP; implemented high-performance data access with Apache Cassandra (DataStax Driver/Mapper) and Caffeine caching with Micrometer observability",
      "Built event-driven architecture using GCP Pub/Sub, gRPC, and Protocol Buffers for real-time message processing, transforming data streams and publishing to BigQuery for downstream analytics",
      "Enforced TDD/BDD with JUnit 5, Mockito, Testcontainers, and Cucumber; maintained 85%+ coverage with JaCoCo, PIT mutation testing, SonarQube quality gates in GitHub Actions CI/CD",
      "Containerized microservices with Docker, deployed via Kubernetes and Helm charts; practiced Agile XP with paired programming, feature flags, and incremental delivery in enterprise environment"
    ],
    tech: [
      "Java 21/17", 
      "Spring Boot", 
      "Spring Integration", 
      "Spring AOP", 
      "Apache Cassandra", 
      "Caffeine", 
      "Micrometer",
      "GCP Pub/Sub", 
      "gRPC", 
      "Protocol Buffers", 
      "BigQuery", 
      "JUnit 5", 
      "Testcontainers", 
      "Cucumber", 
      "JaCoCo", 
      "PIT", 
      "Gradle", 
      "Docker", 
      "Kubernetes", 
      "Helm"
    ],
    impact: "Owning 7+ critical microservices with 99.9% uptime"
  },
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

export const innovationHighlights = [
  { year: "2024", title: "AI-Powered CI/CD Security", description: "First to integrate LLM-based threat modeling into GitHub Actions" },
  { year: "2004", title: "Live TV Streaming Server", description: "Built pre-YouTube era streaming infrastructure using Java media frameworks" },
  { year: "2003", title: "Neighborhood Wi-Fi Sharing", description: "Created community hotspot network pre-commercial Wi-Fi sharing" },
  { year: "2001", title: "Peer-to-Peer File Sharing", description: "Java-based decentralized Napster alternative with distributed indexing" },
  { year: "1999", title: "Online Food Ordering System", description: "Web-based restaurant ordering before the concept became mainstream" }
];

export const contactData = {
  email: "viplav.fauzdar@gmail.com",
  phone: "678-462-4453",
  location: "Decatur, GA",
  availability: "Available for AI/ML & DevSecOps Consulting",
  socials: heroData.socials
};
