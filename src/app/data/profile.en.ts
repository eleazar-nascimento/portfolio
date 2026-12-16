import type { PortfolioData } from './profile'

export const portfolioDataEn: PortfolioData = {
  profile: {
    name: 'Eleazar Nascimento',
    fullName: 'Eleazar da Silva Nascimento',
    role: 'Front-end Software Developer',
    seniority: 'React · Next.js · TypeScript · Clean Architecture',
    location: 'Cariacica, ES · Brazil',
    availability: 'Open to new opportunities',
    photo: '/images/image.png',
    resume: '/cv-eleazar-da-silva-nascimento-2.pdf',
    headline:
      'I build scalable, high-performance interfaces in the React ecosystem.',
    summary:
      'Front-end Developer with over 6 years of experience in React, TypeScript, Next.js, and JavaScript, specialized in building scalable, high-performance interfaces. I apply Clean Architecture to deliver sustainable, maintainable solutions that connect technical quality directly to business needs and outcomes.',
  },

  about: {
    title: 'About me',
    subtitle: 'My journey from IT support to front-end engineering',
    paragraphs: [
      'My story with technology started from the ground up: I joined a manufacturing company as a young apprentice and later became an IT assistant, solving infrastructure and support problems. That was where I realized I wanted to build software, not just keep it running.',
      'Since 2020 I have worked as a front-end developer across government (SEFAZ-ES), a venture builder, HR products, and most recently financial management systems. Along the way, I specialized in the React ecosystem and in applying Clean Architecture, S.O.L.I.D, and Design Patterns to the front-end.',
      'What drives me is code that remains easy to change a year later. Much of my work has focused on exactly that: refactoring existing structures, migrating legacy systems to modern codebases, and building design systems that prevent rework across screens.',
      'Today I continue studying software architecture and applied artificial intelligence — I recently started a postgraduate program in Applied AI Engineering to bring those capabilities directly into the products I build.',
    ],
    stats: [
      { value: '6', label: 'years in front-end development' },
      { value: '2020', label: 'building with React since' },
      { value: '6', label: 'companies and products on my resume' },
    ],
    values: [
      'Clean Architecture, S.O.L.I.D, and Design Patterns applied to the front-end',
      "Continuous refactoring guided by Martin Fowler's principles",
      'Reusable components and design systems instead of screen-by-screen duplication',
      'Unit testing with Jest to evolve code with confidence',
      'Technical decisions connected to real business outcomes',
    ],
  },

  experiences: [
    {
      role: 'Frontend Engineer',
      company: 'Hub Crédito',
      companyDescription:
        'Financial sector company building financial management systems, credit engines, and commercial solutions.',
      start: 'Oct 2025',
      end: 'Jul 2026',
      duration: '10 months',
      location: 'Vila Velha, ES · Brazil',
      highlights: [
        'Develop and modernize financial management systems with React, Next.js, and TypeScript, leading the migration of legacy applications to modern solutions.',
        'Structure applications using Clean Architecture, SOLID principles, and Design Patterns, improving separation of concerns and long-term maintainability.',
        'Build dashboards for the credit engine, organizing operational data to streamline monitoring of financial workflows.',
        'Refactor the sales dashboard, reorganizing the codebase to make delivering new features faster and safer.',
        'Implement unit tests to increase confidence in changes and reduce regression risks.',
      ],
      stack: [
        'React',
        'Next.js',
        'TypeScript',
        'Clean Architecture',
        'SOLID',
        'Unit testing',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'UseRH',
      companyDescription:
        'Digital products for Human Resources: admin dashboard, professional social network, and payroll auditing solutions.',
      start: 'Jan 2023',
      end: 'Sep 2025',
      duration: '2 yrs 9 mos',
      location: 'Brazil',
      highlights: [
        'Built features for an HR admin dashboard using React, TypeScript, React Hooks, Next.js, and CSS, supporting the digitization of people management workflows.',
        'Contributed to building a social network tailored to the HR sector, crafting new user experiences across the platform.',
        'Developed features for payroll auditing systems, supporting compensation review and data verification.',
        "Refactored multiple internal projects applying Martin Fowler's refactoring principles to keep the codebase readable, clean, and sustainable.",
      ],
      stack: [
        'React',
        'Next.js',
        'TypeScript',
        'React Hooks',
        'CSS',
        'Refactoring',
      ],
    },
    {
      role: 'Fullstack Developer',
      company: 'Mesh Automação e Sistemas',
      companyDescription:
        'Automation and systems company. Built an end-to-end fullstack solution to manage Arduino-connected irrigation resources.',
      start: 'Feb 2023',
      end: 'May 2023',
      duration: '4 months',
      location: 'Espírito Santo, Brazil',
      highlights: [
        'Developed an end-to-end intranet dashboard for managing irrigation resources connected to Arduino devices, centralizing operational telemetry in a single interface.',
        'Implemented the front-end with React, Vite, TypeScript, and Bootstrap.',
        'Built the back-end with Node.js, TypeScript, PostgreSQL, and Prisma.js, structuring persistence and data access.',
        'Integrated UI, services, and database into a cohesive fullstack solution.',
      ],
      stack: [
        'React',
        'Vite',
        'TypeScript',
        'Node.js',
        'Prisma',
        'PostgreSQL',
        'Bootstrap',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Growth Venture',
      companyDescription:
        'Digital products for sales, fractional real estate, lead generation, e-commerce, and subscription models.',
      start: 'Jul 2022',
      end: 'Oct 2022',
      duration: '4 months',
      location: 'Brazil',
      highlights: [
        'Implemented a sales funnel dashboard, expanding visibility across commercial pipeline stages.',
        'Refactored a fractional ownership platform using Clean Architecture, Domain-Driven Design, and clear separation of concerns.',
        'Built high-converting landing pages focused on lead capture and acquisition.',
        'Developed a cosmetics e-commerce store as well as dental plan and international SIM subscription products.',
      ],
      stack: [
        'React',
        'Next.js',
        'TypeScript',
        'Clean Architecture',
        'DDD',
        'Landing pages',
      ],
    },
    {
      role: 'Front-end Web Developer',
      company: '2Share Multipropriedades',
      companyDescription:
        'Digital solutions for fractional real estate management and sales funnel tracking.',
      start: 'Oct 2020',
      end: 'Aug 2022',
      duration: '1 yr 11 mos',
      location: 'Brazil',
      highlights: [
        'Built features for fractional real estate management and sales funnel systems using React, Next.js, and TypeScript.',
        'Refactored and rewrote the fractional ownership dashboard, improving componentization and code maintainability.',
        'Structured the front-end application with Clean Architecture, DDD, React Hooks, Redux, and Styled Components.',
        'Implemented automated unit tests with Jest, increasing deployment confidence.',
      ],
      stack: [
        'React',
        'Next.js',
        'TypeScript',
        'Redux',
        'Styled Components',
        'Jest',
        'Clean Architecture',
      ],
    },
    {
      role: 'Developer',
      company: 'State Department of Finance of Espírito Santo (SEFAZ-ES)',
      companyDescription:
        'State government agency. Worked on front-end development for the ITCMD tax system, modernizing workflows for tax administration.',
      start: 'Jun 2020',
      end: 'Oct 2020',
      duration: '5 months',
      location: 'Brazil',
      highlights: [
        'Developed front-end features for the ITCMD tax system using PHP, Laravel, HTML5, CSS3, Bootstrap, and jQuery.',
        'Refactored the application to improve performance and modernize the visual user experience.',
      ],
      stack: ['PHP', 'Laravel', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery'],
    },
    {
      role: 'IT Assistant (previously: intern and apprentice)',
      company: 'A Madeira Indústria e Comércio',
      companyDescription:
        'Where I began my professional career, progressing from the young apprentice program into IT operations.',
      start: 'Feb 2014',
      end: 'Jun 2020',
      duration: '6 years',
      location: 'Serra, ES · Brazil',
      highlights: [
        'IT support, maintenance, and infrastructure operations in a manufacturing environment.',
        'Built a strong problem-solving foundation that I still carry into software engineering today.',
      ],
      stack: ['Technical support', 'Infrastructure', 'Windows'],
      excludeFromResume: true,
    },
  ],

  education: [
    {
      course: 'Postgraduate Degree in Applied AI Engineering',
      institution: 'UNIPDS',
      period: 'Mar 2026 - Mar 2027',
      ongoing: true,
    },
    {
      course: 'A.S. in Systems Analysis and Development',
      institution: 'FAESA',
      period: 'Jun 2018 - Jul 2021',
    },
    {
      course: 'Laravel Developer',
      institution: 'UpInside Treinamentos',
      period: '2020',
    },
  ],

  certifications: [
    'Scrum Foundation Professional Certificate',
    'React + Redux Course',
    'Certificate of SQL Fundamentals Course',
    'HTML Fundamental Course',
    'NLW Unite - React.js',
  ],

  languages: [
    { name: 'Portuguese', level: 'Native' },
    { name: 'English', level: 'Basic (technical reading)' },
  ],

  skillGroups: [
    {
      title: 'Front-end',
      description: 'The core of my work since 2020',
      icon: 'Code2',
      skills: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript (ES6+)',
        'React Hooks',
        'Redux',
        'React Hook Form',
      ],
    },
    {
      title: 'UI & Design Systems',
      description: 'Components that scale across products',
      icon: 'Palette',
      skills: [
        'Design System',
        'Styled Components',
        'Stitches',
        'Radix UI',
        'Tailwind CSS',
        'Bootstrap',
        'Semantic HTML5',
        'CSS3',
      ],
    },
    {
      title: 'Architecture & Best Practices',
      description: 'Code that stays easy to change',
      icon: 'Boxes',
      skills: [
        'Clean Architecture',
        'S.O.L.I.D',
        'Design Patterns',
        'Domain Driven Design',
        'Monorepo (NX)',
        'Refactoring (Martin Fowler)',
      ],
    },
    {
      title: 'Back-end & Data',
      description: 'Full stack when the project calls for it',
      icon: 'Server',
      skills: [
        'Node.js',
        'REST APIs',
        'Prisma',
        'PostgreSQL',
        'SQL',
        'PHP / Laravel',
      ],
    },
    {
      title: 'Quality',
      description: 'Confidence to ship without fear',
      icon: 'TestTube2',
      skills: ['Jest', 'Unit testing', 'Code review', 'ESLint', 'Prettier'],
    },
    {
      title: 'Processes & Tooling',
      description: 'From commit to deploy, working as a team',
      icon: 'Wrench',
      skills: ['Git / GitHub', 'Vite', 'Scrum', 'Agile methodologies', 'Figma'],
    },
  ],

  services: [
    {
      title: 'React & Next.js Interfaces',
      description:
        'Complete screens and user flows built from design specs, focused on performance and usability.',
      icon: 'LayoutDashboard',
      deliverables: [
        'React or Next.js application (SSR/SSG)',
        'Responsive layout faithful to Figma',
        'Configured deployment live in production',
      ],
    },
    {
      title: 'Dashboards & Management Systems',
      description:
        'Admin dashboards featuring data tables, filters, role permissions, and complex forms.',
      icon: 'Gauge',
      deliverables: [
        'Authentication and role-based access control',
        'Tables with filtering, sorting, and export',
        'Validated forms powered by React Hook Form',
      ],
    },
    {
      title: 'Design Systems & Components',
      description:
        'Reusable component libraries so your team stops rebuilding the same screen twice.',
      icon: 'Boxes',
      deliverables: [
        'Accessible primitives with Radix UI or NextUI',
        'Theme tokens and usage documentation',
        'Monorepo setup ready to share across apps',
      ],
    },
    {
      title: 'Refactoring & Legacy Migration',
      description:
        'Stepping into existing codebases to reorganize architecture and unblock new deliveries.',
      icon: 'GitBranch',
      deliverables: [
        'Technical diagnosis of the current codebase',
        'Incremental migration to React/Next.js without downtime',
        'Reorganized architecture with Clean Architecture',
      ],
    },
    {
      title: 'API Integration',
      description:
        'Connecting front-ends with REST back-ends, third-party services, and Node.js when needed.',
      icon: 'Plug',
      deliverables: [
        'Isolated data layer strictly typed with TypeScript',
        'Error handling, loading states, and caching',
        'Node.js endpoints when a back-end does not exist yet',
      ],
    },
    {
      title: 'Testing & Code Quality',
      description:
        'Test coverage and coding standards so the team can ship reliably.',
      icon: 'TestTube2',
      deliverables: [
        'Jest unit tests covering critical business rules',
        'ESLint and Prettier standardizing the team workflow',
        'Code reviews and architectural decision records',
      ],
    },
  ],

  projects: [
    {
      slug: 'medan-spa',
      name: 'Medan Digital Services Portal · GovTech SPA',
      tagline:
        'GovTech citizen portal featuring View Transitions API, CSS Scroll-Driven Animations, trilingual i18n, and universal accessibility',
      description:
        'Citizen-centric digital public services Single Page Application (SPA) built with React 19, TypeScript 6, Vite 8, and Tailwind CSS v4. Features persona-driven service discovery (Students, Families, Seniors, and Business Owners), spatial card-to-modal morphing via the native View Transitions API (document.startViewTransition), compositor-thread CSS Scroll-Driven Animations (with IntersectionObserver fallback), real-time municipal budget transparency dashboards, live font scaling (A-/A/A+), and instant trilingual switching (PT-BR, EN, and ID).',
      image: '/images/medan-spa.png',
      tech: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'View Transitions API',
        'i18n',
        'Accessibility',
      ],
      repo: 'https://github.com/eleazar-nascimento/medan-spa',
      demo: 'https://medan-spa.vercel.app',
      featured: true,
      year: '2026',
      caseStudy: {
        eyebrow: 'CASE STUDY · GOVTECH & MODERN WEB APIS',
        title: 'Digital Public Services Portal · City of Medan (GovTech SPA)',
        subtitle:
          'Spatial continuity via View Transitions API, 60/120fps CSS Scroll-Driven Animations, persona-driven UX, and trilingual i18n',
        intro:
          'Single Page Application (SPA) unifying municipal citizen services (GovTech) built with React 19, TypeScript 6, Vite 8, and Tailwind CSS v4, localized in Portuguese (pt-BR) alongside live parity for English (en) and Indonesian (id). Rather than pulling in heavy JS animation runtimes, the portal leans on modern native Web APIs — the View Transitions API and CSS Scroll-Driven Animations with progressive enhancement — delivering seamless spatial transitions, accessible keyboard focus management, and interactive open-government dashboards.',
        facts: [
          {
            label: 'My role',
            value:
              'Front-end architecture, accessible Design System, native Web Animation APIs, and trilingual i18n',
          },
          {
            label: 'Deliverables',
            value:
              'Full GovTech hub, predictive search, persona journeys, budget transparency dashboard, public agenda, and a11y toolbar',
          },
          {
            label: 'Stack',
            value:
              'React 19, TypeScript 6, Vite 8, Tailwind CSS v4, View Transitions API, CSS Scroll-Driven Animations, Lucide Icons',
          },
          { label: 'Timeline', value: '2026 · GovTech case study' },
        ],
        problem: {
          title: 'The problem',
          description:
            'Municipal portals and citizen platforms frequently fail the people who rely on them most: department-siloed navigation, bureaucratic jargon, poor legibility for older adults, and abrupt screen jumps that disorient users across varying levels of digital literacy.',
          points: [
            'Radically different citizen journeys share the same entry point: a student applying for a scholarship, a family requesting civil records, a senior booking healthcare, and a business owner renewing permits.',
            'Abrupt DOM swaps when opening service modals, switching official notice tabs, or toggling theme/language break spatial context.',
            'Main-thread JavaScript scroll listeners introduce frame drops (jank) on mid-range mobile devices and often neglect reduced-motion preferences.',
          ],
        },
        decisions: [
          {
            choice:
              'Native View Transitions API (document.startViewTransition + flushSync) instead of Framer Motion',
            why: 'To preserve spatial continuity morphing a clicked service card (.service-card-item.selected) directly into the request modal (#detail-modal-hero) — and smoothing tab, theme, and language switches — without shipping a heavy JS layout-projection library.',
            pros: [
              'Hardware-accelerated geometry and opacity interpolation in the browser top layer with 0 KB of external dependencies',
              'Clean, instant fallback on browsers that do not yet expose startViewTransition',
            ],
            cons: [
              'Requires coordinating React flushSync with deterministic view-transition-name cleanup and manual accessible focus routing',
            ],
          },
          {
            choice:
              'CSS Scroll-Driven Animations with Progressive Enhancement via CSS.supports',
            why: 'Binding section entry/exit reveals (animation-timeline: view()) and the shrinking header (animation-timeline: scroll(block root)) directly to the CSS compositor thread eliminates per-frame main-thread JS work.',
            pros: [
              'Locked 60/120fps scrolling while natively honoring @media (prefers-reduced-motion: no-preference)',
              'Automatic 21-threshold IntersectionObserver fallback whenever CSS.supports detects missing timeline support',
            ],
            cons: [
              'Requires maintaining and testing both CSS compositor timelines and the JS observer fallback path',
            ],
          },
          {
            choice:
              'Strictly typed trilingual i18n (PT-BR, EN, ID) + Universal Accessibility controls',
            why: 'Fetching async JSON translation bundles mid-session risks flashes or layout shifts. I modeled a single compile-time TypeScript contract (interface Translations) via React Context paired with document-level font scaling (14px / 16px / 18px) and high-contrast theming.',
            pros: [
              '0ms switching across Portuguese, English, and Indonesian with full compile-time key parity',
              'Practical digital inclusion via A-/A/A+ typography controls, Light/Dark contrast modes, and quick-action FAB shortcuts',
            ],
            cons: [
              'All three dictionaries ship in the initial bundle — a deliberate trade-off well suited to a focused municipal portal',
            ],
          },
        ],
        challenges: [
          {
            title:
              'Accessible shared-element morphing between dynamic cards and the service modal',
            challenge:
              'Under the View Transitions API, two live DOM elements cannot share the same view-transition-name at once, and visual morphing does not move keyboard focus into the newly opened dialog.',
            solution:
              'Tagged strictly the active card with .selected prior to invoking startViewTransition + flushSync, awaited transition.finished to route keyboard focus programmatically onto #detail-heading inside the modal, and cleaned up temporary classes upon close.',
          },
          {
            title:
              'Persona-driven discovery and predictive search without page reloads',
            challenge:
              'Citizens rarely know which municipal department owns a given service; forcing them through org-chart menus drives up drop-off rates.',
            solution:
              'Combined three complementary entry paths wired to the same service request modal: instant predictive autocomplete in the Navbar, priority quick-access cards showing estimated completion times (5 min / 10 min / live), and demographic tracks for Students, Families, Seniors, and Business Owners.',
          },
          {
            title:
              'Interactive Open-Government Transparency dashboard and municipal agenda',
            challenge:
              'Public budget execution figures, ombudsman metrics (e-Ouvidoria), and public hearing schedules are typically buried inside static PDFs that are painful to read on mobile.',
            solution:
              'Built responsive analytical cards with viewport-triggered CountUp animations, real-time budget execution progress bars (9.2 transparency index), and an interactive monthly calendar that filters and highlights city events when a date is clicked.',
          },
        ],
        metrics: {
          title: 'Engineering & UX indicators',
          note: 'Technical highlights across performance, accessibility, and modern Web APIs.',
          items: [
            {
              label: 'Animation & i18n libs',
              value: '0 KB',
              detail:
                'Built purely on View Transitions API, CSS Scroll-Driven Animations, and React Context',
            },
            {
              label: 'Multilingual parity',
              value: '3 locales',
              detail:
                'Portuguese (PT-BR), English (EN), and Indonesian (ID) with strict TypeScript contracts',
            },
            {
              label: 'Citizen journeys',
              value: '4 personas',
              detail:
                'Dedicated tracks for Students, Families, Seniors, and Businesses + A-/A/A+ font scaling',
            },
            {
              label: 'Scroll smoothness',
              value: '60/120 fps',
              detail:
                'Compositor-thread CSS timelines backed by an IntersectionObserver fallback',
            },
          ],
        },
      },
    },
    {
      slug: 'rag-engine',
      name: 'RAG Engine · Adaptive Rust Engine & MCP Server',
      tagline:
        'Multi-tenant RAG engine in Rust uniting hybrid search (ChromaDB + Tantivy BM25), Small-to-Big hierarchy, CRAG, and a native MCP server',
      description:
        'Multi-tenant Retrieval-Augmented Generation engine written in Rust (Axum + Tokio) combining 4 advanced RAG architectures inside a single compiled binary: Hybrid RAG (ChromaDB dense vectors + embedded Tantivy BM25 fused via Reciprocal Rank Fusion), 3-level Hierarchical RAG (Document → Section → Chunk with Small-to-Big expansion), concurrent Multi-Query fan-out, and self-healing Corrective RAG (CRAG) with relevance grading, query rewriting, and optional Tavily web fallback. Ships with a full-trace HTTP API, a native stdio MCP server (JSON-RPC 2.0), and a comparative Evals CLI.',
      image: '/images/rag-engine.png',
      tech: [
        'Rust',
        'Tokio',
        'Axum',
        'ChromaDB',
        'Tantivy',
        'Gemini AI',
        'MCP',
        'Docker',
      ],
      repo: 'https://github.com/eleazar-nascimento/rag-engine',
      featured: true,
      year: '2026',
      caseStudy: {
        eyebrow: 'CASE STUDY · AI ENGINEERING & RUST',
        title: 'RAG Engine · Adaptive Rust Pipeline with ChromaDB, Tantivy & MCP',
        subtitle:
          'Hybrid RRF search, 3-level Small-to-Big hierarchy, concurrent Multi-Query, Corrective RAG, and a native MCP server in a single binary',
        intro:
          'Multi-project RAG engine built in Rust (2021 Edition) with Axum 0.8, Tokio, Tantivy 0.22, ChromaDB, pulldown-cmark, and Gemini to overcome the failure modes of naive vector-only pipelines. Rather than relying on heavy Python orchestration frameworks, the system compiles into a single high-performance binary operating across three surfaces: an HTTP API with per-stage telemetry (/v1/query), a native stdio MCP server plugging project knowledge directly into AI coding agents (Antigravity, Cursor, Claude Desktop), and an Evals CLI benchmarking 5 retrieval modes side by side.',
        facts: [
          {
            label: 'My role',
            value:
              'Applied AI architecture, Rust systems implementation, MCP server, and Evals suite',
          },
          {
            label: 'Deliverables',
            value:
              '5-mode adaptive RAG pipeline, Axum HTTP API, native MCP server (JSON-RPC 2.0), Evals CLI, and Docker Compose',
          },
          {
            label: 'Stack',
            value:
              'Rust, Tokio, Axum 0.8, Tantivy (BM25), ChromaDB, pulldown-cmark, Gemini API, Tavily, Docker',
          },
          {
            label: 'Timeline',
            value: '2026 · applied AI engineering',
          },
        ],
        problem: {
          title: 'The problem',
          description:
            'Conventional Naive RAG setups (splitting files into flat fixed-size chunks and querying purely by cosine similarity) break down quickly against real technical documentation and multi-repository workspaces.',
          points: [
            'Dense vector embeddings capture broad semantics well, yet frequently miss exact lexical tokens such as endpoint paths, config flags, rule codes, or domain identifiers where BM25 excels.',
            'Small chunks sharpen retrieval matching but feed truncated context to the LLM; large chunks preserve context but dilute vector representations and hurt ranking accuracy.',
            'Without active grading of retrieved context, the generator tries to answer even when retrieved passages are ambiguous or off-topic, producing confident hallucinations.',
          ],
        },
        decisions: [
          {
            choice:
              'Single Rust binary (Axum + Tokio + embedded Tantivy) instead of a Python RAG framework',
            why: 'Combining on-disk BM25 lexical indexing, parallel async fan-out, and a local stdio MCP server demands predictable low latency, strict type safety, and instant cold starts. Embedding Tantivy directly inside the Rust process while Tokio coordinates concurrent ChromaDB and Gemini I/O eliminates runtime and GC overhead.',
            pros: [
              'One compiled binary powers the REST API (serve), MCP server (mcp), and comparative benchmark runner (eval)',
              'True concurrent Multi-Query execution via tokio::task::JoinSet with minimal memory footprint',
            ],
            cons: [
              'Requires implementing HTTP/JSON-RPC adapters and rank-fusion algorithms directly without off-the-shelf LangChain shortcuts',
            ],
          },
          {
            choice:
              '3-level Markdown AST (Document → Section → Chunk) + Hybrid RRF & Small-to-Big expansion',
            why: 'Instead of slicing raw strings blindly, pulldown-cmark parses the Markdown AST while preserving the full heading_path (H1 > H2 > H3). Queries fuse dense vectors (ChromaDB) and lexical BM25 (Tantivy) via Reciprocal Rank Fusion over fine chunks, apply top-down document filtering, and expand winning chunks back to their parent section (Small-to-Big).',
            pros: [
              'High-precision retrieval matching (fine chunks) paired with rich, coherent synthesis context (parent sections)',
              'Built-in multi-tenant isolation and deterministic SHA-256 deduplication (content_hash)',
            ],
            cons: [
              'Indexes more structural units per file (document, section, and chunk levels) in exchange for superior context quality',
            ],
          },
          {
            choice:
              'Two-pass Adaptive Corrective RAG (CRAG) instead of running Multi-Query on every request',
            why: 'Firing parallel LLM query rewrites and external web searches on every single prompt adds unnecessary latency and cost to straightforward questions. The default crag_full mode runs a fast Pass 1 hybrid-hierarchical lookup first and evaluates results with a structured CRAG Grader (relevant / ambiguous / irrelevant).',
            pros: [
              'Fast, low-cost single-pass execution whenever local knowledge already yields high confidence',
              'Self-healing escalation on hard queries: rewrites the prompt, relaxes document filters, fans out to Multi-Query, and triggers optional Tavily web fallback or honest refusal',
            ],
            cons: [
              'Ambiguous queries requiring Pass 2 escalation incur an extra grader/rewrite round-trip',
            ],
          },
        ],
        challenges: [
          {
            title: 'Keeping stdout strictly pure for MCP JSON-RPC 2.0 framing',
            challenge:
              'MCP host clients (such as Antigravity, Cursor, and Claude Desktop) communicate with the binary over stdin/stdout. Any stray Tantivy boot log, tracing line, or warning printed to stdout immediately corrupts the host’s JSON-RPC stream.',
            solution:
              'Engineered the MCP entrypoint (src/mcp.rs) to route all tracing-subscriber output exclusively to stderr whenever launched in mcp mode, exposing rag_query, rag_ingest_document, and rag_ingest_directory cleanly over the exact same pipeline core used by Axum.',
          },
          {
            title: 'Multi-List RRF fusion and deduplicated Small-to-Big promotion',
            challenge:
              'When three sibling chunks from the same Markdown section rank near the top across both ChromaDB and Tantivy (and across multiple rewritten queries), naively expanding each chunk would stuff the exact same parent section into the Gemini prompt three times.',
            solution:
              'Implemented generalized N-list Reciprocal Rank Fusion preserving vector_rank, bm25_rank, and rrf_score on citations, followed by a hierarchical promotion pass that collapses sibling chunks by section parent_id while retaining their peak fused score.',
          },
          {
            title: 'Per-stage observability (RetrievalTrace) and empirical Eval CLI',
            challenge:
              'Tuning retrieval weights or CRAG prompts by intuition alone often fixes one edge case while silently regressing ten others.',
            solution:
              'Instrumented every query with a full RetrievalTrace (strategies triggered, generated sub-queries, per-engine hit counts, CRAG confidence grades, and millisecond StageTiming) and built cargo run -- eval to benchmark evaluation datasets across all 5 modes in a single Markdown report (Source Hit@K, Keyword Recall, CRAG Escalations, and Avg Latency).',
          },
        ],
        metrics: {
          title: 'Architecture & engineering indicators',
          note: 'Technical capabilities of the compiled Rust engine and evaluation suite.',
          items: [
            {
              label: 'RAG architectures',
              value: '4 in 1',
              detail:
                'Hybrid RRF, Hierarchical Small-to-Big, concurrent Multi-Query, and Corrective RAG',
            },
            {
              label: 'Benchmarkable modes',
              value: '5 modes',
              detail:
                'Eval CLI measuring Source Hit@K, Keyword Recall, CRAG Escalations, and latency',
            },
            {
              label: 'Index hierarchy',
              value: '3 levels',
              detail:
                'Markdown AST split into Document → Section → Chunk with multi-tenant SHA-256 IDs',
            },
            {
              label: 'Binary surfaces',
              value: '3 interfaces',
              detail:
                'Axum REST API (/v1/query), native stdio MCP Server (JSON-RPC 2.0), and Evals CLI',
            },
          ],
        },
      },
    },
    {
      slug: 'suh-bela-massas',
      name: 'Suh Bela Massas · Made-to-Order Catalog & Batch Baking',
      tagline:
        'Mobile-first PWA with weekly baking schedules, transactional capacity locks, and a kitchen production dashboard',
      description:
        'Progressive Web App (PWA) built for an artisanal pasta shop and bakery to manage made-to-order sales, fixed-weekday baking batches (with cutoff deadlines), and open weekly items (with minimum prep lead hours). Features a timezone-safe calendar (America/Sao_Paulo) with PII-safe daily capacity checks, Pix + WhatsApp checkout, a kitchen admin panel (/cozinha) consolidating daily recipe totals, a Confirmed vs. Projected revenue dashboard, and a 3-template 1080×1920 HTML5 Canvas Story generator.',
      image: '/images/suh-bela-massas.png',
      tech: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'TanStack Query',
        'Zustand',
        'Supabase',
        'Vitest',
        'Playwright',
      ],
      repo: 'https://github.com/eleazar-nascimento/suh-bela-massas',
      demo: 'https://suh-bela-massas.vercel.app',
      featured: true,
      year: '2026',
      caseStudy: {
        eyebrow: 'CASE STUDY · PWA & PRODUCTION PLANNING',
        title: 'Suh Bela Massas · Made-to-Order Catalog, Weekly Schedule & Kitchen Ops',
        subtitle:
          'Clean Architecture, cutoff and lead-time rules in America/Sao_Paulo, transactional Postgres advisory locks, and consolidated prep queues',
        intro:
          'Mobile-first Progressive Web App (PWA) built with React 19, TypeScript 6, Vite 8, Tailwind CSS v4, TanStack React Query v5, Zustand v5, and Supabase (PostgreSQL, RLS, PL/pgSQL RPCs, Auth, Realtime, and Storage) for artisanal pasta & bread maker Suh Bela Massas. The platform bridges a public made-to-order catalog (/) — intersecting weekday-specific batches, prep lead hours, and daily oven limits — with a kitchen operations center (/cozinha) that aggregates daily recipe quantities, tracks fulfillment stages, and generates ready-to-post WhatsApp marketing assets.',
        facts: [
          {
            label: 'My role',
            value:
              'Product, Clean Architecture + TDD, Supabase SQL/RPC modeling, and bespoke brand UI',
          },
          {
            label: 'Deliverables',
            value:
              'Installable PWA, weekly schedule catalog (/), kitchen panel (/cozinha), 3 Canvas Story templates, and Vitest + Playwright suite',
          },
          {
            label: 'Stack',
            value:
              'React 19, TypeScript 6, Vite 8, Tailwind CSS v4, TanStack Query v5, Zustand v5, Supabase, Vitest, Playwright, Biome',
          },
          { label: 'Timeline', value: '2026 · live product in production' },
        ],
        problem: {
          title: 'The problem',
          description:
            'Artisanal bakeries and fresh pasta kitchens operating made-to-order do not run on standard shelf inventory: every recipe depends on fermentation windows, minimum prep lead times, dedicated baking days, and physical oven capacity.',
          points: [
            'Products with distinct scheduling rules coexist on the same menu: fixed-weekday batches (such as Wednesday Homemade Pizza Bread with a Tuesday 6 PM cutoff) alongside open weekly items requiring minimum prep lead time (e.g., 24h).',
            'The public checkout calendar must block sold-out dates in real time to prevent kitchen overbooking while never exposing personal data (PII) of other customers.',
            'Taking orders manually over WhatsApp mixes delivery dates and forces the cook to tally recipes by hand on paper to figure out how much dough or sauce to prep each morning.',
          ],
        },
        decisions: [
          {
            choice:
              'Clean Architecture + Ports & Adapters with a 100% offline localStorage fallback',
            why: 'Isolating entities and pure calendar/cutoff rules in domain/, orchestration in use-cases/, and repository contracts in shared/ports/ made it possible to build the core under TDD in Vitest and swap seamlessly in the DI container between Supabase adapters and localStorage (sbm_*) without touching UI components.',
            pros: [
              'Deterministic, instant unit and acceptance tests covering date eligibility, cutoffs, capacity, and cart conflicts',
              'Runs 100% offline/locally out of the box for development, E2E testing, and demos without a remote database',
            ],
            cons: [
              'Requires maintaining strict behavioral parity between Supabase PL/pgSQL adapters and local repositories',
            ],
          },
          {
            choice:
              'Transactional PL/pgSQL RPCs with pg_advisory_xact_lock and RLS PII protection',
            why: 'Trusting the client alone to enforce pricing, cutoff deadlines, or daily batch caps would invite tampering and race conditions — while allowing anonymous SELECT on orders would leak customer phone numbers and addresses.',
            pros: [
              'create_public_order recalculates totals server-side, validates cutoffs in America/Sao_Paulo, and acquires a pg_advisory_xact_lock per (product_id, delivery_date)',
              'get_daily_reservations returns strictly aggregated reserved counts per date while RLS blocks anonymous reads on orders',
            ],
            cons: [
              'Core scheduling invariants live in both TypeScript domain rules (instant UX) and SQL functions (transactional guarantee), requiring SQL contract tests',
            ],
          },
          {
            choice:
              'Bespoke artisanal Design System (Light & Dark) + client-side Canvas Story generator',
            why: 'To reflect the warmth of an artisanal kitchen and remove external design tools from daily operations, I crafted an original palette (Warm Flour, Terracotta, Basil, and Semolina Gold paired with Fraunces + Plus Jakarta Sans) extending directly into automated promotional graphics.',
            pros: [
              '3 ready-to-share 1080×1920 PNG templates rendered locally via HTML5 Canvas: Weekly Schedule, Day Special, and Made-to-Order Menu',
              'Client-side photo compression to <= 640px (WebP/JPEG) before upload, keeping Storage usage minimal',
            ],
            cons: [
              'Rendering multi-line typography, badges, and layout hierarchy through the imperative 2D Canvas API requires custom measurement utilities',
            ],
          },
        ],
        challenges: [
          {
            title:
              'Timezone-safe date eligibility engine and mixed-cart conflict resolution',
            challenge:
              'A customer might combine a Wednesday-only batch item (cutoff Tuesday 6 PM) with a lasagna requiring 24 hours of prep in the same cart, or browse late at night across mismatched client/server timezones.',
            solution:
              'Anchored all date calculations in pure functions using America/Sao_Paulo, intersecting product availability mode (specific_weekdays vs. weekly_open), kitchen operating days, blocked holidays, and remaining daily capacity. Whenever cart items have incompatible schedules, the UI pinpoints which item restricts available dates for 1-tap resolution.',
          },
          {
            title:
              'Preventing concurrent batch overbooking without exposing public order rows',
            challenge:
              'If two customers simultaneously submit orders claiming the final loaves of a 20-unit batch, a naive read-then-write check would accept both and overbook the oven.',
            solution:
              'Inside the SECURITY DEFINER create_public_order RPC, acquired a transaction-scoped pg_advisory_xact_lock keyed on (product_id, delivery_date) prior to summing active reservations and generating the order code (SBM-...), serializing contention strictly on that recipe/date pair without locking unrelated menu items.',
          },
          {
            title:
              'Turning individual orders into a daily kitchen prep sheet and revenue forecast',
            challenge:
              'During morning prep, scrolling through dozens of individual customer orders does not quickly answer how many trays of pasta or loaves of bread need to be made today, nor how much monthly revenue is already locked in.',
            solution:
              'Built a dual date-grouped view in /cozinha pairing the order status workflow (Pending → Confirmed → In Prep → Ready → Delivered) with a Consolidated Production List per recipe, alongside manual WhatsApp order entry and a financial dashboard separating Confirmed vs. Projected revenue.',
          },
        ],
        metrics: {
          title: 'Architecture & operational indicators',
          note: 'Technical guarantees around consistency, customer privacy, and artisanal workflow automation.',
          items: [
            {
              label: 'Batch overbooking',
              value: '0',
              detail:
                'Transactional pg_advisory_xact_lock per (product, date) + RLS protecting customer PII',
            },
            {
              label: 'Scheduling modes',
              value: '2 engines',
              detail:
                'Fixed weekdays with cutoff times + open weekly orders with lead hours in America/Sao_Paulo',
            },
            {
              label: 'WhatsApp Story cards',
              value: '3 templates',
              detail:
                '1080×1920 PNG banners rendered via HTML5 Canvas (Schedule, Day Special, Menu)',
            },
            {
              label: 'Verification & TDD',
              value: '4 layers',
              detail:
                'Unit, integration, and SQL contract tests in Vitest + Playwright E2E flows',
            },
          ],
        },
      },
    },
    {
      slug: 'catalogo-gelados',
      name: 'Dulka Chup-Chup · Real-Time Catalog & Inventory',
      tagline:
        'PWA with live Supabase Realtime catalog, senior-friendly counter admin, and WhatsApp checkout',
      description:
        'Progressive Web App (PWA) built for a real neighborhood business (Dulka Chup-Chup), uniting a real-time public catalog over WebSockets (Supabase Realtime) with a mobile counter admin designed for daily use by older adults. Features wide touch targets (>= 56px), 1-tap undo, client-side photo compression to Supabase Storage, a 1080×1920 PNG Story card generator via HTML5 Canvas, printable QR Code, and a monthly sales dashboard.',
      image: '/images/catalogo-gelados.png',
      tech: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'TanStack Query',
        'Zustand',
        'Supabase',
        'Vitest',
        'PWA',
      ],
      repo: 'https://github.com/eleazar-nascimento/catalogo-gelados',
      demo: 'https://catalogo-gelados.vercel.app',
      featured: true,
      year: '2026',
      caseStudy: {
        eyebrow: 'CASE STUDY · PWA & REAL-TIME',
        title: 'Dulka Chup-Chup · Digital Catalog & Real-Time Counter',
        subtitle:
          'Clean Architecture, Supabase Realtime + Auth/RLS, atomic stock debouncing, and accessible mobile UX',
        intro:
          'Progressive Web App (PWA) built with React 19, TypeScript, Vite 8, Tailwind CSS v4, TanStack React Query, Zustand, and Supabase (PostgreSQL, Realtime, Auth, Storage, and RLS) for a real local business. It solves both ends of daily operations: customers check live freezer inventory and build ready-to-send WhatsApp orders (/), while the seller manages stock deductions, restocks, monthly sales, and daily promotions in a single tap on her phone (/balcao).',
        facts: [
          {
            label: 'My role',
            value:
              'Product, front-end Clean Architecture, Supabase modeling, and accessible UX',
          },
          {
            label: 'Deliverables',
            value:
              'Installable PWA, public catalog (/), counter admin (/balcao), Canvas Story generator, and monthly dashboard',
          },
          {
            label: 'Stack',
            value:
              'React 19, TypeScript, Vite 8, Tailwind CSS v4, TanStack Query, Zustand, Supabase, Vitest',
          },
          { label: 'Timeline', value: '2026 · live product in production' },
        ],
        problem: {
          title: 'The problem',
          description:
            'Local direct-to-consumer sellers face two daily bottlenecks: customers ask flavor by flavor on WhatsApp what is currently in the freezer, and manual tracking on paper or from memory leads to stock discrepancies and rework.',
          points: [
            'The counter operator is an older adult using her phone one-handed: tiny buttons, confirmation-heavy flows, or accidental data loss would make daily adoption impossible.',
            'Rapid sequential stock deductions (-1, -1, -5) must never drop taps or overwrite inventory due to network race conditions.',
            'The system must run at zero infrastructure cost in production (Vercel and Supabase free tiers), including a transparent localStorage fallback when offline or unconfigured.',
          ],
        },
        decisions: [
          {
            choice:
              'Layered Clean Architecture + TanStack Query (Server State) vs. Zustand (Client State)',
            why: 'Separating pure business rules in domain/ (free of React and Supabase), orchestration in use-cases/, and adapters in infra/ makes catalog and cart logic unit-testable with Vitest and allows swapping Supabase for localStorage without touching the UI. TanStack Query manages remote cache and the Realtime feed, while Zustand handles cart, checkout, and filters.',
            pros: [
              'Domain rules and stores covered by fast Vitest unit tests',
              'Transparent fallback to localStorage during development or offline usage',
            ],
            cons: [
              'More initial folders and interfaces compared to coupling CRUD calls directly inside components',
            ],
          },
          {
            choice:
              'Optimistic UI + 450ms debounce + atomic PostgreSQL RPC',
            why: 'When tapping -1 or +1 repeatedly at the counter, firing a database update on every tap would trigger request bursts and race conditions. Instead, the UI updates optimistically right away, accumulates deltas over 450ms, and sends a single atomic RPC (GREATEST(0, stock + delta)) to Supabase.',
            pros: [
              'Instant visual feedback with haptic vibration (navigator.vibrate) and a 1-tap Undo toast',
              'Zero lost taps or concurrent stock overwrites',
            ],
            cons: [
              'Requires careful synchronization between the local delta accumulator and incoming Supabase Realtime events',
            ],
          },
          {
            choice: 'In-browser image compression + Supabase Auth with RLS',
            why: 'To stay comfortably within the free Supabase Storage tier and load fast on customers’ 4G connections, uploads resize photos up to 640px and convert them to WebP/JPEG (~40–60 KB) right in the browser before uploading, automatically deleting old files upon replacement or removal.',
            pros: [
              'Public read access (anon) paired with RLS-protected writes, dashboard, and uploads (authenticated)',
              'Minimal bandwidth and storage footprint',
            ],
            cons: [
              'Relies on browser Canvas/WebP support for client-side compression',
            ],
          },
        ],
        challenges: [
          {
            title: 'Daily mobile accessibility for older adults',
            challenge:
              'Typical admin dashboards use small touch targets, dense typography, and carry a high risk of irreversible mistakes when deducting inventory.',
            solution:
              'Designed the /balcao screen with wide tactile buttons (>= 56px), touch-action: manipulation, auto-saving, visual pulse feedback on changes, an Undo banner that reverts both stock count and the sale record, and a "Needs Production" filter for items at 0 or <= 5 units.',
          },
          {
            title: 'Real-time sync across counter, catalog, and checkout',
            challenge:
              'If the last unit of a flavor sells out at the counter while a customer is assembling their cart, the WhatsApp order would arrive requesting an out-of-stock item.',
            solution:
              'Wired Supabase Realtime over WebSockets into TanStack Query hooks, updating the public catalog instantaneously and automatically clamping cart quantities to actual available inventory.',
          },
          {
            title: 'Daily promotion without external design tools',
            challenge:
              'The seller needed to share available daily flavors on WhatsApp Status and on a gate sign without knowing how to use image editors.',
            solution:
              'Built a formatted WhatsApp text generator, a 1080×1920 PNG Story card generator using HTML5 Canvas, and a printable QR Code modal directly inside the admin panel.',
          },
        ],
        metrics: {
          title: 'Architecture & operational indicators',
          note: 'Technical highlights from running in production at zero cost.',
          items: [
            {
              label: 'Infrastructure cost',
              value: '$0',
              detail:
                'Vercel (SPA) + Supabase (Postgres, Realtime, Auth, Storage) on free tiers',
            },
            {
              label: 'Counter touch target',
              value: '>= 56px',
              detail:
                'Tactile buttons with 450ms debounce, atomic RPC, and 1-tap Undo',
            },
            {
              label: 'Photo payload',
              value: '~40–60 KB',
              detail:
                'Client-side compression up to 640px WebP/JPEG prior to upload',
            },
            {
              label: 'Story artwork',
              value: '1080×1920',
              detail:
                'PNG card generated locally via HTML5 Canvas + printable QR Code',
            },
          ],
        },
      },
    },
    {
      slug: 'nft-marketplace',
      name: 'Kurio · NFT Marketplace',
      tagline:
        'NFT marketplace featuring real-time state, idempotent checkout, and deterministic network simulation',
      description:
        'Full-featured NFT Marketplace built with React 19, TypeScript, TanStack Router, TanStack Query, Axios, Socket.IO, Tailwind CSS, and shadcn/ui. Includes a paginated catalog with combinable filters and AbortSignal cancellation, optimistic favorites with rollback, idempotent checkout (Idempotency-Key + quoteFingerprint), a real-time event engine powered by MSW + @mswjs/socket.io-binding, and an interactive chaos panel with 15 network and failure scenarios.',
      image: '/images/nft-marketplace.png',
      tech: [
        'React',
        'TypeScript',
        'TanStack Router',
        'TanStack Query',
        'Tailwind CSS',
        'Socket.IO',
        'MSW',
        'Playwright',
      ],
      repo: 'https://github.com/eleazar-nascimento/nft-marketplace',
      demo: 'https://nft-marketplace-seven-sooty.vercel.app',
      featured: true,
      year: '2026',
      caseStudy: {
        eyebrow: 'CASE STUDY · WEB & REAL-TIME',
        title: 'Kurio · NFT Marketplace',
        subtitle:
          'Paginated catalog, optimistic favorites, idempotent checkout, and real-time events with MSW + Socket.IO',
        intro:
          'Web NFT Marketplace built with React 19, TypeScript, TanStack Router, TanStack Query, Axios, Tailwind CSS, shadcn/ui, and Zod. Structured in decoupled layers (Zod contracts, pure HTTP client, state hooks, and an isolated mock runtime using MSW and @mswjs/socket.io-binding), the app reproduces real Web3 commerce flows — including guest-to-user cart merging on login, exact ETH decimal arithmetic via BigInt in wei, real-time Socket.IO reconciliation, and a simulation drawer with 15 latency and failure presets.',
        facts: [
          {
            label: 'My role',
            value:
              'Front-end architecture, typed contracts, mock runtime layer, and E2E test suite',
          },
          {
            label: 'Deliverables',
            value:
              '9 functional screens, 15-scenario MSW + Socket.IO panel, 12 Playwright E2E scenarios, and Lighthouse audit',
          },
          {
            label: 'Stack',
            value:
              'React 19, TypeScript, TanStack Router, TanStack Query, Axios, Socket.IO, Tailwind CSS, shadcn/ui, Zod, MSW, Playwright',
          },
          { label: 'Timeline', value: '2026 · front-end engineering challenge' },
        ],
        problem: {
          title: 'The problem',
          description:
            'Digital asset marketplaces demand strict consistency across catalog, cart, quote, and settlement — especially under variable latency, concurrent price/supply updates, and partial network failures.',
          points: [
            'Prevent duplicate purchases or price mismatches when order submission times out or prices/inventory change in real time.',
            'Keep the UI snappy with optimistic updates (such as likes/favorites) without leaving the cache inconsistent if the server returns an error.',
            'Deterministically demonstrate and test extreme network edge cases (offline, 503, out-of-order responses, expired session, and wallet rejection) right inside the browser.',
          ],
        },
        decisions: [
          {
            choice:
              'Isolated network layer with MSW + @mswjs/socket.io-binding and shared Zod contracts',
            why: 'Instead of scattering fake data across components, every request goes through a pure Axios instance (/api/*) validated by Zod schemas and intercepted in the Service Worker, keeping UI code completely agnostic of the simulation environment.',
            pros: [
              'Switch across 15 network failure scenarios at runtime without touching production UI code',
              'REST payloads and Socket.IO events validated by the exact same TypeScript + Zod schemas',
            ],
            cons: [
              'Requires booting the async mock runtime before importing the React tree so engine.io-client captures the intercepted WebSocket constructor',
            ],
          },
          {
            choice:
              'Idempotent checkout with Idempotency-Key, quoteFingerprint, and wei arithmetic (BigInt)',
            why: 'ETH amounts suffer from floating-point precision errors, and retries after a timeout risk duplicating orders. The domain layer computes totals in wei using BigInt, generates a cryptographic quote fingerprint, and reuses the same Idempotency-Key across retries.',
            pros: [
              'Safe recovery after 504 TIMEOUT errors without double-charging',
              'Automatic checkout lock and accessible alert whenever price or supply changes before confirmation',
            ],
            cons: [
              'Adds review-step complexity by requiring explicit acknowledgment (POST /api/cart/acknowledge) when a quote becomes stale',
            ],
          },
          {
            choice:
              'Per-user cache isolation in TanStack Query and cancellation via AbortSignal',
            why: 'Different user accounts and guest sessions must never leak cached data. Every private query key scopes by userId (plus guest/user scope for carts), and every queryFn forwards AbortSignal to Axios.',
            pros: [
              'Discards slow out-of-order responses when filters or search queries change rapidly',
              'Preserves checkout draft and return route upon session expiration, resuming seamlessly after re-authentication',
            ],
            cons: [
              'Requires disciplined coordinated invalidation and guest cart merging (X-Guest-Cart-Id) on sign-in/sign-up',
            ],
          },
        ],
        challenges: [
          {
            title: 'Intercepting Socket.IO v4 with MSW before module evaluation',
            challenge:
              'engine.io-client snapshots globalThis.WebSocket as soon as its module loads, while MSW’s WebSocketHandler strips the /socket.io/ pathname prefix before matching URLs.',
            solution:
              'Bootstrapping in src/main.tsx awaits startMockRuntime() prior to dynamically importing App.tsx, and the WebSocket handler binds via ws.link(/^wss?:\\/\\//) with explicit room management and per-connection authentication (session.identify).',
          },
          {
            title: 'Reconciling duplicate or out-of-order real-time events',
            challenge:
              'nft.updated and order.updated events can arrive duplicated or carrying an older version than data already fetched over REST.',
            solution:
              'RealtimeProvider maintains a Set of processed event IDs (seenEventsRef) alongside a per-resource version Map (versionsRef) fed by both REST and Socket.IO, dropping stale events and revalidating active queries upon reconnection.',
          },
          {
            title: 'WCAG AA contrast in dark theme and visual stability (CLS)',
            challenge:
              'The dark palette (#2B2B2B / #3B3B3B) demands careful contrast calibration and explicit image sizing to avoid layout shifts.',
            solution:
              'Calibrated secondary text (#C7C7C5 / #B5B5B3) and primary actions above a 4.5:1 contrast ratio, while local assets (16 SVG NFT artworks and 12 avatars) declare explicit dimensions and fetchPriority="high" on hero items.',
          },
        ],
        metrics: {
          title: 'Lighthouse audit & test coverage',
          note: 'Median of 3 runs on Lighthouse 13.6.0 (Headless Chromium) against the production build + Playwright E2E suite.',
          items: [
            {
              label: 'Lighthouse · Desktop (/)',
              value: '100',
              detail:
                'Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100 (LCP 737ms)',
            },
            {
              label: 'Lighthouse · Mobile (/)',
              value: '94',
              detail:
                'Performance 94 · Accessibility 100 · Best Practices 100 · SEO 100 (CLS 0)',
            },
            {
              label: 'Playwright E2E suite',
              value: '12 scenarios',
              detail:
                'Catalog, auth, optimistic favorites, checkout, wallets, real-time, and visual regression',
            },
            {
              label: 'Simulation presets',
              value: '15 scenarios',
              detail:
                'Variable latency, out-of-order, offline, 503, idempotent timeout, and wallet rejection',
            },
          ],
        },
      },
    },
    {
      slug: 'econo-market',
      name: 'EconoMarket · Smart Grocery List & Price Tracker',
      tagline:
        'Offline-First mobile app tracking household grocery inflation via tax receipts (NFC-e) and AI',
      description:
        'Offline-First mobile app built with React Native (Expo SDK 58) and WatermelonDB for shoppers who repeat monthly grocery runs: clones past baskets in 1 tap, calculates item-by-item price variation live in the supermarket aisle, and scans receipts through a hybrid pipeline — reading official NFC-e QR Codes or photographing paper receipts via multimodal OCR (Gemini Flash Vision). Paired with a React 19 Landing Page featuring an interactive cart simulator.',
      image: '/images/econo-market.png',
      tech: [
        'React Native',
        'Expo',
        'TypeScript',
        'WatermelonDB',
        'NativeWind',
        'Zustand',
        'Gemini AI',
      ],
      repo: 'https://github.com/eleazar-nascimento/econo-market',
      demo: 'https://econo-market-lp-one.vercel.app',
      featured: true,
      year: '2026',
      caseStudy: {
        eyebrow: 'CASE STUDY · MOBILE & WEB LP',
        title: 'EconoMarket · Smart List & Grocery Price Comparator',
        subtitle:
          'Offline-First mobile app with WatermelonDB, hybrid NFC-e + AI receipt scanner, and interactive Landing Page',
        intro:
          'Mobile application built with React Native 0.88, Expo SDK 58, Expo Router, NativeWind v4, and WatermelonDB to solve a concrete household budgeting pain: spotting which monthly grocery items went up or down in price before reaching the checkout counter. Alongside the native app with a local relational database and hybrid receipt scanner, the project includes a React 19 + Vite Landing Page with a live cart simulator.',
        facts: [
          {
            label: 'My role',
            value:
              'Product, Offline-First mobile architecture, Design System, and Landing Page',
          },
          {
            label: 'Deliverables',
            value:
              'Mobile app (iOS/Android), NFC-e + AI OCR scanner, 6-month analytics dashboard, and interactive Landing Page',
          },
          {
            label: 'Stack',
            value:
              'React Native 0.88, Expo SDK 58, Expo Router, WatermelonDB, Zustand, NativeWind v4, Reanimated 4, Gemini 2.5 Flash',
          },
          { label: 'Timeline', value: '2026 · original product' },
        ],
        problem: {
          title: 'The problem',
          description:
            'Households doing monthly grocery shopping typically repeat 70% to 90% of their staple items, yet lose track of what they paid last month and only notice silent inflation at checkout. Making an app genuinely useful inside a supermarket meant solving real physical and technical constraints.',
          points: [
            'Supermarkets frequently have poor or zero cellular reception in back aisles, so the app cannot rely on network connectivity to create lists, check off items, or compare historical prices.',
            'Typing prices manually for dozens of items is impractical: data capture must be instant via tax receipts while also tolerating crumpled thermal paper or farmers’ markets without QR Codes.',
            'Shoppers push a cart with one hand and hold their phone with the other under bright overhead fluorescent lights, requiring high contrast and controls anchored in the thumb zone.',
          ],
        },
        decisions: [
          {
            choice:
              'WatermelonDB (reactive SQLite) instead of AsyncStorage or direct REST calls',
            why: 'Recurring lists, 6-month purchase histories, and per-product price cross-referencing demand fast relational queries on-device. WatermelonDB runs on a native SQLite thread, exposes RxJS observables to the UI, and ships with pullChanges/pushChanges ready for Supabase PostgreSQL sync.',
            pros: [
              '100% Offline-First operation with instant on-device reads and writes',
              '5-table relational schema (products, shopping_lists, shopping_list_items, purchases, purchase_items) ready for cloud sync',
            ],
            cons: [
              'Requires native build configuration and careful Gradle compatibility handling on newer Expo SDK releases',
            ],
          },
          {
            choice:
              'Hybrid scanner: NFC-e QR Code (SEFAZ) + Gemini Flash Vision OCR fallback',
            why: 'No single capture method covers 100% of shopping trips. Official NFC-e QR Codes deliver exact accounting precision in ~1 second, while Gemini 2.5 Flash multimodal vision handles damaged thermal receipts or produce markets.',
            pros: [
              'Both pipelines converge onto the exact same normalized JSON contract before persisting',
              'An intermediate review screen ensures no item enters historical analytics without user verification',
            ],
            cons: [
              'AI fallback requires client-side photo compression and an Edge Function proxy to protect API keys and enforce quotas',
            ],
          },
          {
            choice:
              'Fresh Market Design System (Light-First) and Thumb-First ergonomics',
            why: 'Dark screens reflect overhead store lighting and hurt readability while walking. I designed a high-contrast light palette on Slate 50 (#F8FAFC, 14:1 contrast), instant financial color cues (Emerald for savings, Coral for inflation), and >= 44px touch targets.',
            pros: [
              'Effortless legibility under bright lighting and comfortable one-handed operation',
              'Dynamic "In Cart" drawer with 15ms haptic feedback keeps only remaining items at the top',
            ],
            cons: [
              'Demands strict visual discipline to display current price, previous price, and percentage delta without cluttering cards',
            ],
          },
        ],
        challenges: [
          {
            title:
              'Normalizing abbreviated receipt descriptions for accurate inflation tracking',
            challenge:
              'Every grocery chain prints different receipt abbreviations (e.g., "LT INT PIRACANJUBA 1L" vs. "Piracanjuba Whole Milk"), which would fragment a product’s price history.',
            solution:
              'Built the comparison engine around EAN/GTIN barcodes (<cEAN> from NFC-e) as the primary identity key whenever available, paired with canonical name mapping on the review screen. Once linked, the service computes item-level percentage deltas and classifies items into Sale (≤ -3%), Stable (-3% to +3%), or Inflation (≥ +3%).',
          },
          {
            title:
              'Fixing WatermelonDB Java compilation breaks on Gradle 9.4 (Expo SDK 58)',
            challenge:
              'In AGP 8+ / Gradle 9.4 used by Expo SDK 58, automatic BuildConfig generation in library modules was disabled by default, breaking Android builds in WMDatabaseDriver.java. Moreover, injecting afterEvaluate in build.gradle fails in Gradle 9.4 because subprojects are already evaluated.',
            solution:
              'Engineered a two-layer fix without touching Gradle evaluation hooks: a postinstall script and an Expo Config Plugin (withWatermelonDBAndroidFix) that deterministically patch native Java sources prior to prebuild, backed by a CI guardrail test (uiIntegrity.test.ts) to prevent regressions.',
          },
          {
            title:
              '6-month analytics dashboard and per-product X-Ray without blocking the JS thread',
            challenge:
              'Users needed to compare not only the current month against last month, but any pair of months across the semester, inspect each item’s min/max price curve, and clone past baskets in 1 tap.',
            solution:
              'Combined Zustand with derived selectors to aggregate historical baskets, powering a tactile 6-month bar chart, a flexible Month A vs. Month B comparator, and a per-product X-Ray view — validated end-to-end across unit tests, Playwright, and Maestro mobile flows.',
          },
        ],
        landingPage: {
          title: 'Landing Page & Live Interactive Simulator',
          subtitle:
            'Built with React 19, Vite, and Tailwind CSS to let visitors experience the app before downloading',
          url: 'https://econo-market-lp-one.vercel.app',
          description:
            'To showcase EconoMarket and validate its value proposition on the web, I built a dedicated Landing Page matching the app’s Fresh Market & Smart Saver identity. Instead of static screenshots alone, it embeds a working grocery cart simulator so visitors can feel how household inflation tracking works firsthand.',
          highlights: [
            {
              title: 'Real-time interactive grocery cart simulator',
              description:
                'Lets visitors check off items, adjust quantities, and reset the basket, recalculating projected spending, month-over-month comparison, and savings/inflation badges on the fly.',
            },
            {
              title: 'Hybrid Scanner showcase (NFC-e SEFAZ + AI Vision)',
              description:
                'Visually walks through both capture paths — 1-second QR Code extraction and Gemini Flash Vision receipt OCR — right up to the confirmation screen.',
            },
            {
              title: 'Conversion-focused architecture & Progressive Onboarding',
              description:
                'Communicates the 100% Offline-First guarantee, side-by-side comparison against paper/notes apps, real user stories, and a technical FAQ on privacy and offline operation.',
            },
          ],
        },
        metrics: {
          title: 'Engineering & product indicators',
          note: 'Metrics across the Offline-First mobile architecture, AI pipeline, and verification suite.',
          items: [
            {
              label: 'Offline-First operation',
              value: '100%',
              detail:
                '5 relational WatermelonDB tables working with zero store connectivity',
            },
            {
              label: 'NFC-e QR scan speed',
              value: '~1s',
              detail:
                'Exact item, EAN, and cent extraction + Gemini Vision fallback',
            },
            {
              label: 'AI cost per receipt',
              value: '<$0.0002',
              detail:
                'Compressed photo sent to Gemini 2.5 Flash with typed JSON output',
            },
            {
              label: 'E2E & CI coverage',
              value: '3 layers',
              detail:
                'Domain/parser unit tests, Playwright Web, and 4 Maestro mobile flows',
            },
          ],
        },
      },
    },
    {
      slug: 'nomad-log',
      name: 'NomadLog · Offline Travel Logbook & Expense Tracker',
      tagline:
        '100% offline backpacker copilot: itinerary, multi-currency FX, and trail elevation profiles',
      description:
        'Cross-platform application (iOS, Android, and Web) built with React Native 0.88, Expo SDK 58, Expo Router, Zustand, and Reanimated 4 for travelers in remote destinations or without international roaming. Combines a flexible itinerary linked directly to expenses, a multi-currency converter over cached FX snapshots, a 2D vector map with SVG elevation profiles, a backpack weight calculator in kg, and an offline mutation queue. Includes a bilingual Landing Page with live FX simulator and interactive preview.',
      image: '/images/nomad-log.png',
      tech: [
        'React Native',
        'Expo',
        'TypeScript',
        'Zustand',
        'NativeWind',
        'Reanimated',
        'SVG',
      ],
      repo: 'https://github.com/eleazar-nascimento/nomad-log',
      demo: 'https://nomad-log-lp.vercel.app',
      featured: true,
      year: '2026',
      caseStudy: {
        eyebrow: 'CASE STUDY · MOBILE & WEB LP',
        title: 'NomadLog · Offline Travel Logbook & Expense Copilot',
        subtitle:
          'Dynamic itinerary, 0ms multi-currency conversion, vector elevation map, and offline sync queue',
        intro:
          'Cross-platform application (iOS, Android, and Web) built with React Native 0.88, Expo SDK 58, Expo Router, NativeWind v4, Zustand, and Reanimated 4 around a non-negotiable premise: internet connectivity is a temporary enhancement, never a prerequisite. Designed for backpackers, hikers, and digital nomads crossing borders in airplane mode or off-grid, NomadLog unifies day-by-day itineraries, multi-currency budgeting, SVG topographic maps, travel journaling, and luggage weight tracking in a single 60fps experience.',
        facts: [
          {
            label: 'My role',
            value:
              'Product, Offline-First architecture, Dark Design System, and Landing Page',
          },
          {
            label: 'Deliverables',
            value:
              'Cross-platform app (iOS/Android/Web), offline FX engine, SVG vector map, export hub (CSV/JSON/MD), and bilingual LP',
          },
          {
            label: 'Stack',
            value:
              'React Native 0.88, Expo SDK 58, Expo Router, Zustand 5, NativeWind v4, Reanimated 4.7, React Native SVG, AsyncStorage',
          },
          { label: 'Timeline', value: '2026 · original product' },
        ],
        problem: {
          title: 'The problem',
          description:
            'Mainstream travel apps (such as Wanderlog, Polarsteps, and TravelSpend) work great on home Wi-Fi, but stall or lock features behind paywalls when a traveler is mid-mountain trail, on an overnight train, or avoiding roaming fees — while forcing people to juggle 3 or 4 disconnected apps.',
          points: [
            'No signal and expensive roaming: on remote treks or street markets abroad, fetching live exchange rates or heavy Google Maps tiles simply freezes the screen.',
            'Disconnect between itinerary and budget: planning a stop in Thai Baht or Vietnamese Dong rarely links estimated stop costs to actual spending converted into your home currency.',
            'Multi-domain performance: checking off backpack gear, logging expenses, or animating counters must never trigger cascading re-renders or drain battery life.',
          ],
        },
        decisions: [
          {
            choice:
              'Zustand with atomic selectors and a Mutation Queue instead of React Context',
            why: 'The app coordinates 5 linked entities (Trip, Waypoint, Expense, JournalEntry, and PackingItem) plus an offline sync queue. With React Context, toggling a backpack item would re-render the map and financial ledger; with Zustand, each component subscribes strictly to its own slice while background services read state via getState().',
            pros: [
              'Zero cross-tab re-renders, sustaining 60fps animations on mid-range devices',
              'Event-sourced audit trail (MutationItem) ready for batch reconciliation once Wi-Fi returns',
            ],
            cons: [
              'Requires disciplined foreign-key normalization (such as linkedExpenseId between waypoints and expenses)',
            ],
          },
          {
            choice:
              'Custom 2D vector map & SVG elevation profile instead of Google Maps / Mapbox',
            why: 'Traditional map SDKs depend on online tile servers, bloat bundle size, and drain battery via continuous GPS polling. I built a custom vector engine with react-native-svg using Bézier curves for route paths and area charts for trail altimetry.',
            pros: [
              'Instant 100% offline rendering computing peak altitude, cumulative distance, and per-stop status',
              'Interactive dual mode toggling in 1 tap between route geometry and topographic elevation in meters',
            ],
            cons: [
              'Focused on route legs, waypoints, and terrain elevation rather than turn-by-turn urban traffic navigation',
            ],
          },
          {
            choice:
              'Custom NativeWind v4 + Reanimated 4 primitives instead of heavy UI kits (Gluestack)',
            why: 'Bloated UI libraries add runtime overhead and friction with React 19 and Expo SDK 58. I crafted a high-contrast Dark Slate (#0F121A) Design System with semantic tokens (Adventure Orange, Currency Amber, Compass Blue, Trail Green) running animations on the UI thread.',
            pros: [
              'Zero external styling runtime overhead and exact iPhone Dynamic Island adaptation via useSafeAreaInsets',
              'Fluid micro-interactions: staggered FadeInDown springs, interpolated counters (AnimatedNumber), and an SVG pack weight ring',
            ],
            cons: [
              'Every visual primitive (cards, modals, progress bars, and web DeviceFrame) was built from scratch',
            ],
          },
        ],
        challenges: [
          {
            title:
              'Stale-While-Revalidate multi-currency FX engine pivoted through USD',
            challenge:
              'Across multi-country trips (e.g., Thailand, Vietnam, and Europe), travelers pay in currencies with very different denominations — including zero-decimal currencies like VND and CLP — and need home-currency equivalents in milliseconds, even in airplane mode.',
            solution:
              'Modeled a bidirectional engine using USD as a universal pivot over a local rate snapshot. When online, fxApi refreshes rates with a proactive 4-second AbortController timeout (so slow hostel Wi-Fi never blocks the UI); offline, it runs instantaneously off the frozen snapshot with currency-aware decimal formatting.',
          },
          {
            title:
              'Bridging Itinerary and Finance (Planned vs. Actual in 1 tap)',
            challenge:
              'In conventional planners, itineraries and expense trackers live in separate silos: you estimate 300 Baht for a national park, then retype everything in a finance tab without comparing planned vs. actual spend.',
            solution:
              'Created a 1:1 relational link (linkedExpenseId) between Waypoint and Expense. Every itinerary stop accepts an estimated cost and surfaces a "+ Log Expense" action that pre-fills the finance modal and feeds the daily Planned vs. Actual gauge, alongside 1-tap day shifting and -30m / +30m time adjustments.',
          },
          {
            title:
              'Data sovereignty & Export Hub (UTF-8 BOM CSV, JSON, and Markdown)',
            challenge:
              'Many travel apps lock user data in the cloud or charge subscriptions just to export an end-of-trip expense spreadsheet.',
            solution:
              'Built a local export engine in settings that generates three serverless formats on-device: UTF-8 BOM CSV (opening with clean accents in Excel and Google Sheets), full structured JSON backup, and a shareable narrative Markdown trip report.',
          },
        ],
        landingPage: {
          title: 'Bilingual Landing Page & Interactive App Preview',
          subtitle:
            'Built with React 19, TypeScript, and Tailwind CSS featuring PT/EN i18n and accessibility testing',
          url: 'https://nomad-log-lp.vercel.app',
          description:
            'To position NomadLog alongside global players like Wanderlog and Polarsteps, I built a high-conversion, fully bilingual (pt-BR and en-US) and keyboard/ARIA-accessible Landing Page that lets visitors test the app’s technical differentiators right in the browser.',
          highlights: [
            {
              title: 'Interactive mockup with SVG Altimetry, Ledger, and Export',
              description:
                'Simulates the real app across three interactive tabs: Itinerary & Vector Map (toggling between an 1,850m elevation curve and vector GPS), Financial Ledger + Pack Scale, and Export Hub with Markdown copy and CSV/JSON downloads.',
            },
            {
              title: 'Live offline currency converter in the browser',
              description:
                'Lets visitors type amounts in Baht (THB), Dong (VND), Euro, Dollar, Yen, or Pesos and instantly preview conversions against cached rates into BRL or USD based on the active language.',
            },
            {
              title:
                'Competitive Benchmark Matrix (NomadLog vs. Wanderlog vs. Polarsteps)',
              description:
                'Responsive comparison table (collapsing into stacked cards on mobile) transparently contrasting free 100% offline operation, the Itinerary ⇄ Expense bridge, and full data ownership.',
            },
          ],
        },
        metrics: {
          title: 'Engineering & product indicators',
          note: 'Key numbers from the Offline-First architecture, FX engine, and native UI-thread animations.',
          items: [
            {
              label: 'Roaming data required',
              value: '0 KB',
              detail:
                '100% functional in airplane mode with a local mutation queue',
            },
            {
              label: 'Multi-currency conversion',
              value: '0 ms',
              detail:
                'In-memory bidirectional math over local snapshot + 4s timeout sync',
            },
            {
              label: 'UI Thread animations',
              value: '60 fps',
              detail:
                'Reanimated 4 spring physics, interpolated counters, and dynamic SVG ring',
            },
            {
              label: 'Export sovereignty',
              value: '3 formats',
              detail:
                'Local generation of Excel-ready CSV, JSON Backup, and Markdown Report',
            },
          ],
        },
      },
    },
    {
      slug: 'b2b-logistics-dashboard',
      name: 'Enterprise B2B Logistics Dashboard',
      tagline:
        'Full-stack logistics dashboard (React + Bun/Elysia/SQLite) handling 10,000 shipments with virtualized tables and Kanban',
      description:
        'Enterprise B2B analytics platform for logistics operations: real-time KPIs, Recharts breakdowns, Kanban workflow, and a virtualized 10,000-row table (TanStack Virtual) with search, filtering, server-side sorting, and URL-synced state. Expanded into a full-stack architecture on branch feat/v2-elysia-kanban featuring a modular S.O.L.I.D backend built with Bun, Elysia, and Drizzle ORM (SQLite) connected via a Hybrid Domain Gateway.',
      image: '/images/b2b-dashboard.png',
      tech: [
        'React',
        'TypeScript',
        'Vite',
        'TanStack Query',
        'TanStack Virtual',
        'Bun',
        'Elysia',
        'Drizzle ORM',
      ],
      repo: 'https://github.com/eleazar-nascimento/b2b-dashboard',
      demo: 'https://b2b-dashboard-chi-one.vercel.app',
      featured: true,
      year: '2026',
      caseStudy: {
        eyebrow: 'CASE STUDY · FRONT-END & V2 BACK-END',
        title: 'Enterprise B2B Logistics Dashboard',
        subtitle:
          '10,000-shipment analytics dashboard without DOM lag + modular Bun/Elysia/Drizzle API on branch feat/v2-elysia-kanban',
        intro:
          'Enterprise B2B logistics analytics platform (NEXUS Logistics) engineered to handle high data volumes at peak speed with React 19, Vite, TanStack Query, and TanStack Virtual — uniting shipment KPIs, status charts, end-to-end tracking timelines, and a 10,000-record virtualized table synced to the URL. In its full-stack v2 evolution on branch feat/v2-elysia-kanban, the project adds a modular S.O.L.I.D backend in Bun + Elysia + Drizzle SQLite (api/), an operational Kanban board, and a Hybrid Domain Gateway on the client.',
        facts: [
          {
            label: 'My role',
            value:
              'Front-end architecture and full-stack v2 evolution (S.O.L.I.D API + Kanban)',
          },
          {
            label: 'Deliverables',
            value:
              'Analytics dashboard, virtualized table, shipment tracking, Kanban board, and Elysia + Drizzle API (feat/v2-elysia-kanban)',
          },
          {
            label: 'Stack',
            value:
              'React 19, TypeScript, Vite, TanStack Query, TanStack Virtual, Recharts, Tailwind CSS 4 + Bun, Elysia 1.3, Drizzle SQLite',
          },
          { label: 'Timeline', value: '2026 · personal project' },
        ],
        problem: {
          title: 'The problem',
          description:
            'Enterprise B2B applications routinely display massive datasets inside data tables. The real challenge is not merely fetching those records, but rendering and filtering them without degrading user experience.',
          points: [
            'UI performance: rendering thousands of rows without locking up the browser DOM.',
            'Shareable state: filters, sorting, and pagination must live in the URL so managers can share exact operational views.',
            'Cache management: avoiding redundant server fetches without littering components with useEffect and useState.',
          ],
        },
        decisions: [
          {
            choice: 'Vite (SPA) instead of Next.js (SSR/SSG)',
            why: 'Authenticated internal dashboards do not benefit from public SEO. A SPA delivers ultra-fast client navigation and instant view transitions without server round-trips.',
            pros: [
              'Smaller bundle footprint and near-instant dev/build startup',
              'Zero Node.js runtime cost: deployable to any static CDN',
            ],
            cons: [
              'Initial Time to Interactive can grow if bundle splitting is neglected',
              'Foregoes React Server Components',
            ],
          },
          {
            choice: 'TanStack Query instead of Redux or Zustand',
            why: 'Most of what teams traditionally stored in global state was actually async server state. Redux and Zustand excel at client state (theme, modals) but require heavy boilerplate for API caching.',
            pros: [
              'Automatic caching by queryKey plus smart refetching on focus and reconnect',
              'Built-in isLoading and isFetching lifecycles without manual flags',
            ],
            cons: [
              'Initial learning curve around staleTime and cache invalidation mental models',
            ],
          },
          {
            choice: 'TanStack Virtual for table row virtualization',
            why: 'Rendering hundreds of table rows with multiple cells per page inflates the DOM tree and slows down browser paint cycles.',
            pros: [
              'Renders only visible viewport rows plus a small overscan buffer',
              'Constant memory footprint whether browsing 100 or 100,000 records',
            ],
            cons: [
              'Breaks native browser Cmd/Ctrl+F search on offscreen rows, making dedicated search essential',
            ],
          },
        ],
        challenges: [
          {
            title: 'Synchronizing async table state with the URL',
            challenge:
              'Controlling table filters via local useState meant links could not be bookmarked: refreshing always reset users back to page 1.',
            solution:
              'Adopted react-router-dom useSearchParams as the single source of truth. Filters read from and write directly to the URL, the table reacts naturally to route changes, and views can be bookmarked or shared across teams.',
          },
          {
            title: 'Preventing render and network storms on text search',
            challenge:
              'Updating the URL on every keystroke fired immediate refetches, stacking redundant network requests.',
            solution:
              'Added a 500ms debounce layer: local input state stays responsive on every keystroke and commits to URL query params only after typing pauses, cutting network chatter dramatically.',
          },
          {
            title: 'Dynamic server-side sorting',
            challenge:
              'Sorting on the client would only reorder the current page slice rather than all 10,000 shipments.',
            solution:
              'Clicking column headers injects sortField and sortOrder into the URL. The API sorts the entire dataset prior to pagination so top values reflect the whole database, while React Query caches each sort key automatically.',
          },
        ],
        repositoryBranch: {
          name: 'feat/v2-elysia-kanban',
          url: 'https://github.com/eleazar-nascimento/b2b-dashboard/tree/feat/v2-elysia-kanban',
          buttonLabel: 'Backend branch: feat/v2-elysia-kanban',
          title: 'Full-Stack Evolution · Bun + Elysia + Drizzle API & Kanban Board',
          subtitle:
            'Modular S.O.L.I.D backend in api/ (nexus-logistics-api), 10,000-row SQLite database, and Hybrid Gateway on the client',
          description:
            'On the dedicated feat/v2-elysia-kanban branch, I evolved the dashboard into a complete full-stack platform by building nexus-logistics-api with Bun, Elysia 1.3, and Drizzle ORM over SQLite (WAL mode), while expanding the web client with an operational Kanban board, dedicated Recharts analytics module, and GitHub Actions CI/CD.',
          highlights: [
            {
              title: 'Modular S.O.L.I.D Backend (Bun + Elysia + Drizzle SQLite)',
              description:
                'Structured into 4 decoupled domain modules under api/src/modules/ (shipments, tracking, notifications, and analytics), each split across contract, repository, and service layers with domain error handlers, a deterministic 10,000-shipment SQLite seeder, Biome, and bun test suites.',
            },
            {
              title: 'Hybrid Logistics Gateway & Dependency Inversion',
              description:
                'The web layer consumes pure domain interfaces (logistics.contracts.ts) through hybridLogisticsGateway.ts: connecting seamlessly to the live Elysia API when running locally/self-hosted while falling back transparently to the deterministic dataset on static Vercel deployments.',
            },
            {
              title: 'Operational Kanban View, Recharts Analytics & CI/CD',
              description:
                'Introduces KanbanBoard.tsx for stage-based shipment management, AnalyticsDashboard.tsx with Sidebar.tsx navigation, front-end SOLID unit tests, and an automated GitHub Actions pipeline.',
            },
          ],
        },
        metrics: {
          title: 'Performance targets',
          note: 'Target benchmarks used to validate the architectural choices.',
          items: [
            {
              label: 'Lighthouse · Performance',
              value: '98+',
              detail: 'Vite code splitting paired with a lean virtualized DOM',
            },
            {
              label: 'Lighthouse · Accessibility',
              value: '100',
              detail: 'Semantic markup and full keyboard navigation across the table',
            },
            {
              label: 'Lighthouse · Best Practices',
              value: '100',
              detail: 'Zero console errors and up-to-date dependencies',
            },
            {
              label: 'Table records',
              value: '10,000',
              detail: 'Constant memory footprint regardless of dataset size',
            },
          ],
        },
      },
    },
    {
      slug: 'smart-fit-buscador-de-unidades',
      name: 'Smart Fit · Gym Location Finder',
      tagline: 'Gym finder resolving free-text opening-hour rules on the client',
      description:
        'Location finder across 112 Smart Fit gyms powered by a static JSON feed: filter by workout shift (morning, afternoon, evening), toggle closed locations, and inspect each gym’s amenities (mask policy, water fountain, locker rooms) via clear iconography. The core engineering lives in the schedule parser: because the API returns hours as unstructured free text, a pure parsing layer normalizes strings into comparable time intervals before any filter runs.',
      image: '/images/smart-fit.png',
      tech: [
        'Next.js',
        'TypeScript',
        'SWR',
        'Tailwind CSS',
        'Radix UI',
        'NextUI',
        'Framer Motion',
      ],
      repo: 'https://github.com/eleazar-nascimento/smart-fit-test',
      demo: 'https://smart-fit-test.vercel.app',
      year: '2024',
      caseStudy: {
        eyebrow: 'CASE STUDY',
        title: 'Smart Fit · Gym Location Finder',
        subtitle:
          'Free-text schedule rules transformed into instant client-side filtering',
        intro:
          'Born out of a technical challenge and featured here for what makes it architecturally interesting: it is not about rendering a JSON list, it is about modeling messy free-text business hours cleanly while delivering an instant, accessible UI. The page lists network locations, filters by workout shift and operating status, and displays facility status icons.',
        facts: [
          {
            label: 'My role',
            value: 'Front-end architecture and development from scratch',
          },
          {
            label: 'Deliverables',
            value:
              'Location search, cross-filters, results carousel, and facility legend',
          },
          {
            label: 'Stack',
            value:
              'Next.js 14 (App Router), TypeScript, SWR, Tailwind CSS, Radix UI, NextUI, Framer Motion, Embla Carousel',
          },
          { label: 'Timeline', value: '2024 · originated as a technical challenge' },
        ],
        problem: {
          title: 'The problem',
          description:
            'The brief called for a Smart Fit location finder consuming a static JSON endpoint. The real challenge was handling irregular schedule strings and intersecting client-side filters without sacrificing speed or accessibility.',
          points: [
            'Schedules arrive as unstructured strings: "06h às 22h", "06h30 às 08h30", "16h às 00h", mixed with non-interval labels such as "Fechada" (Closed).',
            'Determining whether a gym is currently open depends on the user’s local clock rather than server time.',
            'Intersecting filters (workout shift combined with showing/hiding closed gyms) must respond instantaneously on click.',
          ],
        },
        decisions: [
          {
            choice: 'Next.js (App Router) instead of Vite (SPA)',
            why: 'Even though filtering happens client-side, React Server Components pre-render the page shell (header, footer, layout) for a faster First Contentful Paint. Only the interactive form and results list opt into "use client".',
            pros: [
              'Faster FCP with the structural shell arriving ready from the server',
              'SEO-ready foundation if location pages become indexable routes',
            ],
            cons: [
              'More involved hosting model than a plain static S3 bundle',
              'Server/client component boundaries must be designed deliberately',
            ],
          },
          {
            choice: 'SWR instead of Redux or Zustand',
            why: 'The primary dataset is external server state (locations.json). Redux would add ceremony, and Zustand targets client state rather than request caching. SWR provides caching, loading/error states, and stale-while-revalidate out of the box.',
            pros: [
              'Built-in request caching and revalidation with zero sync useEffects',
              'Ready-made isLoading and isError states in a 15-line data hook',
            ],
            cons: [
              'Filter criteria still need their own lightweight state layer, solved via Context + useMemo',
            ],
          },
          {
            choice: 'Tailwind CSS paired with Radix UI and NextUI',
            why: 'Tailwind eliminates unintended global CSS leaks and speeds up styling, while Radix-based primitives provide WAI-ARIA keyboard semantics out of the box and Framer Motion polishes transitions.',
            pros: [
              'Full keyboard and ARIA radio-group accessibility without reinventing primitives',
              'Component-scoped styling with zero CSS bleed',
            ],
            cons: [
              'Combining multiple UI packages increases bundle weight and maintenance surface',
            ],
          },
        ],
        challenges: [
          {
            title: 'Parsing unstructured free-text opening hours',
            challenge:
              'The API returns schedules as raw strings like "06h às 22h", "06h30 às 08h30", "16h às 00h", alongside non-time strings like "Fechada" or cleaning notices. Comparing those against a user’s chosen shift required normalizing everything first.',
            solution:
              'Isolated a pure parser converting strings into minutes since midnight and returning null whenever text is not a valid range, ensuring dirty data never reaches filter logic. Midnight closing ("16h às 00h") became an explicit rule (end <= start means 1440 minutes), turning shift matching into a clean interval intersection check.',
          },
          {
            title: 'Cross-filtering without recalculating on unrelated renders',
            challenge:
              'Toggling shift radios or the closed-locations checkbox risked recalculating the entire dataset on every render.',
            solution:
              'Extracted filtering into a pure function outside React and memoized the visible list via useMemo keyed strictly on locations and active filters. Memoizing the Context value prevents child re-renders from cascading, keeping clicks instantaneous.',
          },
          {
            title: 'Avoiding hydration mismatches on local-time checks',
            challenge:
              'Because App Router pre-renders HTML on the server, calling new Date().getHours() during initial render breaks whenever the client timezone differs from the server, triggering React hydration mismatches.',
            solution:
              'Deferred all local-clock evaluations strictly until client hydration completes, aligning server HTML with initial browser render across every timezone.',
          },
        ],
        metrics: {
          title: 'Quality targets',
          note: 'Benchmarks that guided the technical implementation.',
          items: [
            {
              label: 'Lighthouse · Performance',
              value: '90+',
              detail: 'next/font prevents layout shift across Core Web Vitals',
            },
            {
              label: 'Locations processed',
              value: '112',
              detail: 'Cross-filtering resolved instantaneously on the client',
            },
            {
              label: 'Isolated business logic',
              value: '100%',
              detail: 'Schedule parser and filters written as pure functions',
            },
          ],
        },
      },
    },
    {
      slug: 'quiz-estilo-de-apego',
      name: 'Attachment Style Quiz',
      tagline: 'Interactive quiz revealing how you connect in relationships',
      description:
        'Interactive web app that identifies the user’s attachment style — secure, anxious, avoidant, or disorganized — grounded in Bowlby and Ainsworth’s Attachment Theory, delivering a personalized breakdown of strengths and growth paths. Features a glassmorphism UI, Portuguese and English support, and business logic isolated into dedicated custom hooks (useQuizLogic, useQuizData, and useLocalization).',
      image: '/images/quiz-app.png',
      tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'i18n'],
      repo: 'https://github.com/eleazar-nascimento/quiz-app',
      demo: 'https://quiz-app-chi-drab-27.vercel.app',
      featured: true,
      year: '2025',
      caseStudy: {
        eyebrow: 'CASE STUDY',
        title: 'Attachment Style Quiz',
        subtitle:
          'Multidimensional weighted scoring engine and zero-dependency internationalization',
        intro:
          'Interactive psychological questionnaire based on John Bowlby and Mary Ainsworth’s Attachment Theory to identify a user’s relational profile across four dimensions: secure, anxious, avoidant, and disorganized. Beyond crafting a welcoming visual flow, the engineering goal was decoupling weighted scoring, state transitions, and localization into pure hooks so UI components stay lean and predictable.',
        facts: [
          {
            label: 'My role',
            value: 'Architecture, UI design, and front-end development',
          },
          {
            label: 'Deliverables',
            value:
              'End-to-end quiz flow, weighted scoring engine, i18n (pt-BR/en-US), and diagnostic report',
          },
          {
            label: 'Stack',
            value:
              'React 19, TypeScript, Vite, Tailwind CSS 4, Lucide Icons, Custom Hooks',
          },
          { label: 'Timeline', value: '2025 · personal project' },
        ],
        problem: {
          title: 'The problem',
          description:
            'The goal was building a guided self-discovery flow with clear progress feedback and an insightful result breakdown. The technical challenge lay in modeling nuanced psychological scoring and coordinating animated transitions without tangling business logic inside JSX.',
          points: [
            'Answers are not binary ("right or wrong"): a single answer choice can add primary weight to one attachment style and secondary weight to another.',
            'Animated question transitions open a window for rapid double-clicks that could skip steps or corrupt final scores.',
            'The interface needed to adapt automatically to the user’s browser language (pt-BR or en-US) without bloating the bundle with heavy i18n libraries.',
          ],
        },
        decisions: [
          {
            choice: 'Vite (SPA) instead of Next.js (SSR/SSG)',
            why: 'An interactive quiz runs entirely on the client through instant transitions from welcome screen to questions to results. Vite delivers a tiny bundle, instant HMR, and zero hydration overhead.',
            pros: [
              'Zero latency between quiz steps, running completely in memory',
              'Simple static deployment on CDN/Vercel with zero server cost',
            ],
            cons: [
              'Foregoes Server Components and dynamic server-rendered pages',
              'Requires watching bundle size as translation dictionaries grow',
            ],
          },
          {
            choice: 'Specialized Custom Hooks instead of Redux or Zustand',
            why: 'Introducing a global store for a linear quiz flow would be overengineering. Instead, responsibilities split cleanly across three hooks: useQuizLogic (state machine and scoring), useQuizData (questions, weights, profiles), and useLocalization (language).',
            pros: [
              'Visual components receive ready-to-render props and callbacks with zero scattered rules',
              'Easy to unit-test and fine-tune answer weights without touching UI components',
            ],
            cons: [
              'Sharing state across distant routes later would require lifting state to Context or a store',
            ],
          },
          {
            choice: 'Tailwind CSS 4 and Glassmorphism in bespoke primitives',
            why: 'A psychology and self-reflection product calls for a calm, welcoming aesthetic. Using Tailwind v4, I built custom primitives (ActionButton, OptionButton, ProgressBar) with backdrop-blur, translucent gradients, and micro-interactions purely in utility CSS.',
            pros: [
              'Minimal final CSS payload and cohesive styling across welcome, questions, and results',
              'Full control over transition animations without external UI kit lock-in',
            ],
            cons: [
              'Backdrop-blur effects must be used judiciously to keep frame rates smooth on budget phones',
            ],
          },
        ],
        challenges: [
          {
            title: 'Weighted multidimensional scoring engine',
            challenge:
              'In an Attachment Theory assessment, a single behavioral response can reflect traits from multiple profiles simultaneously (for instance, 3 points toward avoidant and 2 toward disorganized). A naive single-bucket counter would miss that nuance.',
            solution:
              'Modeled every answer option with a 4-dimension weight vector ({ secure, anxious, avoidant, fearful }). At completion, useQuizLogic reduces the answer matrix in a single deterministic O(N) pass to resolve the dominant profile, allowing psychological calibration purely in data.',
          },
          {
            title: 'Zero-dependency internationalization (i18n) with fallback',
            challenge:
              'Full-blown i18n frameworks add disproportionate bundle weight when an app only needs browser locale detection and direct key lookup between Portuguese and English.',
            solution:
              'Built useLocalization on top of navigator.languages: it attempts an exact match (e.g., pt-BR), falls back to language prefix matching (e.g., en-GB -> en-US), and safely defaults to pt-BR if any key is missing — delivering instant bilingual support with 0 KB of external dependencies.',
          },
          {
            title: 'Transition synchronization and double-click locking',
            challenge:
              'Between questions there is a 300ms exit/enter animation window during which rapid repeated taps advanced the question index multiple times and skewed scores.',
            solution:
              'Coupled a reactive isAnimating lock directly to the transition lifecycle inside useQuizLogic, disabling option buttons as soon as an answer registers until the next question finishes animating in.',
          },
        ],
        metrics: {
          title: 'Quality targets',
          note: 'Benchmarks guiding the project’s technical design.',
          items: [
            {
              label: 'Lighthouse · Performance',
              value: '90+',
              detail: 'Lean Vite bundle with zero render-blocking resources',
            },
            {
              label: 'i18n dependencies',
              value: '0 KB',
              detail: 'Locale detection and fallback built on native Web APIs',
            },
            {
              label: 'Evaluated dimensions',
              value: '4',
              detail:
                'Combined weights across secure, anxious, avoidant, and disorganized',
            },
            {
              label: 'Isolated business logic',
              value: '100%',
              detail: 'State, data, and translations decoupled into 3 pure hooks',
            },
          ],
        },
      },
    },
    {
      slug: 'moveit',
      name: 'move.it',
      tagline: 'Gamified Pomodoro timer for people who spend all day at a computer',
      description:
        'Productivity web app combining the Pomodoro technique with RPG-style leveling: every 20-minute focus cycle unlocks a short body stretch or eye-care challenge that awards XP and levels up the user. Built with isolated React Contexts, cookie-backed SSR persistence so progress never flashes or resets, and native browser notifications with audio cues.',
      image: '/images/moveit.png',
      tech: ['React', 'Next.js', 'TypeScript', 'Context API', 'CSS Modules'],
      repo: 'https://github.com/eleazar-nascimento/moveit-next',
      demo: 'https://moveit-next-two-amber.vercel.app',
      year: '2021',
      caseStudy: {
        eyebrow: 'CASE STUDY',
        title: 'move.it · Gamified Pomodoro',
        subtitle:
          'Focus cycles with RPG progression, isolated React Contexts, and server-hydrated sessions',
        intro:
          'Web application blending the Pomodoro technique with RPG progression mechanics to combat sedentary habits and eye strain for people working long hours at a desk. After every completed focus block, users unlock a short physical or visual exercise, earn experience points (XP) along a quadratic progression curve, and level up with state persisted seamlessly via SSR.',
        facts: [
          {
            label: 'My role',
            value: 'Front-end architecture and development',
          },
          {
            label: 'Deliverables',
            value:
              'Pomodoro timer, XP & leveling engine, native OS notifications, and SSR persistence',
          },
          {
            label: 'Stack',
            value:
              'Next.js (Pages Router / SSR), React, TypeScript, Context API, js-cookie, CSS Modules',
          },
          { label: 'Timeline', value: '2021 · evolved from Rocketseat NLW' },
        ],
        problem: {
          title: 'The problem',
          description:
            'Traditional Pomodoro timers ring when focus ends, but neither suggest healthy break actions nor create immediate reward loops for ergonomic habits. Technically, turning that loop into a browser game introduces clear state and rendering challenges.',
          points: [
            'Persisting level and XP without flashing stale initial content (Level 1 / 0 XP) on first page load.',
            'Ticking the countdown every second without forcing re-renders across the user profile, XP bar, and challenge card.',
            'Alerting the user when a focus cycle ends even while they are working in another browser tab or code editor.',
          ],
        },
        decisions: [
          {
            choice: 'HTTP Cookies + Next.js SSR instead of localStorage',
            why: 'Storing progress in localStorage would leave the Next.js server blind on the initial request, rendering a zeroed-out UI until client hydration. Using js-cookie with getServerSideProps delivers server HTML already populated with the user’s real level and XP.',
            pros: [
              'Zero layout shift or flash of stale Level 1 state on page load',
              'Immediate parity between server-rendered HTML and hydrated client state',
            ],
            cons: [
              'Requires per-request SSR instead of 100% static generation',
              '4 KB cookie size cap, suitable strictly for lightweight progress metadata',
            ],
          },
          {
            choice: 'Two isolated Contexts instead of a single global store',
            why: 'The countdown mutates every second. Keeping timer ticks inside the same Context as the profile and XP bar would re-render the entire component tree every second. Splitting into ChallengesContext (gamification) and CountdownContext (timer) isolates updates cleanly.',
            pros: [
              'Only the timer digits and control button re-render on each 1-second tick',
              'Clean boundary between gamification rules and countdown mechanics',
            ],
            cons: [
              'Requires coordinating cross-context triggers when the timer hits zero',
            ],
          },
          {
            choice: 'CSS Modules with fluid rem scaling',
            why: 'To keep the bundle lean without runtime CSS-in-JS overhead, I used Next.js built-in CSS Modules paired with global CSS variables and responsive root font scaling (16px desktop, 15px tablet, 14px mobile).',
            pros: [
              'Build-time class scoping with zero client-side JavaScript styling cost',
              'The entire UI scales proportionally simply by adjusting root font-size via media queries',
            ],
            cons: [
              'Dynamic visual states require manual class composition inside components',
            ],
          },
        ],
        challenges: [
          {
            title: 'Quadratic progression curve and XP carry-over',
            challenge:
              'In a leveling system, advancing levels cannot have a flat cost nor discard leftover points when a completed challenge awards more XP than needed to fill the current bar.',
            solution:
              'Modeled each level threshold with an RPG-inspired quadratic formula requiring ((level + 1) * 4)² XP (64 XP at level 1, 144 XP at level 2, and so on). When a completed challenge exceeds the cap, completeChallenge subtracts the current threshold, carries the remainder into the new level, and triggers the level-up modal.',
          },
          {
            title: 'Multimodal background alerts (Web Notifications + Audio)',
            challenge:
              'During a focus block, developers are usually inside their IDE or another tab; a purely visual change on the page would go unnoticed when time expires.',
            solution:
              'Requested Web Notification API permissions on context mount and paired two output channels when the timer reaches zero: an HTMLAudioElement chime (/notification.mp3) and a native OS notification displaying the XP reward of the unlocked challenge.',
          },
          {
            title: 'Clean timer cancellation when abandoning a cycle',
            challenge:
              'Countdown ticks use chained setTimeout calls inside useEffect. Clicking "Abandon cycle" without tracking the active timer handle allowed a queued timeout to fire one extra second later and cause side effects.',
            solution:
              'Stored the active timeout handle in a module reference (countdownTimeout) and invoked clearTimeout immediately upon reset, restoring initial state cleanly with zero leaked async callbacks.',
          },
        ],
        metrics: {
          title: 'Quality targets',
          note: 'Technical guarantees and figures from the implementation.',
          items: [
            {
              label: 'Hydration flash',
              value: '0',
              detail:
                'Level, XP, and completed challenges read from cookies via getServerSideProps',
            },
            {
              label: 'Ergonomic catalog',
              value: '12',
              detail:
                '9 body stretches and 3 eye exercises awarding 50 to 140 XP',
            },
            {
              label: 'Isolated contexts',
              value: '2',
              detail:
                '1-second clock ticks isolated from XP bar and profile renders',
            },
            {
              label: 'Leveling curve',
              value: '((L+1)×4)²',
              detail: 'Quadratic RPG progression with automatic XP carry-over',
            },
          ],
        },
      },
    },
  ],

  socials: [
    {
      label: 'GitHub',
      display: 'github.com/eleazar-nascimento',
      href: 'https://github.com/eleazar-nascimento',
      icon: 'Github',
    },
    {
      label: 'LinkedIn',
      display: 'in/eleazar-da-silva-nascimento',
      href: 'https://www.linkedin.com/in/eleazar-da-silva-nascimento-ba033816b',
      icon: 'Linkedin',
    },
    {
      label: 'Email',
      display: 'eleazar.nascimento@gmail.com',
      href: 'mailto:eleazar.nascimento@gmail.com',
      icon: 'Mail',
    },
    {
      label: 'WhatsApp',
      display: '(27) 99733-9162',
      href: 'https://wa.me/5527997339162',
      icon: 'PhoneCall',
    },
  ],
}
