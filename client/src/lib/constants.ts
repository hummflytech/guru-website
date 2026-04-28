// CDN Asset URLs
export const ASSETS = {
  logo: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030688223/ZaLbVjRqGpFcwFBJbebJgM/guru-logo_052d94a8.png",
  stressedStudent: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030688223/ZaLbVjRqGpFcwFBJbebJgM/stressed-student_baa71dca.png",
  farmerFamily: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030688223/ZaLbVjRqGpFcwFBJbebJgM/farmer-family_a5bbb36d.png",
  digitalLearning: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030688223/ZaLbVjRqGpFcwFBJbebJgM/digital-learning_48c23ef5.png",
} as const;

// Navigation links
export const NAV_LINKS = [
  { label: "Vision", href: "#vision" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Research", href: "#research" },
  { label: "Products", href: "#products" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Team", href: "#team" },
  { label: "Invest", href: "#financials" },
] as const;

// Products data
export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: "live" | "pilot" | "idea";
  icon: string;
  webLink?: string;
  appStoreLink?: string;
  playStoreLink?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "sms",
    name: "Guru SMS",
    tagline: "School Management System",
    description: "A complete digital backbone for school administration — attendance, grading, scheduling, and parent communication in one platform.",
    status: "live",
    icon: "🏫",
    webLink: "#",
  },
  {
    id: "exit-exam",
    name: "Guru Exit-Exam",
    tagline: "University Exit Exam Prep",
    description: "The only platform mirroring the official MoE blueprint with timed mock exams, real-time analytics, and session persistence.",
    status: "pilot",
    icon: "📝",
    webLink: "#",
    playStoreLink: "#",
  },
  {
    id: "g12-exam",
    name: "Guru G12-Exam",
    tagline: "Grade 12 National Exam Prep",
    description: "Structured preparation for the Grade 12 national examination with subject-specific practice tests and performance tracking.",
    status: "idea",
    icon: "🎓",
  },
  {
    id: "courses",
    name: "Guru Courses",
    tagline: "Digital Learning Lab",
    description: "University and high school courses with interactive digital labs for core concepts — learn by doing, not just reading.",
    status: "idea",
    icon: "📚",
  },
  {
    id: "tutor",
    name: "Guru Tutor",
    tagline: "Personalized Tutoring",
    description: "Connect with qualified tutors for one-on-one sessions tailored to your learning needs and exam preparation goals.",
    status: "idea",
    icon: "👨‍🏫",
  },
  {
    id: "podcast",
    name: "Guru Podcast",
    tagline: "Education Awareness",
    description: "Shaping perspectives for families, students, teachers, and policy makers — driving awareness and systemic change through conversation.",
    status: "idea",
    icon: "🎙️",
  },
];

// Team members
export type TeamMember = {
  name: string;
  role: string;
  initial: string;
};

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Habtamu", role: "CEO & Co-Founder", initial: "H" },
  { name: "Natnael", role: "CTO & Co-Founder", initial: "N" },
  { name: "Ermias", role: "Product Lead", initial: "E" },
  { name: "Gutu", role: "Engineering", initial: "G" },
  { name: "Dawit", role: "Marketing & Growth", initial: "D" },
  { name: "Kaleab", role: "Operations", initial: "K" },
];

// Research data
export const RESEARCH_DATA = {
  title: "Exit Exam Pass Rates by University Type",
  source: "Jinka University Research Report, 2024",
  urban: [
    { college: "Natural & Computational Sciences", passRate: 41.2 },
    { college: "Social Sciences & Humanities", passRate: 31.2 },
    { college: "Business & Economics", passRate: 38.5 },
  ],
  rural: [
    { college: "Natural & Computational Sciences", passRate: 28.7 },
    { college: "Social Sciences & Humanities", passRate: 22.0 },
    { college: "Business & Economics", passRate: 25.3 },
  ],
} as const;

// Financial highlights
export const FINANCIALS = {
  year1: {
    totalUsers: "20,000",
    paidSubscribers: "5,000",
    projectedRevenue: "1.5M+ ETB",
  },
  investmentAsk: "1M ETB",
  allocation: [
    { category: "Product Development", percentage: 35, color: "#0072BC" },
    { category: "Content Creation", percentage: 25, color: "#1a8a5c" },
    { category: "Marketing & Growth", percentage: 20, color: "#39B54A" },
    { category: "Infrastructure", percentage: 10, color: "#5cc4e8" },
    { category: "Operations", percentage: 10, color: "#8dd3c7" },
  ],
} as const;

// Roadmap phases
export const ROADMAP = [
  {
    phase: "Phase 1",
    title: "Foundation",
    period: "2024 – 2025",
    status: "active" as const,
    items: ["School Management System (Live)", "Guru Exit-Exam (Pilot Testing)", "Core team formation"],
  },
  {
    phase: "Phase 2",
    title: "Expansion",
    period: "2025 – 2026",
    status: "upcoming" as const,
    items: ["Guru G12-Exam launch", "Guru Podcast launch", "Mobile app release", "Campus ambassador program"],
  },
  {
    phase: "Phase 3",
    title: "Ecosystem",
    period: "2026 – 2027",
    status: "future" as const,
    items: ["Guru Courses platform", "Guru Tutor marketplace", "Partner API integrations", "East Africa expansion"],
  },
  {
    phase: "Phase 4",
    title: "Pan-Africa",
    period: "2028 – 2034",
    status: "future" as const,
    items: ["Super App unification", "Multi-language support", "Pan-African partnerships", "Continental scale"],
  },
];
