/*
 * Every project on the site. Add one by copying an entry.
 * featured: 1..6 also shows it on the homepage, in that order.
 * caseStudy: false makes the card link straight to links[0] (no case-study page).
 */
import type { Project } from "./types";

export const projects: Project[] = [
  {
    "id": "line-follower",
    "title": "Line Follower Robot",
    "categories": [
      "robotics"
    ],
    "featured": 1,
    "badge": "National Champion · NRC 2026",
    "context": "National Robotics Championship 2026 · IUBAT",
    "role": "Team lead · tuning & test runs",
    "summary": "High-speed PID-controlled line follower that won the national title, finishing 1st of 120 teams",
    "stack": [
      "PID control",
      "IR sensor array",
      "Embedded C++",
      "PWM motor drive"
    ],
    "cover": {
      "src": "/img/lfr-1.webp",
      "alt": "Line follower robot with IR sensor array and yellow wheels"
    },
    "links": [],
    "overview": "A competition line-following robot built to complete unseen tracks — sharp turns, acute angles and long straights — in the shortest possible time. Our team “বর্গীয়_জ” took the Line Follower title at the National Robotics Championship 2026, finishing first of 120 teams.",
    "contributions": [
      "Led the team through build, tuning and competition, splitting work across chassis, electronics and control code.",
      "Ran structured track trials to tune PID gains and speed profiles, logging lap behaviour after every change.",
      "Owned competition-day readiness: pre-run calibration, battery checks and fast fixes between heats."
    ],
    "system": [
      {
        "title": "PID steering",
        "text": "A proportional–integral–derivative loop converts the line-position error into smooth, continuous motor corrections instead of bang-bang steering."
      },
      {
        "title": "Multi-channel IR array",
        "text": "A reflectance sensor array under the nose reads where the line sits beneath the chassis at high resolution."
      },
      {
        "title": "Adaptive speed",
        "text": "Speed rises on straights and drops automatically ahead of sharp curves and acute angles."
      },
      {
        "title": "Auto-calibration",
        "text": "A boot routine sweeps the sensors over the surface to calibrate for the venue's lighting before every run."
      }
    ],
    "results": [
      "Champion, Line Follower segment — National Robotics Championship 2026 (IUBAT).",
      "1st place out of 120 competing teams from across Bangladesh."
    ],
    "gallery": [
      {
        "src": "/img/lfr-1.webp",
        "alt": "Line follower robot, front view",
        "caption": "Final competition build"
      },
      {
        "src": "/img/lfr-2.webp",
        "alt": "Line follower robot, top view",
        "caption": "Top view: sensor array, controller and drive"
      },
      {
        "src": "/img/nrc-2026-ceremony.webp",
        "alt": "Team receiving the NRC 2026 champion award on stage",
        "caption": "Award ceremony, NRC 2026"
      },
      {
        "src": "/img/nrc-2026-award.webp",
        "alt": "Champion crest, prize cheque and certificates",
        "caption": "Champion crest, prize and certificates"
      }
    ]
  },
  {
    "id": "pond-cleaner",
    "title": "Aqua-Guardian",
    "categories": [
      "robotics",
      "ai"
    ],
    "featured": 2,
    "badge": "Client deployment",
    "context": "KFL / Sona Pahar Resort · 2026",
    "role": "Team lead · testing & commissioning",
    "summary": "Autonomous, solar-powered surface-cleaning robot delivered under contract for resort pond maintenance",
    "stack": [
      "ESP32",
      "Raspberry Pi",
      "Camera",
      "Solar power",
      "Paddle-wheel drive"
    ],
    "cover": {
      "src": "/img/aqua-guardian.webp",
      "alt": "Aqua-Guardian floating robot collecting leaves on a pond"
    },
    "links": [],
    "overview": "Aqua-Guardian is a floating robot that patrols a pond on its own, funnels floating debris into an on-board basket, and monitors the water surface. It was delivered as part of a robotics consulting contract with Karnaphuli Fishmeal Limited (KFL) for Sona Pahar Resort in Chattogram.",
    "problem": "Resort ponds collect leaves, plastic and other floating waste every day. Manual cleaning is slow and labour-intensive, and stagnant surface debris encourages mosquito breeding.",
    "contributions": [
      "Led the build team and coordinated mechanical, electronics and software work against the client's requirements.",
      "Planned and ran repeated on-water trial runs, verifying collection performance and stability under changing surface currents.",
      "Ran pre-run sensor calibration and telemetry checks, and documented mechanical anomalies and motor wear across test sessions.",
      "Handled commissioning and hand-over to the client site."
    ],
    "system": [
      {
        "title": "Autonomous patrol",
        "text": "Navigates the pond surface on its own, targeting floating waste and monitoring conditions such as mosquito-larvae presence."
      },
      {
        "title": "Debris path",
        "text": "Two forward guide arms funnel bottles and foliage onto a mesh conveyor that lifts it into a flow-through collector basket."
      },
      {
        "title": "Compute & sensing",
        "text": "Raspberry Pi with a camera for perception, ESP32 for real-time actuator and sensor control."
      },
      {
        "title": "Power & stability",
        "text": "Top-deck solar panel and 12 V batteries drive dual paddle wheels; lateral pontoons keep it level even with a full, waterlogged basket."
      }
    ],
    "results": [
      "Delivered and commissioned for a paying client (KFL / Sona Pahar Resort).",
      "Replaces routine manual skimming of the resort pond."
    ],
    "gallery": [
      {
        "src": "/img/aqua-guardian.webp",
        "alt": "Aqua-Guardian on the water",
        "caption": "Aqua-Guardian collecting surface debris"
      },
      {
        "src": "/img/aqua-guardian-diagram.webp",
        "alt": "Labelled diagram: solar deck, Raspberry Pi, ESP32, camera, batteries, conveyor, basket",
        "caption": "System concept: component layout (approx. 1.5 m hull)"
      }
    ]
  },
  {
    "id": "dumbwaiter",
    "title": "Automated Dumbwaiter",
    "categories": [
      "robotics"
    ],
    "featured": 5,
    "badge": "Client deployment",
    "context": "KFL / Sona Pahar Resort · 2026",
    "role": "Team lead · commissioning & safety testing",
    "summary": "Multi-floor automated lift for moving goods between levels, with mechanical interlocks and fail-safe stops",
    "stack": [
      "Motor & pulley drive",
      "Guide rails",
      "Safety interlocks",
      "3D modelling"
    ],
    "cover": {
      "src": "/img/dumbwaiter.webp",
      "alt": "3D model of the dumbwaiter tower with cabin and guide rails"
    },
    "links": [
      {
        "label": "Interactive 3D model",
        "href": "/bmh/dumbwaiter3D.html",
        "kind": "3d"
      }
    ],
    "overview": "An automated dumbwaiter for vertical transport of goods between floors, with a pass-through workflow so items can be loaded on one side and unloaded on the other. Delivered under the KFL consulting contract for Sona Pahar Resort.",
    "contributions": [
      "Led the project team from structural design review to installation on site.",
      "Ran hardware commissioning and multi-cycle stress testing under continuous operating loads.",
      "Validated mechanical interlocks and the repeatability of fail-safe stops as part of safety-protocol compliance."
    ],
    "system": [
      {
        "title": "Structure",
        "text": "Rigid tower frame in aluminium/steel profiles carrying the cabin, guide rails and drivetrain."
      },
      {
        "title": "Drive",
        "text": "Heavy-duty motor and pulley system, with left and right rails guiding the cabin for smooth travel."
      },
      {
        "title": "Workflow",
        "text": "Pass-through loading across multiple levels (designed for up to six stops)."
      },
      {
        "title": "Key dimensions",
        "text": "Tower 6374 mm high, 1067 × 864 mm footprint; cabin 735 × 833 mm; travel range 1313–4592 mm."
      }
    ],
    "results": [
      "Delivered and commissioned for a paying client.",
      "Interlocks and fail-safe stops verified repeatable under continuous load cycles."
    ],
    "embed": {
      "src": "/bmh/dumbwaiter3D.html",
      "title": "Interactive 3D model of the dumbwaiter"
    },
    "gallery": [
      {
        "src": "/img/dumbwaiter.webp",
        "alt": "Dumbwaiter 3D overview with specifications",
        "caption": "3D model and key specifications"
      }
    ]
  },
  {
    "id": "drone",
    "title": "Autonomous Surveillance Drone",
    "categories": [
      "robotics",
      "ai"
    ],
    "featured": null,
    "badge": null,
    "context": "BUP Robotics Club",
    "role": "Team lead · flight testing",
    "summary": "Campus-security drone with GPS auto-patrol, live video and telemetry, and fire / heat detection",
    "stack": [
      "Flight controller",
      "GPS waypoints",
      "Ground control station",
      "Thermal & IR sensing",
      "FPV video link"
    ],
    "cover": {
      "src": "/img/drone-team.webp",
      "alt": "BUP Robotics Club team holding the surveillance drone outdoors"
    },
    "links": [],
    "overview": "A surveillance drone built from scratch to support campus security and emergency response. It flies pre-planned GPS patrol routes, streams live video and flight data to a ground station, and raises an alert when it detects fire or an unusual heat source.",
    "contributions": [
      "Led the build team and coordinated airframe, avionics and payload integration.",
      "Ran video and telemetry range trials out to a 1.5 km test radius.",
      "Monitored live telemetry during flights, flagging RF interference and gyro drift for the team to fix.",
      "Introduced standard pre-flight and post-flight inspection checklists."
    ],
    "system": [
      {
        "title": "Autonomous patrol",
        "text": "Pre-programmed GPS routes for hands-free perimeter monitoring."
      },
      {
        "title": "Ground control",
        "text": "Telemetry linked to ground-control software for live flight data."
      },
      {
        "title": "Fire & heat detection",
        "text": "IR flame sensors and a thermal camera identify heat anomalies and trigger an alert to security staff."
      },
      {
        "title": "Low-light operation",
        "text": "Night-vision / low-light camera for round-the-clock coverage."
      }
    ],
    "results": [
      "Low-latency video and telemetry verified up to a 1.5 km test radius."
    ],
    "gallery": [
      {
        "src": "/img/drone-team.webp",
        "alt": "Team with the drone",
        "caption": "The team with the finished drone"
      },
      {
        "src": "/img/drone.webp",
        "alt": "Drone on a balcony before a test flight",
        "caption": "Pre-flight check"
      },
      {
        "src": "/img/drone-avionics.webp",
        "alt": "Close-up of flight controller and ESC wiring",
        "caption": "Avionics stack and power wiring"
      }
    ]
  },
  {
    "id": "agrobot",
    "title": "AgroBot",
    "categories": [
      "robotics",
      "ai"
    ],
    "featured": null,
    "badge": "Bangladesh Innovation Fair 2026",
    "context": "Exhibited at Bangladesh Innovation Fair 2026",
    "role": "Team lead · field testing & data collection",
    "summary": "Solar-powered field rover that detects crop disease with a camera and sprays only where it's needed",
    "stack": [
      "Computer vision",
      "Ultrasonic sensing",
      "Spray actuators",
      "Solar power"
    ],
    "cover": {
      "src": "/img/agrobot.webp",
      "alt": "AgroBot rover with solar panel driving through a crop bed"
    },
    "links": [
      {
        "label": "Demo video",
        "href": "/bmh/agrobot.mp4",
        "kind": "video"
      }
    ],
    "overview": "AgroBot monitors crop rows, uses an on-board camera and an AI model to spot plant disease, and sprays pesticide or fertiliser only on the plants that need it, cutting chemical waste. It was exhibited at Bangladesh Innovation Fair 2026.",
    "contributions": [
      "Led the team building the rover and presented it at Bangladesh Innovation Fair 2026.",
      "Ran multi-cycle test runs of the spraying actuators and target detection across different terrain and lighting.",
      "Recorded synchronised sensor telemetry and video logs, keeping the dataset consistently labelled with clean baseline resets between test phases."
    ],
    "system": [
      {
        "title": "Disease detection",
        "text": "Camera module with an AI model for real-time plant-health monitoring."
      },
      {
        "title": "Precision spraying",
        "text": "Targeted nozzles apply treatment only where disease is detected."
      },
      {
        "title": "Navigation",
        "text": "Ultrasonic sensor array for obstacle avoidance between crop rows."
      },
      {
        "title": "Power",
        "text": "Top-mounted solar panel extends time in the field."
      }
    ],
    "results": [
      "Selected for exhibition at Bangladesh Innovation Fair 2026."
    ],
    "video": {
      "src": "/bmh/agrobot.mp4",
      "title": "AgroBot demo"
    },
    "gallery": [
      {
        "src": "/img/agrobot.webp",
        "alt": "AgroBot feature overview",
        "caption": "System overview"
      },
      {
        "src": "/img/agrobot-fair.webp",
        "alt": "Team standing with AgroBot poster at Bangladesh Innovation Fair 2026",
        "caption": "Our stall at Bangladesh Innovation Fair 2026"
      },
      {
        "src": "/img/agrobot-team.webp",
        "alt": "The AgroBot team with the rover at the Bangladesh University of Professionals stall",
        "caption": "The team with AgroBot at the BUP stall"
      }
    ]
  },
  {
    "id": "robo-soccer",
    "title": "Robo-Soccer Robot",
    "categories": [
      "robotics"
    ],
    "featured": null,
    "badge": "Runner-up · NRC 2025",
    "context": "National competitions · 2025",
    "role": "Team lead · driving & testing",
    "summary": "Omni-directional soccer robot that placed in four national competitions in a single season",
    "stack": [
      "Omni-wheel drive",
      "Motor drivers",
      "Kicker mechanism",
      "Chassis kinematics"
    ],
    "cover": {
      "src": "/img/robosoccer-1.webp",
      "alt": "Robo-soccer robot on the competition field"
    },
    "links": [],
    "overview": "A compact, omni-directional robot built for head-to-head robot-soccer matches, where acceleration, turning and ball control decide the game. Over 2025 the team placed in four national competitions.",
    "contributions": [
      "Led the team through four national competitions in one season.",
      "Drove structured practice matches and test runs to tune handling and the kicker between events.",
      "Managed repairs and spares between matches."
    ],
    "system": [
      {
        "title": "Omni-directional drive",
        "text": "Omni-wheels and tuned chassis kinematics for instant lateral movement and rotation."
      },
      {
        "title": "Kicker",
        "text": "Dedicated kicking mechanism for fast, accurate shots."
      },
      {
        "title": "Power train",
        "text": "High-current motor drivers sized for aggressive acceleration."
      }
    ],
    "results": [
      "Runner-up — National Robotics Championship 2025 (BUBT).",
      "Runner-up — MIE ROBOLUTION 1.0 (CUET).",
      "3rd place — RRC 2.0 National Arena (AUST).",
      "4th place — Technocrats V.2."
    ],
    "gallery": [
      {
        "src": "/img/robosoccer-1.webp",
        "alt": "Robot on the field",
        "caption": "Match day"
      },
      {
        "src": "/img/robosoccer-2.webp",
        "alt": "Team at the Technocrats V.2 venue",
        "caption": "Team at Technocrats V.2"
      },
      {
        "src": "/img/robosoccer-pit.webp",
        "alt": "Row of competition robots in the pit area",
        "caption": "Pit area"
      }
    ]
  },
  {
    "id": "axon",
    "title": "AXON Club Operations Platform",
    "categories": [
      "software"
    ],
    "featured": 3,
    "badge": "Live in production",
    "context": "Built for AXON Robotics Club, Dhaka Residential Model College",
    "role": "Full-stack developer",
    "summary": "Event platform with race-condition-safe registration, a form builder and QR ticket check-in — replacing Google Forms",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS v4",
      "Zod"
    ],
    "cover": {
      "src": "/img/axon.webp",
      "alt": "AXON platform landing page: Smarter Club Operations"
    },
    "links": [
      {
        "label": "Live site",
        "href": "https://axon-robotics-club.vercel.app/",
        "kind": "live"
      }
    ],
    "overview": "A full operations platform for a college robotics club: festival directory, event registration, organiser-built registration forms and QR-ticket check-in at the door. It replaced a patchwork of Google Forms and spreadsheets.",
    "problem": "Popular events fill up within minutes. With forms and spreadsheets, the club had no reliable way to enforce seat limits, deadlines or duplicate sign-ups, and no fast way to check people in on the day.",
    "contributions": [
      "Designed and built the full stack: data model, server logic, UI and deployment.",
      "Enforced capacity limits, deadlines and duplicate checks inside database transactions with row locks, so simultaneous sign-ups can't oversell an event.",
      "Built a field-by-field registration-form builder for organisers.",
      "Issued server-rendered SVG QR tickets and an in-browser camera scanner for door check-in.",
      "Wrote hand-rolled JWT authentication (jose + bcryptjs) and shared Zod schemas for validation on both client and server."
    ],
    "system": [
      {
        "title": "Server Components",
        "text": "Next.js App Router keeps every database query on the server; postgres.js tagged-template SQL against Supabase Postgres."
      },
      {
        "title": "Shareable filters",
        "text": "Debounced search with URL-synced filters (category, fee, entry type), so any filtered view survives reloads and can be shared."
      },
      {
        "title": "Live status",
        "text": "Seats-remaining meters and deadline countdowns; festival status (upcoming / live / past) computed per request so it is never stale."
      },
      {
        "title": "Theming & charts",
        "text": "Tailwind v4 with semantic CSS variables for theming; hand-written SVG charts for full rendering control."
      }
    ],
    "results": [
      "Deployed and in use by the club.",
      "TypeScript strict mode with zero type errors across the codebase."
    ],
    "gallery": [
      {
        "src": "/img/axon.webp",
        "alt": "AXON landing page",
        "caption": "Landing page"
      }
    ]
  },
  {
    "id": "maintenance",
    "title": "BUP Maintenance Hub",
    "categories": [
      "software",
      "ai"
    ],
    "featured": 4,
    "badge": "Live",
    "context": "Bangladesh University of Professionals",
    "role": "Full-stack developer",
    "summary": "Campus maintenance ticketing system with role-based dashboards, analytics and a Gemini-powered assistant",
    "stack": [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Gemini API",
      "Chart.js",
      "jsPDF"
    ],
    "cover": {
      "src": "/img/bmh-ui-1.webp",
      "alt": "BUP Maintenance Hub dashboard"
    },
    "links": [
      {
        "label": "Live site",
        "href": "https://bup-maintenance-hub.onrender.com",
        "kind": "live"
      }
    ],
    "overview": "A maintenance-management system that digitises the full lifecycle of campus maintenance issues at BUP — from a student reporting a broken fan to a technician closing the job and an administrator reviewing performance.",
    "problem": "Maintenance requests were handled informally, with no central record, no way to track progress, and no data on recurring problems or technician workload.",
    "contributions": [
      "Built the backend API, authentication and data model, and the dashboards for each role.",
      "Implemented registration restricted to BUP email addresses with OTP verification (Nodemailer).",
      "Designed role-based access for students, faculty, technicians, moderators and administrators.",
      "Integrated the Gemini API as a chat assistant that helps users file issues and navigate the system.",
      "Added analytics dashboards (Chart.js) and one-click PDF reports (jsPDF)."
    ],
    "system": [
      {
        "title": "Issue tracking",
        "text": "Multi-field submissions (priority, location, photos via Multer) with live progress and advanced filtering."
      },
      {
        "title": "Admin & technician portals",
        "text": "Admins assign work and review performance; technicians update status and manage schedules."
      },
      {
        "title": "Security",
        "text": "JWT sessions, bcrypt password hashing, OTP-verified university accounts."
      },
      {
        "title": "UX",
        "text": "Responsive layout, persistent dark mode and an integrated campus map."
      }
    ],
    "results": [
      "Deployed and publicly accessible on Render."
    ],
    "gallery": [
      {
        "src": "/img/bmh-ui-1.webp",
        "alt": "Dashboard",
        "caption": "Dashboard"
      },
      {
        "src": "/img/bmh-ui-7.webp",
        "alt": "Issue list view",
        "caption": "Issue tracking"
      },
      {
        "src": "/img/bmh-ui-3.webp",
        "alt": "Analytics view",
        "caption": "Analytics"
      },
      {
        "src": "/img/bmh-ui-4.webp",
        "alt": "Admin view",
        "caption": "Admin portal"
      },
      {
        "src": "/img/bmh-ui-5.webp",
        "alt": "Technician view",
        "caption": "Technician portal"
      },
      {
        "src": "/img/bmh-ui-8.webp",
        "alt": "Report view",
        "caption": "Reports"
      },
      {
        "src": "/img/bmh-ui-2.webp",
        "alt": "Chat assistant",
        "caption": "Gemini chat assistant"
      },
      {
        "src": "/img/bmh-ui-6.webp",
        "alt": "Mobile layout",
        "caption": "Mobile layout"
      }
    ]
  },
  {
    "id": "career-system",
    "title": "AI Career Guidance System",
    "categories": [
      "ai",
      "software"
    ],
    "featured": 6,
    "badge": null,
    "context": "Personal project",
    "role": "Developer",
    "summary": "Résumé optimiser and job-matching engine using an LLM for rewriting and TF-IDF + cosine similarity for ranking",
    "stack": [
      "Python",
      "Gemini API",
      "scikit-learn",
      "TF-IDF",
      "Cosine similarity"
    ],
    "cover": {
      "src": "/img/career-system.webp",
      "alt": "Intelligent Career Guidance web interface"
    },
    "links": [
      {
        "label": "Source code",
        "href": "https://github.com/Imran0604/AI-Career-System",
        "kind": "code"
      }
    ],
    "overview": "A career assistant that rewrites résumé bullet points to industry standard, suggests career paths, and ranks job postings by how well they match a candidate's profile.",
    "contributions": [
      "Built an LLM-powered résumé optimiser (Gemini API) that rewrites bullet points and maps likely career paths from résumé keywords.",
      "Built a recommendation pipeline that vectorises résumés and job descriptions with TF-IDF and ranks matches by cosine similarity.",
      "Exposed the pipeline through a simple web interface."
    ],
    "system": [
      {
        "title": "Generative layer",
        "text": "Prompted LLM rewrites bullet points and suggests roles; outputs are structured for display."
      },
      {
        "title": "Retrieval layer",
        "text": "Classic, explainable IR: TF-IDF vectors and cosine-similarity scores against a job dataset."
      }
    ],
    "results": [],
    "gallery": [
      {
        "src": "/img/career-system.webp",
        "alt": "Career Guidance interface",
        "caption": "Main interface"
      }
    ]
  },
  {
    "id": "phishing-research",
    "title": "Distilled AI Models for Phishing Detection",
    "categories": [
      "ai"
    ],
    "featured": null,
    "badge": "IEEE publication",
    "context": "IEEE QPAIN 2026 · CUET",
    "role": "Co-author (2nd author)",
    "summary": "Research on knowledge-distilled language models that keep phishing-detection accuracy while cutting inference cost",
    "stack": [
      "Knowledge distillation",
      "Transformers",
      "NLP",
      "Python"
    ],
    "cover": null,
    "links": [
      {
        "label": "IEEE Xplore",
        "href": "https://ieeexplore.ieee.org/document/11546424",
        "kind": "paper"
      }
    ],
    "overview": "Large language models detect phishing emails well but are expensive to run. This work applies knowledge distillation to train smaller student models that keep classification accuracy while being cheap enough to deploy at the edge. Published in the proceedings of the IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence and Networking (QPAIN 2026).",
    "contributions": [
      "Developed and evaluated distilled models for phishing-email classification.",
      "Co-authored the paper and presented it at QPAIN 2026, hosted at CUET (Paper ID 2527)."
    ],
    "system": [],
    "results": [
      "Published on IEEE Xplore (document 11546424).",
      "Authors: Nasrat Jahan, Rasheduzzaman Imran, Md. Murad Jahan, Muntasir Hasan Porag, T M Shahriar Sazzad."
    ],
    "gallery": []
  },
  {
    "id": "soil-report",
    "title": "Digital Soil Report Generator",
    "categories": [
      "software"
    ],
    "featured": null,
    "context": "Geotechnical engineering tool",
    "role": "Developer",
    "summary": "Turns raw geotechnical field data into standardised, chart-rich PDF reports",
    "stack": [
      "Node.js",
      "Chart.js",
      "PDF generation"
    ],
    "cover": {
      "src": "/img/soil-report.webp",
      "alt": "Geotechnical dashboard"
    },
    "links": [
      {
        "label": "Source code",
        "href": "https://github.com/Imran0604/Digital-Soil-Investigastion-Report-Generator",
        "kind": "code"
      }
    ],
    "caseStudy": false
  },
  {
    "id": "field-survey",
    "title": "Project Management & Field Survey System",
    "categories": [
      "software"
    ],
    "featured": null,
    "context": "Engineering operations tool",
    "role": "Developer",
    "summary": "Manages engineering projects and records GPS-tagged field survey data",
    "stack": [
      "JavaScript",
      "MongoDB",
      "Geolocation API"
    ],
    "cover": {
      "src": "/img/field-survey.webp",
      "alt": "Project registry dashboard"
    },
    "links": [
      {
        "label": "Source code",
        "href": "https://github.com/Imran0604/Project-Management-Field-Survey-System",
        "kind": "code"
      }
    ],
    "caseStudy": false
  },
  {
    "id": "buprc-site",
    "title": "BUP Robotics Club Website",
    "categories": [
      "software"
    ],
    "featured": null,
    "context": "Official club website",
    "role": "Web developer",
    "summary": "Official website for the BUP Robotics Club: events, team and projects",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "cover": {
      "src": "/img/buprc.webp",
      "alt": "BUP Robotics Club website"
    },
    "links": [
      {
        "label": "Live site",
        "href": "https://buprc.tech/",
        "kind": "live"
      }
    ],
    "caseStudy": false
  },
  {
    "id": "bupps-site",
    "title": "BUP Photography Club Website",
    "categories": [
      "software"
    ],
    "featured": null,
    "context": "Official club website (BUPPS)",
    "role": "Web developer",
    "summary": "Official website for BUPPS: photo anthology, event history and leadership",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "cover": {
      "src": "/img/bupps.webp",
      "alt": "BUP Photography Club website"
    },
    "links": [
      {
        "label": "Live site",
        "href": "https://bupps.netlify.app/",
        "kind": "live"
      }
    ],
    "caseStudy": false
  },
  {
    "id": "durontojatra-site",
    "title": "Team Durontojatra Website",
    "categories": [
      "software"
    ],
    "featured": null,
    "context": "Robotics team website",
    "role": "Web developer",
    "summary": "Website for Team Durontojatra",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "cover": {
      "src": "/img/durontojatra.webp",
      "alt": "Team Durontojatra website"
    },
    "links": [
      {
        "label": "Live site",
        "href": "https://teamdurontojatra.netlify.app/",
        "kind": "live"
      }
    ],
    "caseStudy": false
  },
  {
    "id": "cricket-chatbot",
    "title": "BD Cricket Chatbot",
    "categories": [
      "ai"
    ],
    "featured": null,
    "context": "Personal project",
    "role": "Developer",
    "summary": "NLP chatbot that answers questions about Bangladesh cricket history and statistics",
    "stack": [
      "Python",
      "NLP"
    ],
    "cover": null,
    "links": [
      {
        "label": "Source code",
        "href": "https://github.com/Imran0604/BD_Cricket-Chatbot",
        "kind": "code"
      }
    ],
    "caseStudy": false
  },
  {
    "id": "disk-scheduler",
    "title": "Disk Scheduling Simulator",
    "categories": [
      "software"
    ],
    "featured": null,
    "context": "Operating Systems course project",
    "role": "Developer",
    "summary": "Visual simulator comparing OS disk-scheduling algorithms by head movement",
    "stack": [
      "C++",
      "OS algorithms"
    ],
    "cover": {
      "src": "/img/disk-scheduler.webp",
      "alt": "Disk head movement chart"
    },
    "links": [
      {
        "label": "Source code",
        "href": "https://github.com/Imran0604/Operating-system-mini-project",
        "kind": "code"
      }
    ],
    "caseStudy": false
  }
];
