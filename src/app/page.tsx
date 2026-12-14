"use client"

import Link from "next/link"
import { MouseEvent, useEffect } from "react"
import { ArrowRight, ExternalLink, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

type ProjectShowcase = {
  id: string
  title: string
  summary: string
  stack: string[]
  signals: string[]
  links: { label: string; href: string }[]
}

const projectShowcase: ProjectShowcase[] = [
  {
    id: "api-simulator",
    title: "REST API Simulator & Testing Framework",
    summary:
      "Built during my L3Harris software internship: a Python/Docker REST API simulator for hardware testing. Grew from a 7-person team tool into the framework used by 50+ engineers across Strategic Missions; cut test cycles from hours on physical hardware to minutes in CI.",
    stack: ["Python", "Docker", "Flask", "Jenkins CI"],
    signals: ["50+ engineers", "Hours \u2192 minutes test cycles", "Hardware-free testing"],
    links: [{ label: "Case Study", href: "/projects/api-simulator" }],
  },
  {
    id: "ringil",
    title: "Ringil",
    summary: "Building.",
    stack: [],
    signals: [],
    links: [],
  },
  {
    id: "prerun",
    title: "PreRun",
    summary:
      "Metrics-only stock screener: small/mid-cap names with P/S under 2x, net cash, and revenue growth on a sideways-to-slowly-rising chart — no news, no hype. Keeps a permanent ledger of every stock that has ever passed and runs a simulated paper portfolio off the pass list. A separate Names to Review experiment tracks beaten-down names under different rules, in its own portfolio, so it can't contaminate the main screen.",
    stack: ["FastAPI", "Python"],
    signals: ["Metrics-only — no news, no hype", "Permanent pass ledger", "Paper-portfolio simulation"],
    links: [
      { label: "Live App", href: "https://prerun-app.onrender.com" },
      { label: "GitHub", href: "https://github.com/mattdworkin/smart-trade-advisor" },
    ],
  },
  {
    id: "constraint-based-production-scheduler",
    title: "Constraint-Based Production Scheduler",
    summary:
      "Production scheduling service built on OR-Tools CP-SAT: layered FastAPI architecture, 10 test files including determinism and infeasibility tests, Dockerized.",
    stack: ["Python", "FastAPI", "OR-Tools CP-SAT", "Docker"],
    signals: ["Layered architecture", "10 test files", "Determinism + infeasibility tests"],
    links: [
      { label: "GitHub", href: "https://github.com/mattdworkin/constraint-based-production-scheduler" },
    ],
  },
  {
    id: "poolerz",
    title: "Poolerz",
    summary:
      "Award-winning full-stack ride coordination app — 3rd Place at the Georgia Tech Spring 2025 Capstone Expo — with DBSCAN clustering-based rider grouping and practical scheduling workflows.",
    stack: ["Next.js", "TypeScript", "MongoDB", "DBSCAN"],
    signals: ["3rd Place — GT Spring 2025 Capstone Expo", "Geo clustering", "Team capstone build"],
    links: [
      { label: "Team GitHub", href: "https://github.com/tylerrcady/poolerz" },
      { label: "Demo Video", href: "https://www.youtube.com/watch?v=pJ6yE6MAZBo" },
    ],
  },
  {
    id: "minefield-flyer",
    title: "Minefield Flyer",
    summary:
      "A first-person endless flyer in the browser: 30 kinds of junk — toasters, yetis, mega semiconductors — materialize in your lane while the speed never stops climbing. Steering quickens in proportion so dodging stays possible, near misses pay bonus points, and at Section 6 you unlock a railgun. Narrated by a deep voice reflecting on space and time.",
    stack: ["Three.js", "JavaScript", "WebAudio"],
    signals: ["First-person 3D", "Proportional steering", "Railgun + narration"],
    links: [{ label: "Play", href: "/minefield-flyer/" }],
  },
  {
    id: "foxafillian",
    title: "Foxafillian",
    summary:
      "A fantasy math adventure in the browser: solve puzzles across four acts, gather items like the Imaginary Key and Vector Compass, and win back the Crown of Mathematics from the Chaos Theory Dragon. Four endings, 18 puzzles, three difficulties, autosave.",
    stack: ["React", "JavaScript"],
    signals: ["55 scenes · 4 acts", "18 puzzles", "4 endings"],
    links: [],
  },
  {
    id: "drone-forge",
    title: "DroneForge",
    summary:
      "Drone design tool built around real, buyable parts: pick a frame class and it builds from a verified 107-part catalog with bench-measured motor data, or use Explorer mode to size from speed/payload/endurance targets. Measures uploaded STLs (motor hole patterns, CG vs center of thrust), exports STEP plates checked by re-import, and publishes its validation misses against real builds.",
    stack: ["JavaScript", "Momentum-theory solver", "STEP/STL geometry"],
    signals: ["Verified real-parts catalog", "STL measurement + STEP export", "Validation misses published"],
    links: [
      { label: "Website", href: "/drone-forge/" },
      { label: "GitHub", href: "https://github.com/mattdworkin/drone-forge" },
    ],
  },
  {
    id: "kalshi-btc15-tracker",
    title: "Kalshi BTC 15-Minute Tracker",
    summary:
      "Public dashboard for a paper-trading experiment on Kalshi BTC 15-minute markets: records intervals as they happen and runs fixed-$100 entry strategies against observed prices, fees included, to measure whether any of them actually make money. The dashboard is simulation only — public market data, no orders.",
    stack: ["Python", "SQLite", "Kalshi API"],
    signals: ["Live interval recording", "Strategy P&L after fees", "Simulation dashboard"],
    links: [
      { label: "Live Dashboard", href: "https://kalshi-btc15-tracker.onrender.com" },
      { label: "GitHub", href: "https://github.com/mattdworkin/kalshi-btc15-tracker" },
    ],
  },
  {
    id: "job-application-tracker",
    title: "Job Application Tracker",
    summary:
      "Job-posting tracker that watches target companies' boards, surfaces new postings first, and maps sought-after skills against my gaps. React + TypeScript + Supabase.",
    stack: ["React", "TypeScript", "Supabase"],
    signals: ["New postings first", "Skills vs gaps"],
    links: [{ label: "GitHub", href: "https://github.com/mattdworkin/job-application-tracker" }],
  },
]

export default function Home() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    element.style.setProperty("--mx", `${x}%`)
    element.style.setProperty("--my", `${y}%`)
  }

  return (
    <div className="future-stream container max-w-6xl px-4 py-10 md:py-14 mx-auto">
      <section id="home" className="py-12 md:py-20 scroll-mt-24" data-reveal>
        <div className="cell-panel interactive-card p-6 md:p-10" onMouseMove={handlePointerMove}>
          <h1 className="max-w-5xl text-4xl md:text-6xl font-semibold uppercase tracking-[0.04em] leading-tight">
            Matthew Dworkin
          </h1>
          <p className="mt-3 text-lg md:text-xl text-muted-foreground">Associate Software Engineer at L3Harris Technologies — Palm Bay, FL</p>
          <div className="mt-7 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <a
              href="https://github.com/mattdworkin"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/matthew-dworkin"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-link inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a href="/#resume" className="hero-link inline-flex items-center gap-1.5 hover:text-foreground">
              <ExternalLink className="h-4 w-4" />
              Resume
            </a>
            <a
              href="mailto:mtdworkin@gmail.com"
              className="hero-link inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#projects">
              <Button size="lg">
                View Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="projects" className="py-10 border-t border-white/10 scroll-mt-24" data-reveal>
        <div className="mb-7">
          <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-[0.03em]">Featured Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectShowcase.map((project, index) => (
            <article
              key={project.id}
              className="cell-panel interactive-card p-6"
              onMouseMove={handlePointerMove}
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
              <div className="space-y-3 text-sm">
                <p className="text-muted-foreground">{project.summary}</p>
                {project.stack.length > 0 && (
                  <p>
                    <span className="font-semibold text-foreground">Stack: </span>
                    <span className="text-muted-foreground">{project.stack.join(" · ")}</span>
                  </p>
                )}
                {project.signals.length > 0 && (
                  <p>
                    <span className="font-semibold text-foreground">Signals: </span>
                    <span className="text-muted-foreground">{project.signals.join(" • ")}</span>
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                {project.links.map((link) => (
                  <a
                    key={`${project.id}-${link.label}`}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="underline underline-offset-4 hover:no-underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="resume" className="py-10 border-t border-white/10 scroll-mt-24" data-reveal>
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-[0.03em]">Resume</h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Access my full resume details, including project history, experience, and technical skills.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/Matthew%20Dworkin%27s%20Resume%20(6).pdf" target="_blank" rel="noopener noreferrer">
            <Button>Open Resume PDF</Button>
          </a>
        </div>
      </section>

      <section id="contact" className="py-10 border-t border-white/10 scroll-mt-24" data-reveal>
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-[0.03em]">Contact</h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          If you&apos;re hiring for roles where reliability matters and speed still wins, I&apos;d love to talk.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="mailto:mtdworkin@gmail.com">
            <Button>Send Email</Button>
          </a>
          <a href="https://linkedin.com/in/matthew-dworkin" target="_blank" rel="noopener noreferrer">
            <Button variant="outline">Open LinkedIn</Button>
          </a>
        </div>
      </section>
    </div>
  )
}
