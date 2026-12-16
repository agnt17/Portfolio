export type RoleLens = 'all' | 'backend' | 'fullstack' | 'ai';

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  latencyOrSpec: string;
  summary: string;
  mechanics: string[];
  codeRef: string;
}

export interface EngineeringDecision {
  question: string;
  decision: string;
  rationale: string;
}

export interface ExperienceHighlight {
  metric: string;
  text: string;
  lenses: Exclude<RoleLens, 'all'>[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  typeTag: string;
  stack: string[];
  highlights: ExperienceHighlight[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Aditya Gupta',
  handle: 'agnt17',
  headline: 'Software Engineer building scalable backends, cloud pipelines & production RAG.',
  subheadline:
    '2 years of hands-on engineering experience shipping Python/Django/FastAPI, Node.js, React/TypeScript, PostgreSQL, and serverless AWS systems — from cutting cloud bills by 50% to engineering sub-500ms hybrid retrieval.',
  availability: {
    status: 'Immediate Joiner · Open to Full-Time Roles',
    targetRoles: [
      'Software Engineer',
      'Full-Stack Developer',
      'Backend Developer',
      'Frontend Developer',
    ],
    onsiteLocations: ['Bengaluru', 'Gurugram', 'New Delhi', 'Hyderabad'],
    remoteLabel: 'Remote (India / Global)',
  },
  contact: {
    email: 'adityagupta20042003@gmail.com',
    phone: '+91 6306842151',
    github: 'https://github.com/agnt17',
    linkedin: 'https://www.linkedin.com/in/itsadityagupta17/',
    leetcode: 'https://leetcode.com/u/aadityaa17/',
    resumePath: './Aditya_Gupta_Resume.pdf',
  },
};

export const PROOF_METRICS: MetricItem[] = [
  {
    value: '-50%',
    label: 'AWS Infrastructure Cost',
    context: 'Migrated batch workloads from EC2 to serverless AWS Lambda at Circana',
  },
  {
    value: '60s → 2–6s',
    label: 'Grid & Query Load Time',
    context: 'High-throughput PostgreSQL indexing + React/TypeScript AG Grid UI',
  },
  {
    value: '<500ms',
    label: 'Hybrid RAG Retrieval',
    context: 'Parallel BM25 + Pinecone search with Cohere cross-encoder reranking',
  },
  {
    value: '1904',
    label: 'LeetCode Knight',
    context: 'Top 4–5% globally · 1,500+ DSA & SQL problems solved',
  },
];

export const DOCMIND_PROJECT = {
  title: 'DocMind AI',
  subtitle: 'Production Hybrid RAG & Document Intelligence Platform',
  liveUrl: 'https://docmind-rag.in/',
  repoUrl: 'https://github.com/agnt17/RAG-Enterprise',
  summary:
    'An end-to-end multi-tenant SaaS platform enabling grounded natural-language Q&A over large PDFs for legal and CA workflows — combining hybrid sparse + dense retrieval, Cohere reranking, Devanagari OCR fallback, and Razorpay INR billing.',
  stack: [
    'Python',
    'FastAPI',
    'LangChain',
    'BM25',
    'Pinecone',
    'Cohere Embed + Rerank',
    'Groq (LLaMA-3.3-70B)',
    'PostgreSQL',
    'React 19',
    'TypeScript / Vite',
    'Supabase Storage',
    'Razorpay',
  ],
  quickStats: [
    { label: 'Retrieval Latency', value: '<500ms' },
    { label: 'Hybrid Weights', value: '0.4 BM25 / 0.6 Dense' },
    { label: 'Rerank Funnel', value: '20 candidates → Top 4' },
    { label: 'Test Coverage', value: '10 pytest suites + CI' },
  ],
  pipelineStages: [
    {
      id: 'ingest',
      step: '01',
      title: 'Ingestion & Hindi OCR Fallback',
      subtitle: 'PDF extraction, corruption scoring & dual-store indexing',
      latencyOrSpec: '1000-char chunks · 200 overlap',
      summary:
        'Parses PDFs with PyPDFLoader and scores Devanagari text quality before indexing. Corrupted extractions automatically fall back to Tesseract OCR and only replace native text when quality measurably improves.',
      mechanics: [
        'Custom corruption detector checks split matras, broken Devanagari glyphs, and replacement chars against a 0.035 threshold.',
        'Tesseract OCR (pytesseract + pypdfium2, hin+eng) renders pages at 2x scale when native PDF text extraction fails.',
        'Splits with RecursiveCharacterTextSplitter (1000 chars, 200 overlap) into 1024-dim Cohere vectors in per-document Pinecone UUID namespaces.',
        'Persists raw chunks in PostgreSQL (document_chunks) so keyword retrieval stays decoupled from vector storage.',
      ],
      codeRef: 'backend/ingest.py → _should_use_hindi_ocr_fallback()',
    },
    {
      id: 'retrieve',
      step: '02',
      title: 'Hybrid Retrieval & Reranking',
      subtitle: 'Sparse BM25 + Dense Pinecone + Cohere Rerank',
      latencyOrSpec: 'k=10 each → top-4 reranked',
      summary:
        'Runs exact-keyword BM25 and semantic Pinecone retrieval in parallel, merges candidates via LangChain EnsembleRetriever, and passes up to 20 chunks through Cohere Rerank for high-precision grounding.',
      mechanics: [
        'BM25 (weight 0.4) catches exact clause numbers, statutes, entity names, and codes that embeddings often blur.',
        'Pinecone dense retrieval (weight 0.6) captures semantic intent across synonyms and paraphrased questions.',
        'Gracefully degrades to dense-only search for legacy documents lacking PostgreSQL chunk rows.',
        'Cohere rerank-english-v3.0 re-scores merged candidates down to top-4 chunks with non-blocking fallback.',
      ],
      codeRef: 'backend/rag.py → query_with_sources()',
    },
    {
      id: 'ground',
      step: '03',
      title: 'Grounded Generation & Memory',
      subtitle: 'Language routing, citation normalization & RAGAS eval',
      latencyOrSpec: 'LLaMA-3.3-70B via Groq',
      summary:
        'Constrains LLaMA-3.3-70B to retrieved context with explicit out-of-context sentinel suppression, unified page citations, and multi-turn conversation history persisted in PostgreSQL.',
      mechanics: [
        'Routes English, Devanagari Hindi, and Roman-script Hinglish queries to respond in the appropriate script.',
        'Unifies 0-indexed Pinecone pages and 1-indexed BM25 rows into accurate 1-indexed source excerpts.',
        'Suppresses all citations when retrieval yields empty context or the LLM triggers the out-of-context sentinel.',
        'Persists per-document conversation history via PostgresChatMessageHistory and evaluates quality with RAGAS.',
      ],
      codeRef: 'backend/rag.py → PostgresChatMessageHistory',
    },
    {
      id: 'saas',
      step: '04',
      title: 'Production SaaS Infrastructure',
      subtitle: 'Auth, storage, rate limits, Razorpay billing & tests',
      latencyOrSpec: '~25 FastAPI endpoints',
      summary:
        'Built beyond a notebook demo into a full multi-tenant SaaS with auth, signed cloud storage, INR subscription billing, and automated pytest verification in GitHub Actions.',
      mechanics: [
        'JWT, Google OAuth, and Email OTP/magic-link verification paired with SlowAPI per-endpoint rate limits.',
        'Supabase Storage with 1-hour time-limited signed URLs and cascade cleanup across Pinecone + PostgreSQL on delete.',
        'Razorpay checkout supporting INR tiers, 18% GST calculation, coupons, and prorated mid-cycle plan upgrades.',
        '10 pytest modules covering auth, upload quotas, file size limits, Hindi OCR fallback, and out-of-context RAG.',
      ],
      codeRef: 'backend/main.py · backend/tests/',
    },
  ] as PipelineStage[],
  decisions: [
    {
      question: 'Why Hybrid (BM25 0.4 + Pinecone 0.6) instead of pure vector search?',
      decision: 'Dual retrieval via EnsembleRetriever',
      rationale:
        'Legal and financial PDFs rely on exact section numbers, dates, and entity names alongside semantic intent. BM25 anchors exact terms while dense embeddings preserve meaning.',
    },
    {
      question: 'Why Cohere API embeddings + rerank over local HuggingFace models?',
      decision: 'Stateless API inference (zero local model RAM)',
      rationale:
        'Local cross-encoders demand 500MB+ RAM per worker and cause OOMs on lean cloud instances. API-based Cohere keeps backend containers lightweight and predictable under load.',
    },
    {
      question: 'Why per-document Pinecone UUID namespaces?',
      decision: 'Hard tenant/document isolation at the index layer',
      rationale:
        'Each document lives in its own namespace, preventing cross-document leakage during similarity search and enabling O(1) vector cleanup when a user deletes a file.',
    },
  ] as EngineeringDecision[],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Circana',
    role: 'Software Engineer',
    period: 'Aug. 2025 – Dec. 2026',
    location: 'Remote / Bengaluru, India',
    typeTag: 'Full-Time · Enterprise SaaS & Data',
    stack: [
      'Python',
      'Django',
      'React.js',
      'TypeScript',
      'AG Grid',
      'PostgreSQL',
      'AWS Lambda',
      'AWS S3 / EC2',
      'Docker',
      'GitLab CI/CD',
    ],
    highlights: [
      {
        metric: '-50% AWS Cost',
        text: 'Migrated legacy batch-processing workloads from AWS EC2 to serverless AWS Lambda, cutting infrastructure costs by 50% and enabling horizontal scaling across concurrent pipelines.',
        lenses: ['backend'],
      },
      {
        metric: '60s → 2–6s UI',
        text: 'Engineered high-throughput PostgreSQL storage for multi-million-row datasets and modernized the React/TypeScript UI with AG Grid, slashing load times from 60s to 2–6s and shipping Excel import/export workflows.',
        lenses: ['fullstack', 'backend'],
      },
      {
        metric: '10,000+ Files',
        text: 'Engineered automated cloud data pipelines (Google Drive to AWS S3) for the Nielsen-to-Circana IP migration, reliably transferring 10,000+ files to power downstream ML and analytics workloads.',
        lenses: ['backend', 'ai'],
      },
      {
        metric: '1,000+ Users',
        text: 'Architected REST APIs, relational schemas, and a post-model setup workflow for the Turbo forecasting platform, enabling direct post-model execution and resolving recurring Long-Term Effects (LTFX) model pipeline failures with Data Engineering.',
        lenses: ['backend', 'fullstack', 'ai'],
      },
    ],
  },
  {
    company: 'Rendezvous',
    role: 'Backend Developer',
    period: 'Jan. 2025 – Jul. 2025',
    location: 'Remote / Mumbai, India',
    typeTag: 'Startup Engineering · 6 Months',
    stack: [
      'Node.js',
      'Express.js',
      'React.js',
      'TypeScript',
      'MongoDB',
      'Docker',
      'GitHub Actions',
      'AWS',
    ],
    highlights: [
      {
        metric: '60m → 5–6m Deploys',
        text: 'Designed and automated Docker-based CI/CD pipelines using GitHub Actions on Linux runners, cutting deployment time from 60 minutes to 5–6 minutes and enabling zero-downtime AWS releases.',
        lenses: ['backend'],
      },
      {
        metric: '100+ Concurrent Users',
        text: 'Built RESTful microservices with role-based access control (RBAC) backed by MongoDB, supporting 100+ concurrent users for profile creation and management.',
        lenses: ['backend', 'fullstack'],
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++'],
  },
  {
    category: 'Backend & APIs',
    items: ['FastAPI', 'Django', 'Node.js', 'Express.js', 'REST APIs', 'OAuth2 / JWT', 'RBAC'],
  },
  {
    category: 'AI & RAG Systems',
    items: [
      'Hybrid RAG (BM25 + Dense)',
      'LangChain',
      'Cohere Embeddings & Rerank',
      'Pinecone',
      'Groq / LLaMA / OpenAI',
      'RAGAS Evaluation',
      'Tesseract OCR Fallback',
    ],
  },
  {
    category: 'Databases & Caching',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'SQLAlchemy'],
  },
  {
    category: 'Cloud, DevOps & Testing',
    items: ['AWS (Lambda, S3, EC2, IAM)', 'Docker', 'GitHub Actions', 'GitLab CI/CD', 'Linux', 'pytest'],
  },
  {
    category: 'Frontend & Tools',
    items: ['React.js', 'AG Grid', 'Vite', 'Git', 'Postman'],
  },
];
