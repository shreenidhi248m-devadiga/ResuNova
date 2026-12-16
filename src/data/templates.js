export const RESUME_TEMPLATES = [
  {
    id: 'modern-professional',
    name: 'Modern Professional',
    category: 'Most Popular',
    audience: 'Software, Product & Business',
    description:
      'Clean two-tone header with structured experience blocks and crisp visual hierarchy.',
    accentColor: '#268BFF',
    secondaryColor: '#080D2B',
    sample: {
      fullName: 'Aarav Mehta',
      role: 'Product Engineer',
      email: 'aarav.mehta@email.com',
      phone: '+1 (415) 555-0148',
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
      'Timeless single-column typography built for maximum clarity and effortless readability.',
    accentColor: '#080D2B',
    secondaryColor: '#475569',
    sample: {
      fullName: 'Elena Vance',
      role: 'Business Operations Analyst',
      email: 'elena.vance@email.com',
      phone: '+1 (212) 555-0192',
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
      'Editorial sidebar split with a subtle violet accent bar to spotlight portfolio projects and skills.',
    accentColor: '#743BFF',
    secondaryColor: '#268BFF',
    sample: {
      fullName: 'Maya Lin',
      role: 'UI/UX & Brand Designer',
      email: 'maya.lin@email.com',
      phone: '+1 (310) 555-0174',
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
      phone: '+1 (512) 555-0136',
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
];

export const DEFAULT_RESUME_DATA = RESUME_TEMPLATES[0].sample;
