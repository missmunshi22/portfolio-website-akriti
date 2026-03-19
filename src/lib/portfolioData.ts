export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  focus: string[];
  problem: string;
  proposed: string[];
  outcome: string[];
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "ibm-app-dev",
    company: "IBM",
    role: "Application Developer",
    start: "Dec 2023",
    end: "Present",
    bullets: [
      "Translate business requirements into technical solutions",
      "Manage end-to-end feature delivery",
      "Work with QA and operations teams",
      "Analyze operational data",
    ],
  },
  {
    id: "iitk-intern",
    company: "IIT Kanpur",
    role: "Project Intern",
    start: "—",
    end: "—",
    bullets: [
      "Built geolocation-based mobile application using Flutter and Google Maps API.",
    ],
  },
  {
    id: "collegetips",
    company: "CollegeTips",
    role: "Marketing Intern",
    start: "—",
    end: "—",
    bullets: [
      "Worked on social media engagement and analytics.",
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "twitter-aarr-r-funnel",
    title: "Twitter AARRR Funnel Analysis",
    summary:
      "AARRR funnel deep dive focused on acquisition, activation, retention, referral, and revenue opportunities.",
    focus: ["Acquisition", "Activation", "Retention", "Referral", "Revenue"],
    problem:
      "User sign-ups were not converting into active engagement consistently, indicating friction across onboarding and content discovery.",
    proposed: [
      "Simplify onboarding with progressive disclosure and clear next steps.",
      "Improve content discovery with intent-based recommendations.",
      "Reduce retention drop-offs by adding lightweight, habit-forming prompts.",
    ],
    outcome: [
      "Clear funnel diagnostics for where conversion breaks down.",
      "A prioritized roadmap aligned to the funnel stage most impacted.",
    ],
    tags: ["Analytics", "Onboarding", "Growth"],
  },
  {
    slug: "weekly-meal-planning-mvp",
    title: "Weekly Meal Planning MVP",
    summary:
      "Research-backed MVP that reduces decision fatigue for busy professionals through a simple weekly planning workflow.",
    focus: ["User research", "MVP definition", "Usability"],
    problem:
      "Professionals experience decision fatigue when planning meals week to week, leading to inconsistent meal preparation and lower satisfaction.",
    proposed: [
      "Design a low-effort meal plan builder that starts from preferences.",
      "Make grocery lists automatic and editable.",
      "Enable fast review and re-planning when schedules change.",
    ],
    outcome: [
      "Sharper problem framing tied to day-to-day behavior.",
      "A minimal workflow optimized for quick weekly decisions.",
    ],
    tags: ["MVP", "User Research", "UX"],
  },
  {
    slug: "uber-reserve-deep-dive",
    title: "Uber Reserve Deep Dive",
    summary:
      "A product analysis on pricing anxiety and reliability for reservation-based trips, with proactive trust-building improvements.",
    focus: ["Reliability", "Pricing clarity", "User trust"],
    problem:
      "Users hesitate to reserve trips due to perceived pricing uncertainty and concerns about ETA reliability.",
    proposed: [
      "Add ETA confidence indicators to set realistic expectations.",
      "Use proactive notifications when pickup timing or pricing conditions shift.",
      "Communicate reliability signals in a lightweight, non-intrusive manner.",
    ],
    outcome: [
      "Improvement opportunities framed around trust and expectation management.",
      "Proposed UX patterns that reduce anxiety before and during booking.",
    ],
    tags: ["Trust", "Notifications", "UX"],
  },
];

