export const portfolioData = {
  personal: {
    name: "Rhea Patel",
    title: "Computer Science Engineer | Software Architecture & AI/ML | Research & Innovation",
    tagline: "Engineering scalable software systems, intelligent algorithms, and transformative computing architectures.",
    specializations: [
      "Artificial Intelligence & Machine Learning",
      "Software Architecture & Scalable Systems",
      "Distributed Computing & Cloud Infrastructure",
      "Algorithmic Problem Solving & Data Structures",
      "Full-Stack Engineering & System Security"
    ],
    location: "Bengaluru, India",
    phone: "+91 7022317704",
    email: "rheapatel2307@gmail.com",
    cgpa: "9.35 / 10",
    rank: "Department 1st Rank — Highest CGPA in 3rd Year CSE, SVIT",
    summary: "Computer Science Engineer, researcher, and builder passionate about creating robust software architectures and high-impact computing technologies. Backed by an IEEE Best Paper Award (IEEE Xplore), an Elsevier publication (ICAIN 2026), and a published Indian Patent.",
    links: {
      linkedin: "https://linkedin.com/in/rhea-patel-460a1b378",
      github: "https://github.com/rheapatel-23",
      ieee: "https://ieeexplore.ieee.org/document/11746413",
      patentNumber: "202541112604"
    },
    // Formspree Form ID for direct in-page AJAX delivery
    formspreeId: "xwvjpgnk",
    // Top marquee achievements that immediately command attention
    trophies: [
      {
        badge: "IEEE Best Paper Award",
        title: "Best Paper Award & Published Paper",
        venue: "ICDSCNC 2026 • Published in IEEE Xplore",
        highlight: "Multimodal Deepfake Verification (~20.76M Params)",
        accent: "from-[#FF6B6B] to-[#FFA07A]"
      },
      {
        badge: "Official Patent",
        title: "Published Indian Patent Application",
        venue: "Indian Patent Office • Gazette Dec 2025",
        highlight: "App. No. 202541112604: Spatio-Temporal Deepfake Learning",
        accent: "from-[#FFA07A] to-[#FFD166]"
      },
      {
        badge: "Elsevier Series (Top 20%)",
        title: "Accepted Paper, ICAIN 2026",
        venue: "Top 20% Competitive Selection • Elsevier Series",
        highlight: "Self-Healing Neuromorphic SNN Security Framework",
        accent: "from-[#2EC4B6] to-[#00B4D8]"
      },
      {
        badge: "Academic Rank 1",
        title: "1st Rank — Highest Department CGPA",
        venue: "Sai Vidya Institute of Technology, Bengaluru",
        highlight: "CGPA 9.35 / 10 through 6th Semester",
        accent: "from-[#9D4EDD] to-[#7B2CBF]"
      }
    ]
  },

  sections: [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "research", label: "Research & Patent" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" }
  ],

  about: {
    headline: "Engineering robust software systems and bridging core computer science with impactful innovation.",
    highlights: [
      { title: "Department 1st Rank", detail: "Highest cumulative 9.35/10 CGPA in CSE at Sai Vidya Institute of Technology." },
      { title: "Research Leadership", detail: "Spearheaded research teams through mathematical formulation, benchmarking, patent filing, and IEEE Best Paper presentation." },
      { title: "Full-Stack & Systems", detail: "Engineered offline-first healthcare mobile systems (Kotlin, SQLite) and multi-threaded enterprise utilities in Java and Python." }
    ],
    education: [
      {
        degree: "B.E. in Computer Science & Engineering",
        institution: "Sai Vidya Institute of Technology, Bengaluru",
        timeline: "2023 – Present",
        grade: "CGPA: 9.35 / 10",
        highlights: "1st Rank (3rd Year CSE) • Lead Researcher, AI & Neuromorphic Systems"
      },
      {
        degree: "Class XII (PCMB)",
        institution: "Kendriya Vidyalaya No. 2",
        timeline: "2022 – 2023",
        grade: "89.6%",
        highlights: "Distinction in Mathematics and Computer Science"
      },
      {
        degree: "Class X",
        institution: "Kendriya Vidyalaya No. 2",
        timeline: "2020 – 2021",
        grade: "93.8%",
        highlights: "High Merit in Sciences and Mathematics"
      }
    ],
    domains: [
      {
        title: "Artificial Intelligence & Intelligent Systems",
        desc: "Developing advanced machine learning architectures, neural networks, and automated intelligence pipelines designed for reliability and real-world deployment.",
        gradient: "from-[#FF5E62] to-[#FF9966]"
      },
      {
        title: "Software Architecture & Scalable Platforms",
        desc: "Engineering distributed enterprise utilities, thread-safe asynchronous microservices, and offline-first mobile synchronization engines.",
        gradient: "from-[#00B4D8] to-[#2EC4B6]"
      },
      {
        title: "Systems Security & Fault-Tolerant Computing",
        desc: "Designing resilient threat detection mechanisms, cryptographic safety protocols, and adaptive self-recovery frameworks for mission-critical applications.",
        gradient: "from-[#7F00FF] to-[#E100FF]"
      }
    ]
  },

  projects: [
    {
      id: "snn-security",
      title: "Self-Healing Security Framework for Spiking Neural Networks",
      role: "Team Lead & Lead Researcher",
      period: "2026 – Present",
      category: "Neuromorphic AI & Adversarial Defense",
      badge: "Elsevier ICAIN 2026 • Top 20% Selection",
      gradient: "from-[#FF6B6B] via-[#FFA07A] to-[#FFD166]",
      tagline: "Live zero-day threat fingerprinting and online synaptic recovery for edge LIF SNNs.",
      description: "Unified security pipeline for Leaky Integrate-and-Fire convolutional SNNs. Detects adversarial anomalies, fingerprints zero-day threat vectors, and self-heals degraded network weights in real-time without costly offline retraining.",
      stats: [
        { value: "96.7%", label: "Detection Rate", sub: "0% False Positives on MNIST" },
        { value: "99.77%", label: "ROC-AUC", sub: "Under multi-vector attacks on N-MNIST" },
        { value: "+22.2 pp", label: "Accuracy Boost", sub: "Outperforms STDP by 26.3 pp" },
        { value: "6 Scenarios", label: "Attack Vectors", sub: "RGA, HART, FGSM, PGD + 2 Custom" }
      ],
      keyPoints: [
        "6D spatio-temporal feature extraction capturing spike rates, temporal jitter, and inter-spike intervals.",
        "EMA Z-score detector coupled with centroid fingerprinting to recognize known attacks and auto-register zero-days.",
        "Supervised Spiking Delta Rule with rollback protection, restoring accuracy by +22.2 pp while preserving pristine clean inference."
      ],
      technologies: ["Python", "PyTorch", "Neuromorphic SNN", "LIF Neurons", "Spiking Delta Rule", "STDP", "Adversarial Robustness", "IIoT Telemetry"],
      githubUrl: "https://github.com/rheapatel-23/Adaptive-Self-Healing-Security-for-Spiking-Neural-Networks",
      paperAnchor: "#research"
    },
    {
      id: "hyb-detect",
      title: "Hyb-Detect: Multimodal Deepfake Detection Framework",
      role: "Team Lead & Primary Author",
      period: "2025",
      category: "Computer Vision & Multimodal Deep Learning",
      badge: "IEEE Best Paper Award & Indian Patent Application",
      gradient: "from-[#2EC4B6] via-[#00B4D8] to-[#7B2CBF]",
      tagline: "Hybrid CNN-BiLSTM-Transformer architecture fusing facial micro-kinetics with acoustic spectrograms.",
      description: "End-to-end multimodal deepfake detection pipeline. Simultaneously processes video frame sequences and audio spectrograms, synchronizing modalities via cross-modal attention to detect subtle generative artifacts.",
      stats: [
        { value: "94.12%", label: "Accuracy", sub: "Benchmarked on FakeAVCeleb" },
        { value: "0.9785", label: "ROC-AUC", sub: "Discriminative confidence score" },
        { value: "~20.76M", label: "Model Size", sub: "Lightweight, CPU/GPU-free pipeline" },
        { value: "+2.0%", label: "Fusion Edge", sub: "Over unimodal video & audio baselines" }
      ],
      keyPoints: [
        "ResNet18 spatial feature encoder paired with Bi-LSTM temporal sequence modeler for micro-expression flicker.",
        "2D-CNN audio spectral analyzer isolating phase distortions and synthetic vocoder markers.",
        "Transformer Cross-Modal Attention dynamically weighting visual vs acoustic vectors to prevent unimodal deception.",
        "Won Best Paper Award at ICDSCNC 2026, published in IEEE Xplore, and filed as Indian Patent Application No. 202541112604."
      ],
      technologies: ["Python", "PyTorch", "ResNet18", "Bi-LSTM", "Transformers", "Cross-Modal Attention", "OpenCV", "Librosa"],
      githubUrl: "https://github.com/rheapatel-23/Deepfake-detection-framework-for-AI-generated-multimedia-data",
      ieeeUrl: "https://ieeexplore.ieee.org/document/11746413",
      certificateUrl: "/best-paper-presenter-award.jpeg"
    },
    {
      id: "asha-saathi",
      title: "ASHA Saathi — Village Health Worker Digital Assistant",
      role: "Full-Stack & Mobile Developer (Hackathon)",
      period: "2026",
      category: "Mobile Systems & Offline-First Infrastructure",
      badge: "College Hackathon Recognition",
      gradient: "from-[#FFA07A] via-[#FF6B6B] to-[#9D4EDD]",
      tagline: "Offline-first healthcare mobile platform empowering frontline community health workers.",
      description: "Offline-first Android application and background sync engine designed for Accredited Social Health Activists (ASHAs) in remote villages with erratic or zero cellular connectivity.",
      stats: [
        { value: "Offline-1st", label: "Architecture", sub: "100% operational without internet" },
        { value: "Auto-Sync", label: "Daemon", sub: "Deterministic conflict resolution" },
        { value: "Native UI", label: "Compose", sub: "High-contrast accessible workflows" },
        { value: "Encrypted", label: "SQLite", sub: "Local secure patient encounters" }
      ],
      keyPoints: [
        "Crafted with Kotlin and Jetpack Compose for outdoor readability and fast touch inputs.",
        "Local SQLite database queues patient prenatal records, child immunizations, and triage notes offline.",
        "Intelligent Node.js background synchronization daemon reconciles multi-worker diffs with zero record loss."
      ],
      technologies: ["Kotlin", "Jetpack Compose", "Android SDK", "Node.js", "Express", "SQLite", "Background Services", "REST APIs"],
      githubUrl: "https://github.com/rheapatel-23"
    }
  ],

  research: [
    {
      id: "ieee-paper",
      type: "Peer-Reviewed Conference Paper & Best Paper Award",
      title: "Hyb-Detect: A Hybrid CNN–BiLSTM–Transformer Framework for Robust Multimodal Deepfake Detection",
      venue: "ICDSCNC 2026 (IEEE Technical Co-Sponsored Conference)",
      date: "Presented 28 Aug 2026",
      status: "Published in IEEE Xplore | Also Accepted at AISIIS 2026",
      award: "Best Paper Award Winner",
      ieeeDocId: "11746413",
      url: "https://ieeexplore.ieee.org/document/11746413",
      certificateUrl: "/best-paper-presenter-award.jpeg",
      abstract: "Proposes Hyb-Detect, a lightweight hybrid framework uniting ResNet18 spatial extraction, Bi-LSTM temporal sequence modeling, and 2D-CNN audio spectrogram modeling via a cross-modal Transformer attention mechanism. Benchmarked on FakeAVCeleb, Hyb-Detect achieves 94.12% accuracy and 0.9785 AUC with only ~20.76M parameters, outperforming unimodal benchmarks by over 2.0% without requiring dedicated GPU accelerators.",
      tags: ["Multimodal Deep Learning", "Deepfake Detection", "Transformers", "Bi-LSTM", "IEEE Xplore"]
    },
    {
      id: "elsevier-paper",
      type: "Accepted Paper — Top 20% Competitive Selection",
      title: "Toward Neuromorphic Security: A Self-Healing SNN Framework with Dynamic Threat Fingerprinting and Supervised Delta Rule Plasticity",
      venue: "ICAIN 2026 (International Conference on Artificial Intelligence and Networks)",
      date: "Publication Series: Elsevier",
      status: "Accepted for Publication (Top 20% Selection)",
      award: "Top 20% Ranked Paper",
      abstract: "Formulates a self-healing architecture for Spiking Neural Networks (SNNs) integrating 6D spatio-temporal representations, an EMA-based Z-score anomaly detector, centroid-based zero-day threat fingerprinting, and a Supervised Spiking Delta Rule with rollback protections. Validations on MNIST, N-MNIST, and IIoT telemetry across 6 attack vectors prove a 96.7% detection rate with zero false alarms and an online accuracy recovery boost of +22.2 pp.",
      tags: ["Neuromorphic Computing", "Spiking Neural Networks (SNN)", "Adversarial Defense", "Bio-Plasticity", "Elsevier"]
    },
    {
      id: "indian-patent",
      type: "Published Indian Patent Application",
      title: "Spatio-Temporal Learning System for Deepfake Detection",
      patentNumber: "Application No. 202541112604",
      filingDate: "Published December 2025",
      jurisdiction: "Indian Patent Office (IPO)",
      status: "Official Gazette Publication",
      abstract: "An inventive system and apparatus for detecting deepfake manipulations across concurrent multimedia streams. Deploys synchronized spatial feature extractors and temporal recurrent architectures coupled to a cross-attention transformer engine, synthesizing multi-spectral representations to identify synthetic artifacts in real-time edge processing configurations.",
      tags: ["Patent", "Deepfake Detection", "Multimodal Systems", "Intellectual Property", "IPO"]
    },
    {
      id: "academics-rank",
      type: "Department Honors & Hackathon Accolade",
      title: "1st Rank (Department of CSE) & Hackathon Recognition",
      venue: "Dept. of Computer Science & Engineering, SVIT",
      status: "Academic Distinction",
      abstract: "Awarded 1st Rank for achieving the highest cumulative grade point average (9.35 CGPA) in the 3rd Year CSE Department. Previously earned 3rd Place at the SVIT College Hackathon (Smart Education Theme) in November 2024 for developing an adaptive learning analytics prototype.",
      tags: ["Academic Excellence", "Department 1st Rank", "9.35 CGPA", "Hackathon"]
    }
  ],

  skills: {
    categories: [
      {
        name: "Languages",
        skills: ["Java (OOP, Concurrency, Multithreading)", "Python (PyTorch, NumPy, SciPy)", "SQL (MySQL, SQLite)", "Kotlin (Jetpack Compose)", "JavaScript (ES6+, React)"]
      },
      {
        name: "AI & Machine Learning",
        skills: [
          "Spiking Neural Networks (SNNs)",
          "Adversarial Robustness & Attack Mitigation",
          "Transformers & Cross-Modal Attention",
          "Generative AI (Diffusion, GANs, GPT-2)",
          "Computer Vision (ResNet, OpenCV)",
          "Natural Language Processing (NLP)",
          "Multimodal Fusion"
        ]
      },
      {
        name: "Data & ML Pipelines",
        skills: [
          "Multimodal Dataset Curation & Preprocessing",
          "Synthetic Data Generation (IIoT Telemetry)",
          "Spatio-Temporal Feature Engineering",
          "End-to-End ML Pipeline Architecture"
        ]
      },
      {
        name: "Frameworks & Libraries",
        skills: [
          "PyTorch",
          "TensorFlow",
          "Hugging Face",
          "OpenCV",
          "NumPy & Pandas",
          "Node.js",
          "Jetpack Compose"
        ]
      },
      {
        name: "Databases & Tools",
        skills: ["MySQL", "SQLite", "Git & GitHub", "Vite & React", "Linux CLI"]
      },
      {
        name: "Core Computer Science",
        skills: [
          "Data Structures & Algorithms (DSA)",
          "Object-Oriented Programming (OOP)",
          "Database Management Systems (DBMS)",
          "Operating Systems",
          "Computer Networks"
        ]
      }
    ],
    certifications: [
      {
        title: "Cloud Computing and Distributed Systems",
        issuer: "NPTEL, IIT Kanpur",
        timeline: "Jan – Mar 2026",
        badge: "Elite + Silver | Top 5% (Score: 88%)",
        desc: "Distributed consensus algorithms, virtualization, MapReduce architectures, and cloud infrastructure scale."
      },
      {
        title: "GenAI for Code Generation for Python",
        issuer: "Edureka / Coursera",
        timeline: "Oct 2025",
        badge: "Certified Specialist",
        desc: "Prompt engineering, LLM fine-tuning, transformer code synthesis, and automated test-case generation."
      },
      {
        title: "Artificial Intelligence Fundamentals",
        issuer: "IBM",
        timeline: "Aug 2025",
        badge: "Professional Certificate",
        desc: "Foundations of machine learning algorithms, deep neural models, and AI ethics."
      }
    ]
  },

  experience: [
    {
      role: "Java Development Intern",
      company: "Cognifyz Technologies",
      period: "Apr – May 2026",
      location: "Bengaluru, India (Remote)",
      highlights: [
        "Architected multi-threaded Java applications adhering to OOP design patterns, clean architecture, and thread synchronization principles.",
        "Engineered secure cryptographic utilities for password management using salted hashing (PBKDF2/SHA-256) and AES encryption/decryption.",
        "Implemented real-time financial currency conversion engines consuming external REST APIs with custom thread-safe caching, cutting request latency by 60%.",
        "Applied concurrency controls, locks, and thread pooling to guarantee fault tolerance in data-intensive operational modules."
      ],
      skills: ["Java", "OOP", "Multithreading", "Cryptography (AES/SHA)", "REST APIs", "Synchronization"]
    },
    {
      role: "GenAI Intern",
      company: "Prodigy InfoTech",
      period: "Mar 2026",
      location: "Bengaluru, India (Remote)",
      highlights: [
        "Engineered generative AI pipelines across natural language generation, text-to-image synthesis, image-to-image translation, and neural style transfer.",
        "Fine-tuned lightweight GPT-2 language models using Hugging Face Transformers for domain-specific text synthesis.",
        "Implemented conditional Generative Adversarial Networks (cGANs) and latent Diffusion Models using PyTorch and TensorFlow.",
        "Optimized inference pipelines with mixed-precision FP16 and knowledge distillation to maximize throughput."
      ],
      skills: ["Generative AI", "PyTorch", "Stable Diffusion", "cGANs", "Hugging Face", "GPT-2", "TensorFlow"]
    }
  ]
};
