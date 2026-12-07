export interface NavLink {
  label: string;
  href: string;
}

export interface CaseRound {
  step: string;
  title: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  highlights: string[];
  badge?: string;
}

export interface ExperienceGroup {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  featured?: boolean;
  items: ExperienceItem[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export const siteContent = {
  seo: {
    title: "Samia Jannat | Brand & Digital Marketing",
    description:
      "Portfolio of Samia Jannat — BBA student at Jagannath University, Dacoit of Excellence 3.0 Champion, Campus Ambassador, and Brand & Digital Marketing strategist with 17,000+ videos and 1M+ audience reach.",
    siteUrl: "https://samiajannat.vercel.app",
    ogAlt: "Samia Jannat — Brand & Digital Marketing Portfolio",
  },

  nav: {
    monogram: "SJ",
    brandName: "SAMIA JANNAT",
    links: [
      { label: "Case Study", href: "#case-study" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Credentials", href: "#credentials" },
      { label: "Contact", href: "#contact" },
    ] satisfies NavLink[],
  },

  hero: {
    eyebrow: "Dhaka, Bangladesh • Available for Brand & Marketing Roles",
    firstName: "SAMIA",
    lastName: "JANNAT",
    tagline: "Marketing since class 7. Built for the boardroom.",
    subline:
      "BBA, Jagannath University | Campus Ambassador | Brand & Digital Marketing",
    photoSrc: "/samia-dp.jpg",
    photoAlt: "Portrait of Samia Jannat",
    primaryCta: {
      label: "Download CV",
      href: "/cv.pdf",
    },
    secondaryCta: {
      label: "Let's Talk",
      href: "#contact",
    },
  },

  marqueeBrands: [
    "OPPO",
    "Dabur Bangladesh",
    "Prime NOW",
    "10 Minute School",
    "Hult Prize",
    "STRYKER",
    "Markopolo AI",
  ],

  featuredCase: {
    eyebrow: "Featured Case Competition",
    rankDisplay: "1ST",
    title: "Dacoit of Excellence 3.0: 1st Place",
    subtitle:
      "Inter-university business case competition organised by JnUCC, presented by Sky Buy BD.",
    imageSrc: "/dacoit-champion.jpg",
    imageAlt:
      "Samia Jannat holding the Dacoit of Excellence 3.0 championship trophy and BDT 1,00,000 winner cheque",
    prizeStats: [
      { label: "Prize Pool", value: "BDT 2,35,000" },
      { label: "Champion Prize", value: "BDT 1,00,000" },
    ],
    rounds: [
      {
        step: "01",
        title: "Round 1 — The Case Cracker",
        summary: "Build the strategy",
      },
      {
        step: "02",
        title: "Round 2 — The Creative Con",
        summary: "Create an OVC and communicate the idea",
      },
      {
        step: "03",
        title: "Round 3 — The Last Verdict",
        summary: "Present and defend the strategy",
      },
    ] satisfies CaseRound[],
  },

  experience: {
    eyebrow: "Track Record",
    heading: "Built Across Classrooms, Campuses & 1M+ Feeds",
    intro:
      "From writing promotional copy in class 7 to representing consumer tech, FMCG, and AI brands on campus.",
    groups: [
      {
        id: "ten-minute-school",
        eyebrow: "Flagship Experience",
        title: "10 Minute School",
        description:
          "Four progressive roles across digital marketing, large-scale content promotion, community management, and nationwide ambassador leadership.",
        featured: true,
        items: [
          {
            id: "10ms-project-exec",
            organization: "Robi 10 Minute School Digital Marketing Team",
            role: "Project Executive",
            period: "Jan 2020 – Mar 2022",
            badge: "Digital Marketing",
            highlights: [
              "Wrote promotional captions for 17,000+ educational videos, 900+ smartbooks, and blogs.",
              "Executed campaign copy tailored for high-volume student discovery across digital channels.",
            ],
          },
          {
            id: "10ms-ambassador",
            organization: "10 Minute School",
            role: "Ambassador",
            period: "Sep 2018 – Mar 2022",
            badge: "Top Performer",
            highlights: [
              "Helped reach 1.5M students nationwide through campus and online outreach.",
              "Won Top Performer of Walton ICT Olympiad and Ambassador of the Week.",
              "Collaborated within a 71-member ambassador team and trained 20 new ambassadors.",
            ],
          },
          {
            id: "10ms-junior-contributor",
            organization: "10 Minute School",
            role: "Junior Contributor",
            period: "Apr – Jun 2020",
            highlights: [
              "Managed a 1M-follower Facebook page and community groups.",
              "Handled promotional copywriting and customer relationship management.",
            ],
          },
          {
            id: "10ms-project-member",
            organization: "10 Minute School",
            role: "Project Member",
            period: "Apr – Jul 2019",
            highlights: [
              "Supported campaign coordination and student outreach initiatives.",
            ],
          },
        ],
      },
      {
        id: "brand-representation",
        eyebrow: "Campus Partnerships",
        title: "Brand Representation",
        description:
          "Driving campus visibility, student adoption, and brand affinity for technology, FMCG, and lifestyle brands.",
        items: [
          {
            id: "prime-now",
            organization: "Prime NOW",
            role: "Campus Ambassador",
            period: "Oct 2026 – Present",
            badge: "Active",
            highlights: [
              "Representing Prime NOW on campus and executing student engagement initiatives.",
            ],
          },
          {
            id: "oppo",
            organization: "OPPO",
            role: "Campus Ambassador",
            period: "Aug 2026 – Present",
            badge: "Active",
            highlights: [
              "Leading campus brand activations and product storytelling for OPPO.",
            ],
          },
          {
            id: "dabur",
            organization: "Dabur Bangladesh",
            role: "Campus Star",
            period: "Jun 2026 – Present",
            badge: "Active",
            highlights: [
              "Championing Dabur Bangladesh FMCG campaigns across university touchpoints.",
            ],
          },
          {
            id: "stryker",
            organization: "STRYKER",
            role: "Campus Ambassador",
            period: "Oct 2025 – Nov 2026",
            highlights: [
              "Delivered campus outreach and brand representation for STRYKER.",
            ],
          },
          {
            id: "markopolo",
            organization: "Markopolo AI",
            role: "Campus Influencer",
            period: "Nov 2025 – Feb 2026",
            highlights: [
              "Promoted AI-driven marketing adoption and product awareness among students.",
            ],
          },
        ],
      },
      {
        id: "leadership-campus",
        eyebrow: "Organizations & Strategy",
        title: "Leadership & Campus",
        description:
          "Digital marketing execution, case competition training, and student leadership at Jagannath University and beyond.",
        items: [
          {
            id: "hult-prize",
            organization: "Hult Prize at Jagannath University",
            role: "Associate (Jul 2026 – Present) • Dept. Executive for Digital Marketing (Nov 2025 – Jul 2026)",
            period: "Nov 2025 – Present",
            badge: "Active",
            highlights: [
              "Directed digital marketing campaigns as Department Executive before advancing to Associate.",
            ],
          },
          {
            id: "jnucc",
            organization: "Jagannath University Career Club (JnUCC)",
            role: "Management Trainee",
            period: "Jun 2026 – Present",
            badge: "Active",
            highlights: [
              "Supporting club operations, career initiatives, and event execution.",
            ],
          },
          {
            id: "youth-opportunities",
            organization: "Youth Opportunities",
            role: "Intern",
            period: "Apr – Nov 2026",
            highlights: [
              "Contributed to youth-focused outreach and digital communications.",
            ],
          },
          {
            id: "ais-business-club",
            organization: "AIS Business Club",
            role: "General Member",
            period: "Dec 2025 – Present",
            highlights: [
              "Active member participating in business strategy and case activities.",
            ],
          },
          {
            id: "jnuits",
            organization: "JnUITS",
            role: "General Member",
            period: "Member",
            highlights: [
              "Engaged in Jagannath University IT Society programs and events.",
            ],
          },
          {
            id: "ais-debate",
            organization: "AIS Debate Forum",
            role: "General Member",
            period: "Member",
            highlights: [
              "Sharpening persuasive speaking and structured argumentation.",
            ],
          },
        ],
      },
      {
        id: "writing",
        eyebrow: "Editorial",
        title: "Writing",
        description:
          "Long-form and editorial storytelling built around clarity and audience resonance.",
        items: [
          {
            id: "mind-splash",
            organization: "Mind Splash Magazine",
            role: "Senior Core Writer (Jul 2021 – Feb 2022) • Core Writer (Apr – Jul 2021)",
            period: "Apr 2021 – Feb 2022",
            highlights: [
              "Progressed from Core Writer to Senior Core Writer delivering recurring editorial features.",
            ],
          },
        ],
      },
    ] satisfies ExperienceGroup[],
  },

  skills: [
    "Time Management",
    "Online Marketing",
    "Digital Marketing",
    "Copywriting",
    "Content Creation",
    "Social Media Management",
    "Campaign Execution",
    "Leadership",
  ],

  certifications: [
    {
      title: "Google Analytics for Beginners",
      issuer: "Google",
    },
    {
      title: "The Fundamentals of Digital Marketing",
      issuer: "Google Digital Garage",
    },
    {
      title: "Content Marketing Certified",
      issuer: "Industry Certification",
    },
    {
      title: "Contributorship",
      issuer: "10 Minute School",
    },
    {
      title: "Completing 365 Days with 10 Minute School",
      issuer: "10 Minute School",
    },
  ],

  languages: [
    { name: "Bangla", proficiency: "Full Professional" },
    { name: "English", proficiency: "Professional Working" },
    { name: "Hindi", proficiency: "Limited Working" },
  ] satisfies LanguageItem[],

  education: [
    {
      degree: "Bachelor of Business Administration (BBA)",
      institution: "Jagannath University",
      period: "Undergraduate",
    },
    {
      degree: "Higher Secondary Certificate (HSC), Science",
      institution: "Dhaka City College",
      period: "Jan 2023 – Jun 2024",
    },
    {
      degree: "Secondary School Certificate (SSC), Science",
      institution: "Bangladesh Bank Adarsha High School",
      period: "Completed",
    },
  ] satisfies EducationItem[],

  contact: {
    eyebrow: "Recruiters & Brand Teams",
    headline: "Let's build something loud.",
    subcopy:
      "Open to corporate marketing internships, brand management roles, and high-impact campaign collaborations.",
    email: "samiajannat973@gmail.com",
    linkedin: "https://www.linkedin.com/in/samia-jannat-b50671198/",
    facebook: "https://www.facebook.com/samiajannat06",
    cvHref: "/cv.pdf",
  },

  footer: {
    copyright: "© 2026 Samia Jannat",
  },
} as const;
