import type { Category, Photo } from "./types";
import { projects } from "./projects";

export const site = {
  name: "Rasheduzzaman Imran",
  fullName: "Md. Rasheduzzaman Imran",
  role: "Robotics & Software Engineer",
  roles: ["Robotics Engineer", "Software Engineer", "AI Engineer"],
  url: "https://ri11.netlify.app",
  email: "rasheduzzamanimran@gmail.com",
  github: "https://github.com/Imran0604",
  linkedin: "https://www.linkedin.com/in/md-rasheduzzaman-imran-8543823a5/",
  availability: "Open to software, AI and robotics engineering roles",
  intro:
    "I build systems that work outside the demo — autonomous robots delivered to industry, full-stack platforms in production, and applied-AI tools. ICE graduate from Bangladesh University of Professionals.",
  description:
    "Robotics & Software Engineer from Bangladesh. National Robotics Championship 2026 winner, IEEE-published co-author, and builder of deployed robots, full-stack web platforms and applied-AI tools.",
  resumes: [
    { label: "Software & AI Engineer", note: "Full-stack, web, applied AI", href: "/cv/Rasheduzzaman_Imran_CV_Software_AI.pdf" },
    { label: "Robotics Engineer", note: "Robotics, embedded, field testing", href: "/cv/Rasheduzzaman_Imran_CV_Robotics.pdf" },
  ],
};

export const categoryLabel: Record<Category, string> = {
  robotics: "Robotics",
  software: "Software",
  ai: "AI / ML",
};

export const proof = [
  { label: "Champion", title: "National Robotics Championship 2026", note: "1st of 120 teams, Line Follower", href: "/projects/line-follower/" },
  { label: "Published", title: "IEEE Xplore, QPAIN 2026", note: "Distilled AI models for phishing detection", href: "https://ieeexplore.ieee.org/document/11546424" },
  { label: "Industry", title: "2 robots delivered to a client", note: "Robotics consultant, KFL / Sona Pahar Resort", href: "/#experience" },
  { label: "Portfolio", title: `${projects.length} projects`, note: "Across robotics, web and AI", href: "/projects/" },
];

export const experience = [
  {
    when: "Apr 2026 — Present",
    tag: "Contract",
    title: "Robotics Engineering Consultant",
    org: "Karnaphuli Fishmeal Limited (KFL) / Sona Pahar Resort · Chattogram",
    orgHref: "https://www.kfl.com.bd/",
    points: [
      "Contracted to deliver two automation systems for the resort: a multi-floor automated dumbwaiter and Aqua-Guardian, an autonomous pond surface-cleaning robot.",
      "Led hardware commissioning, multi-cycle stress testing and safety-protocol compliance, validating mechanical interlocks and fail-safe stop repeatability under continuous operating loads.",
      "Coordinated build teams and handed both systems over to the client site.",
    ],
    tags: ["Industrial automation", "Commissioning", "Safety testing", "Team leadership"],
  },
  {
    when: "Sep 2025 — Jul 2026",
    title: "President",
    org: "BUP Robotics Club · Bangladesh University of Professionals",
    points: [
      "Led the club's executive committee, budget and industry collaborations.",
      "Organised Circuit Clash 1.0, a national robotics competition with teams from across Bangladesh.",
      "Ran technical workshops and mentoring for members; led competition teams to national podium finishes.",
    ],
    tags: ["Leadership", "Event management", "Mentoring"],
  },
  {
    when: "2026",
    title: "Research co-author",
    org: "IEEE QPAIN 2026 · hosted at CUET",
    points: ["Co-authored and presented “Deploying Distilled AI Models for Email Phishing Detection”, published on IEEE Xplore."],
    tags: ["Knowledge distillation", "NLP", "Cybersecurity"],
  },
];

export const publication = {
  title: "Deploying Distilled AI Models for Email Phishing Detection",
  venue: "IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence and Networking (QPAIN 2026)",
  authors: ["N. Jahan", "R. Imran", "M. M. Jahan", "M. H. Porag", "T. M. S. Sazzad"],
  href: "https://ieeexplore.ieee.org/document/11546424",
};

