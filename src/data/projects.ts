export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean
}

export const experience = [
  {
    company: "L3Harris Technologies",
    role: "Associate Software Engineer",
    location: "Palm Bay, FL",
    date: "Aug 2026 - Present",
    highlights: [
      "Software engineer in the Strategic Missions organization (Space & Mission Systems), building software for mission-critical system modeling and data integration.",
      "Joined full-time in August 2026 after graduating from Georgia Tech (B.S. Computer Science, Spring 2026) and completing L3Harris internships in software and FPGA electrical engineering.",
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
