import {
  Database,
  BarChart3,
  Brain,
  Workflow
} from 'lucide-react'

export const personalInfo = {
  name: "Kaan KAYA",
  title: "Data Scientist",
  email: "kaankaya@live.com",
  phone: "+352 621 748 595",
  location: "Luxembourg",
  linkedin: "https://linkedin.com/in/yasarkaankaya",
  github: "https://github.com/YKaanKaya",
  roles: [
    { label: "Agentic Systems", icon: Workflow, color: "blue" },
    { label: "Applied & Causal ML", icon: Brain, color: "purple" },
    { label: "Decision Platforms", icon: Database, color: "green" },
  ],
  tagline: "From financial controls to self-healing agentic systems.",
  bio: [
    "I spent a decade moving upstream—from reconciling financial numbers, to engineering the data platforms behind them, to building explainable models and autonomous agents.",
    "Today in Amazon Operations, I architect offline, self-healing agentic workflows using Strands Agents on AWS AgentCore alongside predictive and causal machine learning.",
    "My path through e-commerce, banking, asset management, fintech, and large-scale operations shapes how I close the gap between a model, an agent loop, and a trusted decision."
  ],
  languages: [
    { name: "Turkish", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Polish", level: "Conversational" },
    { name: "Luxembourgish", level: "A2" },
    { name: "French", level: "Learning" },
  ],
  hobbies: ["Gardening", "Electric Guitars", "Piano"]
}

export const experience = [
  {
    title: 'Data Scientist',
    company: 'Amazon',
    period: 'Jan 2025 - Present',
    location: 'Luxembourg',
    description: 'Architecting offline, self-healing agentic analytics systems (Strands Agents on AWS AgentCore), explainable ML workflows, and decision-support platforms across Amazon Operations.',
    highlights: [
      'Designing autonomous, self-healing agentic workflows with Strands Agents on AWS AgentCore—combining multimodal integrations, automated failure recovery, and iterative self-improvement loops',
      'Building shared offline agentic infrastructure and evaluation harnesses adopted across parallel operational analytics workflows',
      'Pairing agentic diagnostics with explainable machine learning (LightGBM, SHAP), causal inference, and scalable Python/PySpark data foundations on AWS'
    ],
    tags: ['Strands Agents', 'AWS AgentCore', 'Self-Healing Agents', 'Multimodal AI', 'Explainable ML', 'Causal Inference']
  },
  {
    title: 'Senior Data Analyst (Head of Data)',
    company: 'Hubfinance',
    period: 'Aug 2024 - Jan 2025',
    location: 'Luxembourg',
    description: 'Led data strategy, Python ETL/ELT engineering, and applied NLP workflows for a fintech startup.',
    highlights: [
      'Designed and automated ETL/ELT pipelines to consolidate product and customer data into a central analytics store',
      'Implemented AI-driven workflows and rating systems using text analytics, sentiment analysis, and unsupervised ML',
      'Transformed unstructured feedback into actionable metrics for leadership'
    ],
    tags: ['NLP', 'Unsupervised ML', 'Python', 'ETL/ELT', 'Power BI']
  },
  {
    title: 'Technical Business Analyst (Data Analyst)',
    company: 'Schroders',
    period: 'May 2022 - Jul 2024',
    location: 'Luxembourg',
    description: 'Transformed financial and regulatory reporting processes and mapped cloud data architectures for a global asset manager.',
    highlights: [
      'Led the redesign of financial and regulatory reporting processes, migrating manual reports to automated Python ETL pipelines',
      'Defined governed data models and reporting requirements with portfolio management and finance teams',
      'Ensured consistency and auditability of investment and risk data'
    ],
    tags: ['Financial Reporting', 'Python ETL', 'Data Modeling', 'Regulatory Compliance']
  },
  {
    title: 'Data Consultancy & Contract Work',
    company: 'Lingaro, Carmignac',
    period: 'Aug 2021 - Apr 2022',
    location: 'Warsaw & Luxembourg',
    description: 'Delivered data management, automation, and reporting solutions for multiple clients.',
    highlights: [
      'Supported clients with data management and automation solutions',
      'Optimized decision-making processes through improved reporting',
      'Met regulatory requirements for financial institutions'
    ],
    tags: ['Consultancy', 'Data Management', 'Regulatory Reporting']
  },
  {
    title: 'Technical Business Analyst (Associate Director)',
    company: 'Standard Chartered Bank',
    period: 'Nov 2019 - Jul 2021',
    location: 'Warsaw',
    description: 'Led strategic redesign of market risk reporting systems and regulatory automation for a global bank.',
    highlights: [
      'Led initiatives to redesign market risk reporting systems, consolidating data from multiple trading and risk platforms',
      'Designed and implemented automation for liquidity and financial reporting with Python, SQL, and RPA',
      'Reduced manual effort and improved timeliness of regulatory submissions'
    ],
    tags: ['Market Risk', 'Automation', 'Regulatory Compliance', 'Data Consolidation']
  },
  {
    title: 'Senior Financial Analyst',
    company: 'J.P. Morgan',
    period: 'Oct 2018 - Oct 2019',
    location: 'Warsaw',
    description: 'Partnered with trading desks and risk teams on P&L reconciliation and data quality.',
    highlights: [
      'Reconciled P&L and positions with trading desks and risk teams',
      'Improved data quality and control over trading and market risk metrics',
      'Enhanced internal reporting accuracy'
    ],
    tags: ['P&L', 'Trading Analytics', 'Risk Metrics', 'Data Quality']
  },
  {
    title: 'Financial Analyst',
    company: 'NatWest Markets',
    period: 'Jul 2016 - Sep 2018',
    location: 'Warsaw',
    description: 'Contributed to standardization and automation of daily P&L reports.',
    highlights: [
      'Standardized and automated daily P&L reports',
      'Ensured data consistency across front office and finance teams',
      'Reduced manual reconciliation effort significantly'
    ],
    tags: ['P&L Reporting', 'Automation', 'Data Consistency']
  },
  {
    title: 'Data Scientist',
    company: 'FRU.PL',
    period: 'Mar 2015 - Jul 2016',
    location: 'Warsaw',
    description: 'Built early ETL pipelines and dashboards for a high-growth e-commerce business.',
    highlights: [
      'Built early ETL pipelines and dashboards for real-time analytics',
      'Integrated multiple data sources to support commercial decision-making',
      'Enabled data-driven growth strategies'
    ],
    tags: ['ETL', 'Dashboards', 'E-commerce Analytics', 'Big Data']
  }
]

export const projects = [
  {
    title: 'Evaluating and Improving Agentic Applications',
    description: 'A technical educational showcase of agent evaluation: inspect Python code, data contracts and saved lab recordings across tracing, benchmarks, evaluator validation, tool outcomes and regression comparisons.',
    link: 'https://github.com/YKaanKaya/deeplearning-ai-agentic-evaluation',
    demoLink: '/showcase/agentic-evaluation/',
    tags: ['Python', 'Phoenix Tracing', 'Agent Evaluation', 'LLM Judges', 'Regression Gates'],
    featured: true
  },
  {
    title: 'LectureNotes RAG System',
    description: 'GPU-accelerated Retrieval-Augmented Generation system for grounded Q&A over technical notes. Combines multi-format ingestion, semantic chunking, FAISS vector search, and private LLM inference via LM Studio.',
    link: '/showcase/LectureNotesRAG',
    demoLink: 'https://github.com/YKaanKaya/LectureNotes-RAG-System',
    tags: ['RAG', 'FAISS', 'Sentence Transformers', 'Local LLM', 'Python'],
    featured: true
  },
  {
    title: 'DeFtunes Data Pipeline',
    description: 'End-to-end medallion lakehouse pipeline implementing incremental ingestion, Apache Airflow orchestration, dbt dimensional SQL models, AWS Glue/PySpark transformations, data-quality checks, and Terraform infrastructure.',
    link: 'https://github.com/YKaanKaya/deftunes-data-pipeline',
    demoLink: '/showcase/deftunes',
    tags: ['AWS Glue & PySpark', 'Airflow', 'dbt', 'Terraform', 'Data Quality'],
    featured: true
  },
  {
    title: 'AI Code Arena Quest',
    description: 'Interactive practice platform designed to help people master Machine Learning and AI engineering through code-first exercises, real datasets, and immediate feedback.',
    link: '/showcase/AICodeArena',
    demoLink: 'https://practai-8qr1e.netlify.app/',
    tags: ['React & TypeScript', 'Machine Learning', 'AI Education', 'Full-Stack'],
    featured: true
  },
  {
    title: 'NVIDIA Multimodal AI Agents',
    description: 'Showcase for NVIDIA\'s "Building AI Agents with Multimodal Models" course, demonstrating multimodal fusion, OCR pipelines, dense vector search, and Neo4j GraphRAG orchestration.',
    link: '/showcase/NvidiaMultimodalAI/',
    tags: ['Multimodal Agents', 'Vision-Language', 'OCR', 'Neo4j GraphRAG']
  },
  {
    title: 'PyTorch for Deep Learning',
    description: 'Professional Certificate from DeepLearning.AI completed January 2026: 44 notebooks spanning custom training loops, CNNs, ResNet/Siamese/Stable Diffusion architectures, Optuna tuning, and ONNX deployment.',
    link: 'https://github.com/YKaanKaya/deeplearning-ai-pytorch',
    demoLink: '/showcase/PyTorchDeepLearning',
    tags: ['PyTorch', 'Optuna', 'Transfer Learning', 'ONNX', 'Deep Learning']
  },
  {
    title: 'Stock Performance & ESG Scores',
    description: 'Modular Python and Streamlit application for visualizing and analyzing equity performance indicators, financial statements, sentiment, and public ESG scores.',
    link: 'https://github.com/YKaanKaya/globalstockinfo',
    demoLink: 'https://gsinfo.streamlit.app/',
    tags: ['Streamlit', 'Python', 'Financial Analytics', 'ESG']
  },
  {
    title: 'Machine Learning Specialization',
    description: 'Comprehensive implementations from Stanford\'s Machine Learning Specialization, spanning supervised learning, neural networks, anomaly detection, recommenders, and reinforcement learning.',
    link: 'https://github.com/YKaanKaya/Machine-learning',
    demoLink: '/showcase/MachineLearning',
    tags: ['Python', 'TensorFlow', 'scikit-learn', 'Recommenders & RL']
  },
  {
    title: 'GraphFlow ETL Suite',
    description: 'TypeScript and Next.js workbench prototype exploring interactive schema mapping and repeatable ETL configuration for tabular-to-Neo4j graph workflows.',
    link: 'https://github.com/YKaanKaya/graphify',
    tags: ['TypeScript', 'Next.js', 'Neo4j', 'Prototype']
  }
]

export const skills = {
  agentic: [
    { name: 'Strands Agents', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg', proficiency: 94 },
    { name: 'AWS AgentCore', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg', proficiency: 94 },
    { name: 'Self-Healing Loops', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiency: 92 },
    { name: 'Multimodal Agents', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiency: 90 },
    { name: 'Phoenix & Judge Evals', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiency: 90 },
    { name: 'RAG / FAISS / GraphRAG', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiency: 88 }
  ],
  dataEngineering: [
    { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiency: 95 },
    { name: 'SQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', proficiency: 95 },
    { name: 'PySpark', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Apache_Spark_logo.svg', proficiency: 88 },
    { name: 'AWS (S3, Glue, Redshift)', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg', proficiency: 92 },
    { name: 'Airflow & dbt', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/de/AirflowLogo.png', proficiency: 85 },
    { name: 'Terraform', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg', proficiency: 82 }
  ],
  ai: [
    { name: 'LightGBM & SHAP', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', proficiency: 94 },
    { name: 'Causal ML (DML / DoWhy)', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiency: 90 },
    { name: 'PyTorch & ONNX', logo: 'https://pytorch.org/assets/images/pytorch-logo.png', proficiency: 85 },
    { name: 'scikit-learn & Optuna', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', proficiency: 90 },
    { name: 'NLP & Clustering', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiency: 88 },
    { name: 'Pandas / NumPy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', proficiency: 95 }
  ],
  bi: [
    { name: 'Power BI & DAX', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', proficiency: 95 },
    { name: 'Next.js & TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', proficiency: 84 },
    { name: 'Streamlit', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg', proficiency: 88 },
    { name: 'Tableau & QuickSight', logo: 'https://cdn.worldvectorlogo.com/logos/tableau-software.svg', proficiency: 88 },
    { name: 'Superset', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Superset-logo.svg', proficiency: 80 },
    { name: 'Excel & VBA', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg', proficiency: 95 }
  ]
}

export const skillCategories = [
  { id: 'agentic', label: 'Agentic AI & Evaluation', icon: Workflow, color: 'text-orange-600 dark:text-orange-400', description: 'Strands Agents, AWS AgentCore, self-healing loops, multimodal agents & evaluation' },
  { id: 'ai', label: 'Applied ML & Causal Science', icon: Brain, color: 'text-purple-600 dark:text-purple-400', description: 'LightGBM, SHAP explainability, causal inference, PyTorch & NLP' },
  { id: 'dataEngineering', label: 'Data Platforms & Engineering', icon: Database, color: 'text-blue-600 dark:text-blue-400', description: 'End-to-end ETL/ELT, PySpark, AWS data warehousing & orchestration' },
  { id: 'bi', label: 'Decision Interfaces', icon: BarChart3, color: 'text-green-600 dark:text-green-400', description: 'Analytical applications, dashboarding, reporting automation & storytelling' },
]

export const certificates = [
  { name: 'Evaluating and Improving Agentic Applications', issuer: 'DeepLearning.AI', link: 'https://learn.deeplearning.ai/certificates/03976233-64c4-4195-a504-d5676a73f825', year: '2026' },
  { name: 'PyTorch for Deep Learning Professional Certificate', issuer: 'DeepLearning.AI', link: 'https://learn.deeplearning.ai/certificates/2a9c2778-7424-4379-b34a-384272c9303c', year: '2026' },
  { name: 'Building AI Agents with Multimodal Models', issuer: 'NVIDIA DLI', link: 'https://learn.nvidia.com/certificates?id=kpMpsOlPTBKph9g3PLBXpw', year: '2025' },
  { name: 'Data Engineering and AWS', issuer: 'DeepLearning.AI', link: 'https://www.coursera.org/account/accomplishments/specialization/OUGD3WNPRZ1I', year: '2024' },
  { name: 'Machine Learning Specialization', issuer: 'Stanford University', link: 'https://www.coursera.org/account/accomplishments/specialization/U89AFBFR4NMM', year: '2023' },
  { name: 'Advanced Data Analytics Professional Certificate', issuer: 'Google', link: 'https://www.coursera.org/account/accomplishments/professional-cert/AALR5T4XSEY6', year: '2023' },
  { name: 'AZ-900: Microsoft Azure Fundamentals', issuer: 'Microsoft', link: 'https://learn.microsoft.com/api/achievements/share/en-us/YasarKAYA-5240/JY5EYETG?sharingId=7FE4C6AF70E73B72', year: '2023' },
  { name: 'Professional Scrum Master (PSM I)', issuer: 'Scrum.org', link: 'https://www.scrum.org/certificates/1021848', year: '2022' },
  { name: 'Certified Scrum Product Owner', issuer: 'Scrum Alliance', link: '#', year: '2022' },
]

export const education = [
  {
    degree: "MSc in Computer Science",
    period: "2024 - 2027",
    school: "Heriot-Watt University",
    description: "Studying computer science alongside my applied data-science work at Amazon, deepening the software, algorithmic, and AI-systems foundations behind reliable autonomous systems.",
    tags: ["AI Systems", "Machine Learning", "Software Engineering", "Algorithms"],
    current: true
  },
  {
    degree: "Master in Finance and Accounting",
    period: "2015 - 2017",
    school: "Kozminski University",
    description: "Where I learned to reconcile numbers, understand P&L, and treat analytical or agentic outputs as something that must stand up to scrutiny.",
    tags: ["Finance", "Accounting", "Financial Analysis", "Corporate Finance"],
    current: false
  }
]
