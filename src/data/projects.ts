export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: "api-simulator",
    title: "REST API Simulator & Testing Framework",
    description:
      "Python/Docker REST API simulator for hardware testing at L3Harris. Grew from a 7-person team tool into the testing framework used by 50+ engineers across the Strategic Missions Division; cut test cycles from hours on physical hardware to minutes in CI.",
    tags: ["Python", "Docker", "Flask", "Jenkins"],
    featured: true,
  },
  {
    id: "certifyfpga",
    title: "CertifyFPGA",
    description:
      "AI-assisted FPGA verification workflow for generating requirements traces, HDL, and simulation artifacts.",
    tags: ["Next.js", "FastAPI", "Supabase", "FPGA"],
    liveUrl: "https://ringil.ai/",
    featured: true,
  },
  {
    id: "prerun",
    title: "PreRun",
    description:
      "Metrics-only stock screener: finds small/mid-cap names with P/S under 2x, net cash, and revenue growth on a sideways-to-slowly-rising chart — no news, no hype. Keeps a permanent ledger of every stock that has ever passed: first-flagged date and price, % since flag, and which criterion knocked it out. FastAPI; seeded from live screen runs (11 tickers flagged, 6 currently passing).",
    tags: ["Python", "FastAPI"],
    githubUrl: "https://github.com/mattdworkin/smart-trade-advisor",
    liveUrl: "https://prerun-app.onrender.com",
    featured: true,
  },
  {
    id: "constraint-based-production-scheduler",
    title: "Constraint-Based Production Scheduler",
    description:
      "Production scheduling service built on OR-Tools CP-SAT: layered FastAPI architecture, 10 test files including determinism and infeasibility tests, Dockerized.",
    tags: ["Python", "FastAPI", "OR-Tools", "Docker"],
    githubUrl: "https://github.com/mattdworkin/constraint-based-production-scheduler",
    featured: true,
  },
  {
    id: "poolerz",
    title: "Poolerz",
    description:
      "Award-winning carpool coordination app — 3rd Place at the Georgia Tech Spring 2025 Capstone Expo. Uses DBSCAN clustering to group riders by location and availability, with real deployment on Vercel.",
    tags: ["Next.js", "TypeScript", "MongoDB", "DBSCAN"],
    githubUrl: "https://github.com/tylerrcady/poolerz",
    liveUrl: "https://www.youtube.com/watch?v=pJ6yE6MAZBo",
    featured: true,
  },
  {
    id: "minefield-flyer",
    title: "Minefield Flyer",
    description:
      "A first-person endless flyer in the browser: dodge giant materializing obstacles — a huge chair, a yeti, a mega semiconductor — and chase your high score.",
    tags: ["Three.js", "JavaScript", "WebAudio"],
    liveUrl: "/minefield-flyer/",
    featured: true,
  },
  {
    id: "drone-forge",
    title: "DroneForge",
    description:
      "Generative drone designer: set a top speed, payload, or endurance target and it synthesizes the aircraft — prop size and pitch, motor count, battery chemistry — with REQ-numbered requirements, a priced bill of materials, and a feasibility verdict from buildable today to physics wall.",
    tags: ["JavaScript", "Python", "Kalman Filtering"],
    githubUrl: "https://github.com/mattdworkin/drone-forge",
    liveUrl: "/drone-forge/",
    featured: true,
  },
  {
    id: "training-fox",
    title: "Training Fox",
    description:
      "Fox-themed running plan generator that builds personalized weekly schedules with visual workout distribution and device integration support.",
    tags: ["React", "Material UI", "Chart.js", "Node.js", "Express", "Strava"],
    githubUrl: "https://github.com/mattdworkin/training-app",
    featured: false,
  },
]

export const experience = [
  {
    company: "L3Harris Technologies",
    role: "Associate Software Engineer",
    location: "Palm Bay, FL",
    date: "Aug 2026 - Present",
    highlights: [
      "Software engineer in the Strategic Missions organization (Space & Mission Systems), building high-assurance software for mission-critical systems.",
      "Joined full-time after graduating from Georgia Tech (B.S. Computer Science, Spring 2026) and completing two L3Harris internships.",
    ],
  },
  {
    company: "L3Harris Technologies",
    role: "Software Engineer Intern",
    location: "Palm Bay, FL",
    date: "May 2025 - Aug 2025",
    highlights: [
      "Built Python/Docker REST API simulator that scaled from 7-person team tool to testing framework used by 50+ engineers across Strategic Missions Division.",
      "Early adopter of company's VSCode AI coding tool, documented use cases and limitations that informed deployment strategy for enterprise-wide rollout.",
      "Fixed critical API bugs for production release, standardizing HTTP status codes and parameter handling for Jenkins CI/CD pipeline.",
      "Designed backend validation utilities and internal automation scripts in Python to support mission-system testing workflows.",
    ],
  },
  {
    company: "L3Harris Technologies",
    role: "FPGA Electrical Engineer Intern",
    location: "Palm Bay, FL",
    date: "May 2024 - Aug 2024",
    highlights: [
      "Designed I2C driver with control logic on PYNQ FPGA platform for ruggedized aerospace applications.",
      "Authored 30+ AI/ML enhancement proposals for FPGA and business development workflows; tested AI prompt strategies for internal tools rolled out to 47,000+ employees.",
      "Executed full FPGA development cycle from requirements to bitfile generation using Vivado and Questasim/Modelsim; delivered verified bit reverser design.",
    ],
  },
  {
    company: "Vecima Networks Inc.",
    role: "Software Engineer Intern",
    location: "Duluth, GA",
    date: "May 2023 - Aug 2023",
    highlights: [
      "Built Bash-based I/O throttling tool using Linux cgroups for storage optimization suite, enabling realistic drive-performance simulation across VM and physical clusters for 250+ customers.",
      "Developed Python multithreading utility that improved throughput of Linux diagnostic tools within storage testing framework.",
      "Assembled and optimized server clusters in pre-production test lab; contributed to Python codebases via GitLab code reviews and Agile standups.",
    ],
  },
]