export const awards = [
  { place: "Champion", key: true, title: "National Robotics Championship 2026 — Line Follower", meta: "IUBAT · Nov 2026 · 1st of 120 teams" },
  { place: "Runner-up", title: "National Robotics Championship 2025 — Robo-Soccer", meta: "BUBT · Jul 2025" },
  { place: "Runner-up", title: "MIE ROBOLUTION 1.0 — Robo-Soccer", meta: "CUET · Jul 2025" },
  { place: "3rd place", title: "RRC 2.0 National Arena — Robo-Soccer", meta: "AUST · Aug 2025" },
  { place: "4th place", title: "Technocrats V.2 — Robo-Soccer", meta: "2025" },
  { place: "5th place", title: "Independence Day Programming Contest", meta: "MIST · 2023" },
  { place: "Exhibited", title: "Bangladesh Innovation Fair 2026 — AgroBot", meta: "Precision-agriculture rover" },
];

export const skills = [
  { icon: "cpu", title: "Robotics & embedded", items: ["ESP32", "Arduino", "Raspberry Pi", "Embedded C / C++", "PID control", "PWM motor drivers (L298N, BTS7960)", "Sensor integration", "GPS & telemetry", "Proteus"] },
  { icon: "shield-check", title: "Testing & commissioning", items: ["Hardware commissioning", "Multi-cycle stress testing", "Safety interlock validation", "Pre-/post-flight checklists", "Field trials", "Fault logging", "Test data capture"] },
  { icon: "code", title: "Software & web", items: ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Express", "REST APIs", "JWT auth", "PostgreSQL", "MongoDB", "MySQL", "Tailwind CSS", "C++", "Java"] },
  { icon: "sparkles", title: "AI & data", items: ["Python", "scikit-learn", "pandas", "NumPy", "NLP / TF-IDF", "Knowledge distillation", "LLM APIs (Gemini)", "Prompt engineering"] },
  { icon: "wrench", title: "Tools", items: ["Git & GitHub", "VS Code", "Postman", "Supabase", "Vercel", "Netlify", "Render", "cPanel", "LaTeX", "AI-assisted development"] },
] as const;

export const education = [
  { logo: "/img/logo-bup.webp", school: "Bangladesh University of Professionals", degree: "BSc in Information & Communication Engineering", grade: "CGPA 3.44", when: "2022 — 2026" },
  { logo: "/img/logo-acc.webp", school: "Adamjee Cantonment College", degree: "Higher Secondary Certificate (HSC)", grade: "GPA 5.00", when: "2020" },
  { logo: "/img/logo-acps.webp", school: "Adamjee Cantonment Public School", degree: "Secondary School Certificate (SSC)", grade: "GPA 5.00", when: "2018" },
];

/** Event and team photos shown in the About page gallery. */
export const gallery: (Photo & { w: number; h: number; focus?: string })[] = [
  { src: "/img/nrc-2026-ceremony.webp", alt: "Receiving the National Robotics Championship 2026 champion award on stage", caption: "Champion, NRC 2026", w: 1600, h: 1067 },
  { src: "/img/circuit-clash.webp", alt: "Speaking at the Circuit Clash 1.0 closing ceremony", caption: "Closing ceremony, Circuit Clash 1.0", w: 1400, h: 1865, focus: "center 85%" },
  { src: "/img/agrobot-fair.webp", alt: "Team with the AgroBot poster at Bangladesh Innovation Fair 2026", caption: "Bangladesh Innovation Fair 2026", w: 1200, h: 1200 },
  { src: "/img/agrobot-team.webp", alt: "The AgroBot team with the rover at the Bangladesh University of Professionals stall", caption: "AgroBot team at the BUP stall", w: 1200, h: 1600 },
  { src: "/img/innovation-fair-portrait.webp", alt: "Rasheduzzaman Imran at Bangladesh Innovation Fair 2026", caption: "At Bangladesh Innovation Fair 2026", w: 960, h: 1280, focus: "center 70%" },
  { src: "/img/nrc-2026-award.webp", alt: "Champion crest, prize cheque and certificates from NRC 2026", caption: "NRC 2026 crest and certificates", w: 1400, h: 948 },
  { src: "/img/drone-team.webp", alt: "BUP Robotics Club team with the surveillance drone", caption: "Drone team, BUP Robotics Club", w: 1280, h: 960 },
  { src: "/img/cricket.webp", alt: "Cricket team with tournament trophy", caption: "Tournament win, cricket", w: 1400, h: 1050 },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

/** URL of a project case study. Shared by server and client code. */
export const projectHref = (p: { id: string }) => `/projects/${p.id}/`;
