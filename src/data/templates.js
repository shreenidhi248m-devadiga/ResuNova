export const RESUME_TEMPLATES = [
  {
    id: 'modern-professional',
    name: 'Modern Professional',
    category: 'Most Popular',
    audience: 'Software, Product & Business',
    description:
      'Clean two-tone midnight header with structured experience blocks and crisp visual hierarchy.',
    accentColor: '#268BFF',
    secondaryColor: '#080D2B',
    sample: {
      fullName: 'Aarav Mehta',
      role: 'Product Engineer',
      email: 'aarav.mehta@email.com',
      phone: '4155550148',
      location: 'San Francisco, CA',
      links: 'linkedin.com/in/aaravmehta • github.com/aaravm',
      summary:
        'Full-stack product engineer focused on accessible interfaces, design systems, and responsive web applications.',
      experience: [
        {
          title: 'Frontend Developer',
          company: 'Northstar Labs',
          period: '2024 – Present',
          bullets: [
            'Built reusable React and Tailwind component library used across three customer portals.',
            'Collaborated with product designers to streamline onboarding and profile workflows.',
          ],
        },
        {
          title: 'Software Engineering Intern',
          company: 'Clearview Cloud',
          period: '2023 – 2024',
          bullets: [
            'Implemented real-time form validation and responsive dashboard layouts.',
            'Wrote unit and integration tests for core account settings endpoints.',
          ],
        },
      ],
      education: {
        degree: 'B.S. in Computer Science',
        school: 'University of Washington',
        year: '2020 – 2024',
      },
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST APIs', 'Figma'],
      projects: [
        {
          name: 'PulseTrack Habit Studio',
          detail: 'Personal goal tracker with keyboard shortcuts and offline storage.',
        },
      ],
    },
  },
  {
    id: 'minimal-classic',
    name: 'Minimal Classic',
    category: 'ATS Friendly',
    audience: 'Finance, Consulting & Operations',
    description:
      'Refined single-column editorial typography with subtle indigo-blue accents for maximum clarity.',
    accentColor: '#268BFF',
    secondaryColor: '#080D2B',
    sample: {
      fullName: 'Elena Vance',
      role: 'Business Operations Analyst',
      email: 'elena.vance@email.com',
      phone: '2125550192',
      location: 'New York, NY',
      links: 'linkedin.com/in/elenavance',
      summary:
        'Detail-oriented operations analyst experienced in process documentation, financial modeling, and cross-functional reporting.',
      experience: [
        {
          title: 'Operations Analyst',
          company: 'Meridian Partners',
          period: '2024 – Present',
          bullets: [
            'Standardized weekly KPI reporting packs for senior leadership reviews.',
            'Coordinated vendor onboarding checklists across legal and procurement teams.',
          ],
        },
        {
          title: 'Strategy Intern',
          company: 'Harborview Advisory',
          period: 'Summer 2023',
          bullets: [
            'Conducted competitive market research across 12 regional B2B SaaS providers.',
          ],
        },
      ],
      education: {
        degree: 'B.A. in Economics',
        school: 'Boston University',
        year: '2020 – 2024',
      },
      skills: ['Financial Modeling', 'SQL', 'Excel', 'Process Mapping', 'Presentation Design'],
      projects: [
        {
          name: 'Supply Chain Cost Dashboard',
          detail: 'Interactive workbook tracking quarterly fulfillment variances.',
        },
      ],
    },
  },
  {
    id: 'creative-edge',
    name: 'Creative Edge',
    category: 'Design & Media',
    audience: 'UI/UX Designers, Marketers & Creators',
    description:
      'Editorial lavender sidebar split with a violet accent bar to spotlight portfolio projects and skills.',
    accentColor: '#743BFF',
    secondaryColor: '#268BFF',
    sample: {
      fullName: 'Maya Lin',
      role: 'UI/UX & Brand Designer',
      email: 'maya.lin@email.com',
      phone: '3105550174',
      location: 'Los Angeles, CA',
      links: 'mayalin.design • dribbble.com/mayalin',
      summary:
        'Product and brand designer crafting human-centered digital products, responsive design systems, and crisp visual storytelling.',
      experience: [
        {
          title: 'Product Designer',
          company: 'Studio Kinetix',
          period: '2024 – Present',
          bullets: [
            'Led end-to-end redesign of mobile checkout and onboarding flows.',
            'Maintained Figma token library synced directly with engineering teams.',
          ],
        },
        {
          title: 'Visual Design Fellow',
          company: 'Brightframe Collective',
          period: '2023 – 2024',
          bullets: [
            'Created brand guidelines, typography scales, and campaign landing pages.',
          ],
        },
      ],
      education: {
        degree: 'B.F.A. in Communication Design',
        school: 'Parsons School of Design',
        year: '2020 – 2024',
      },
      skills: ['Figma', 'Design Systems', 'Prototyping', 'Brand Identity', 'CSS', 'User Research'],
      projects: [
        {
          name: 'Solstice Audio Player',
          detail: 'Minimalist web audio concept featured in university design showcase.',
        },
      ],
    },
  },
  {
    id: 'fresh-graduate',
    name: 'Fresh Graduate',
    category: 'Students & Freshers',
    audience: 'Graduates, Interns & Entry-Level',
    description:
      'Prioritizes education, academic projects, coursework, and technical skills for emerging talent.',
    accentColor: '#268BFF',
    secondaryColor: '#743BFF',
    sample: {
      fullName: 'Rohan Kulkarni',
      role: 'Computer Science Graduate',
      email: 'rohan.k@email.com',
      phone: '5125550136',
      location: 'Austin, TX',
      links: 'github.com/rohank • linkedin.com/in/rohankulkarni',
      summary:
        'Recent computer science graduate passionate about backend systems, web development, and building practical tools for students.',
      experience: [
        {
          title: 'Undergraduate Teaching Assistant',
          company: 'UT Austin CS Department',
          period: '2023 – 2024',
          bullets: [
            'Hosted weekly lab office hours for 40+ students in Data Structures & Algorithms.',
            'Reviewed student assignments and provided clear debugging guidance.',
          ],
        },
      ],
      education: {
        degree: 'B.S. in Computer Science (Honors)',
        school: 'University of Texas at Austin',
        year: '2021 – 2025',
      },
      skills: ['Python', 'JavaScript', 'React', 'PostgreSQL', 'Git', 'Docker'],
      projects: [
        {
          name: 'CampusStudy Room Finder',
          detail: 'Full-stack web app helping students locate quiet study spaces on campus.',
        },
        {
          name: 'OpenNotes Markdown Sync',
          detail: 'Lightweight note organizer built with React and local browser storage.',
        },
      ],
    },
  },
  {
    id: 'executive-slate',
    name: 'Executive Slate',
    category: 'Executive & Business',
    audience: 'Directors, Leads & Senior Managers',
    description:
      'Prestigious slate header with warm amber trim designed to highlight strategic leadership and measurable ROI.',
    accentColor: '#D97706',
    secondaryColor: '#0F172A',
    sample: {
      fullName: 'Sophia Bennett',
      role: 'Director of Product Strategy',
      email: 'sophia.bennett@email.com',
      phone: '6465550181',
      location: 'Chicago, IL',
      links: 'linkedin.com/in/sophiabennett',
      summary:
        'Product executive with 9+ years leading cross-functional B2B SaaS organizations, driving platform growth, and scaling customer retention.',
      experience: [
        {
          title: 'Director of Product Strategy',
          company: 'Apex Cloud Systems',
          period: '2022 – Present',
          bullets: [
            'Directed roadmap across 4 product squads, growing annual recurring revenue by 38%.',
            'Established quarterly executive KPI reviews and enterprise customer advisory boards.',
          ],
        },
        {
          title: 'Senior Product Manager',
          company: 'Vanguard Digital',
          period: '2019 – 2022',
          bullets: [
            'Launched self-serve analytics suite adopted by 1,200+ mid-market teams.',
          ],
        },
      ],
      education: {
        degree: 'M.B.A. in Strategy & Leadership',
        school: 'Northwestern Kellogg',
        year: '2017 – 2019',
      },
      skills: ['Product Strategy', 'P&L Ownership', 'GTM Planning', 'Executive Alignment', 'OKRs'],
      projects: [
        {
          name: 'Enterprise Tier Transformation',
          detail: 'Restructured pricing and onboarding playbook across EMEA & North America.',
        },
      ],
    },
  },
  {
    id: 'tech-blueprint',
    name: 'Tech Blueprint',
    category: 'Engineering & Tech',
    audience: 'Software, Cloud & DevOps Engineers',
    description:
      'Structured engineering layout with a deep indigo banner, clean technical stack matrix, and project focus.',
    accentColor: '#0EA5E9',
    secondaryColor: '#1E1B4B',
    sample: {
      fullName: 'Ishaan Verma',
      role: 'Senior Backend Engineer',
      email: 'ishaan.verma@email.com',
      phone: '4085550129',
      location: 'Seattle, WA',
      links: 'github.com/ishaanv • ishaan.dev',
      summary:
        'Systems-focused backend engineer specializing in distributed APIs, event-driven pipelines, and resilient cloud infrastructure.',
      experience: [
        {
          title: 'Senior Backend Engineer',
          company: 'CloudScale Grid',
          period: '2023 – Present',
          bullets: [
            'Reduced p99 API latency by 42% through Redis caching and query optimization.',
            'Designed multi-region Kubernetes deployment pipelines with zero-downtime rollouts.',
          ],
        },
        {
          title: 'Software Engineer',
          company: 'DataForge Inc.',
          period: '2021 – 2023',
          bullets: [
            'Built Go microservices processing 18M+ daily telemetry events reliably.',
          ],
        },
      ],
      education: {
        degree: 'B.Tech in Computer Science & Engineering',
        school: 'IIT Roorkee',
        year: '2017 – 2021',
      },
      skills: ['Go', 'TypeScript', 'PostgreSQL', 'Redis', 'Kubernetes', 'AWS'],
      projects: [
        {
          name: 'TraceLite Distributed Tracer',
          detail: 'Open-source lightweight OpenTelemetry collector for Node and Go services.',
        },
      ],
    },
  },
  {
    id: 'emerald-impact',
    name: 'Emerald Impact',
    category: 'Executive & Business',
    audience: 'Product Managers, Growth & Marketing',
    description:
      'Refined deep-teal accent stripe and balanced grid built to make metrics and career milestones stand out.',
    accentColor: '#10B981',
    secondaryColor: '#064E3B',
    sample: {
      fullName: 'Nadia Al-Mansoor',
      role: 'Growth Product Manager',
      email: 'nadia.mansoor@email.com',
      phone: '4155550163',
      location: 'San Diego, CA',
      links: 'linkedin.com/in/nadiamansoor',
      summary:
        'Data-driven product manager combining user research, experimentation, and lifecycle optimization to accelerate activation.',
      experience: [
        {
          title: 'Growth Product Manager',
          company: 'Lumina Health',
          period: '2023 – Present',
          bullets: [
            'Increased 14-day onboarding activation from 44% to 67% via guided checklists.',
            'Partnered with design and engineering to launch in-app referral workflows.',
          ],
        },
        {
          title: 'Associate Product Manager',
          company: 'BrightPath Apps',
          period: '2021 – 2023',
          bullets: [
            'Managed A/B testing backlog across web and mobile subscription funnels.',
          ],
        },
      ],
      education: {
        degree: 'B.S. in Management Science',
        school: 'UC San Diego',
        year: '2017 – 2021',
      },
      skills: ['Product Analytics', 'A/B Testing', 'SQL', 'User Research', 'Roadmapping'],
      projects: [
        {
          name: 'Retention Cohort Playbook',
          detail: 'Interactive Amplitude framework adopted by 5 cross-functional growth teams.',
        },
      ],
    },
  },
  {
    id: 'nordic-grid',
    name: 'Nordic Grid',
    category: 'Design & Media',
    audience: 'Product Designers, Writers & Strategists',
    description:
      'Scandinavian-inspired two-column composition pairing crisp experience blocks with a soft-blue right sidebar.',
    accentColor: '#2563EB',
    secondaryColor: '#1E293B',
    sample: {
      fullName: 'Lucas Lindqvist',
      role: 'Design Systems Lead',
      email: 'lucas.l@email.com',
      phone: '6175550114',
      location: 'Boston, MA',
      links: 'lucas.studio • dribbble.com/lucasl',
      summary:
        'Design systems architect bridging brand craft and front-end engineering through accessible tokens, typography, and documentation.',
      experience: [
        {
          title: 'Design Systems Lead',
          company: 'Fjord Digital',
          period: '2023 – Present',
          bullets: [
            'Unified 6 web products under one WCAG-AA compliant Figma & React token system.',
            'Cut UI handoff turnaround by 50% with automated style-dictionary pipelines.',
          ],
        },
        {
          title: 'Senior UI Designer',
          company: 'Copenhagen Interactive',
          period: '2020 – 2023',
          bullets: [
            'Crafted editorial web experiences and modular marketing design kits.',
          ],
        },
      ],
      education: {
        degree: 'B.Des in UI/UX & Product Design',
        school: 'Rhode Island School of Design',
        year: '2016 – 2020',
      },
      skills: ['Design Tokens', 'Figma', 'Accessibility', 'CSS Architecture', 'Storybook'],
      projects: [
        {
          name: 'Aura UI Token Kit',
          detail: 'Open-source light/dark color system downloaded by 4,000+ designers.',
        },
      ],
    },
  },
  {
    id: 'academic-scholar',
    name: 'Academic Scholar',
    category: 'Students & Freshers',
    audience: 'Researchers, Fellows & Grad Applicants',
    description:
      'Scholarly indigo-accented layout spotlighting academic credentials, research projects, and technical depth.',
    accentColor: '#4F46E5',
    secondaryColor: '#1E1B4B',
    sample: {
      fullName: 'Priya Nair',
      role: 'Machine Learning Researcher',
      email: 'priya.nair@email.com',
      phone: '6505550195',
      location: 'Palo Alto, CA',
      links: 'scholar.google.com • github.com/priyanair',
      summary:
        'Graduate researcher in applied NLP and interpretable machine learning, focused on efficient model evaluation and open benchmarks.',
      experience: [
        {
          title: 'Graduate Research Assistant',
          company: 'Stanford Vision & AI Lab',
          period: '2024 – Present',
          bullets: [
            'Co-authored benchmark suite evaluating compact reasoning models across 8 datasets.',
            'Mentored 6 undergraduate fellows on PyTorch experimentation and reproducibility.',
          ],
        },
      ],
      education: {
        degree: 'M.S. in Computer Science',
        school: 'Stanford University',
        year: '2023 – 2025',
      },
      skills: ['PyTorch', 'Python', 'NLP', 'Data Analysis', 'LaTeX', 'Scikit-learn'],
      projects: [
        {
          name: 'EvalBench Open Suite',
          detail: 'Reproducible evaluation harness for lightweight transformer architectures.',
        },
        {
          name: 'PaperDigest Summarizer',
          detail: 'Structured citation explorer for academic literature reviews.',
        },
      ],
    },
  },
  {
    id: 'consultant-brief',
    name: 'Consultant Brief',
    category: 'ATS Friendly',
    audience: 'Consultants, Analysts & Project Leads',
    description:
      'Ultra-scannable single-column brief with navy section rules and crisp impact bullets built for ATS parsers.',
    accentColor: '#1D4ED8',
    secondaryColor: '#0F172A',
    sample: {
      fullName: 'Daniel Okafor',
      role: 'Management Consultant',
      email: 'daniel.okafor@email.com',
      phone: '3125550157',
      location: 'Atlanta, GA',
      links: 'linkedin.com/in/danielokafor',
      summary:
        'Strategy and operations consultant delivering measurable margin improvement, digital transformation, and stakeholder alignment.',
      experience: [
        {
          title: 'Associate Consultant',
          company: 'Beacon Advisory Group',
          period: '2023 – Present',
          bullets: [
            'Delivered $3.4M annualized procurement savings across 3 manufacturing plants.',
            'Built executive scenario models evaluating regional market expansion options.',
          ],
        },
        {
          title: 'Business Analyst',
          company: 'Summit Analytics',
          period: '2021 – 2023',
          bullets: [
            'Automated monthly client profitability decks using SQL and Power BI.',
          ],
        },
      ],
      education: {
        degree: 'B.B.A. in Finance & Strategy',
        school: 'Emory University',
        year: '2017 – 2021',
      },
      skills: ['Strategy', 'Financial Modeling', 'Power BI', 'SQL', 'Executive Decks'],
      projects: [
        {
          name: 'Logistics Turnaround Blueprint',
          detail: 'Reduced regional fulfillment lead time by 19% in Q4 rollout.',
        },
      ],
    },
  },
  {
    id: 'product-studio',
    name: 'Product Studio',
    category: 'Most Popular',
    audience: 'Full-Stack Builders, PMs & Founders',
    description:
      'Vibrant violet-to-blue gradient header badge paired with a clean two-column project and skill showcase.',
    accentColor: '#7C3BFF',
    secondaryColor: '#268BFF',
    sample: {
      fullName: 'Hannah Park',
      role: 'Full-Stack Product Builder',
      email: 'hannah.park@email.com',
      phone: '2065550178',
      location: 'Portland, OR',
      links: 'hannahpark.io • github.com/hannahp',
      summary:
        'Product-minded engineer shipping end-to-end web apps with clean UX, fast APIs, and thoughtful user onboarding.',
      experience: [
        {
          title: 'Lead Frontend Engineer',
          company: 'CanvasFlow',
          period: '2023 – Present',
          bullets: [
            'Architected collaborative workspace editor serving 25,000+ weekly active creators.',
            'Improved Lighthouse performance score from 74 to 98 across core landing routes.',
          ],
        },
        {
          title: 'Software Developer',
          company: 'Cascade Studio',
          period: '2021 – 2023',
          bullets: [
            'Built customer billing portal and real-time webhook status dashboard.',
          ],
        },
      ],
      education: {
        degree: 'B.S. in Software Engineering',
        school: 'Oregon State University',
        year: '2017 – 2021',
      },
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Figma'],
      projects: [
        {
          name: 'LaunchKit UI',
          detail: 'Minimal SaaS component starter kit with accessible keyboard primitives.',
        },
      ],
    },
  },
  {
    id: 'midnight-mono',
    name: 'Midnight Mono',
    category: 'Engineering & Tech',
    audience: 'AI Engineers, Security & Full-Stack',
    description:
      'High-contrast dark-navy sidebar paired with glowing cyan highlights and a sharp white main canvas.',
    accentColor: '#38BDF8',
    secondaryColor: '#091138',
    sample: {
      fullName: 'Ethan Morales',
      role: 'AI & Full-Stack Engineer',
      email: 'ethan.morales@email.com',
      phone: '5125550199',
      location: 'Denver, CO',
      links: 'github.com/ethanm • ethanmorales.dev',
      summary:
        'Full-stack and AI engineer building low-latency developer tools, evaluation pipelines, and crisp web interfaces.',
      experience: [
        {
          title: 'AI Software Engineer',
          company: 'VectorForge',
          period: '2024 – Present',
          bullets: [
            'Shipped semantic code-search pipeline indexing 500k+ files with sub-80ms query latency.',
            'Built streaming React workbench for prompt testing and side-by-side diffs.',
          ],
        },
        {
          title: 'Platform Engineer',
          company: 'CloudPulse',
          period: '2022 – 2024',
          bullets: [
            'Implemented role-based access control and audit logging across tenant APIs.',
          ],
        },
      ],
      education: {
        degree: 'B.S. in Computer Engineering',
        school: 'CU Boulder',
        year: '2018 – 2022',
      },
      skills: ['Python', 'TypeScript', 'React', 'FastAPI', 'Docker', 'Vector Search'],
      projects: [
        {
          name: 'DiffLens Code Reviewer',
          detail: 'Local CLI & web visualizer for structured pull-request walkthroughs.',
        },
      ],
    },
  },
];

export const DEFAULT_RESUME_DATA = RESUME_TEMPLATES[0].sample;
