"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import { Project } from "@/data/projects"

export function ProjectCard({ project }: { project: Project }) {
  const primaryUrl = project.githubUrl ?? project.liveUrl

  const openGithub = () => {
    if (!primaryUrl) return
    window.open(primaryUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <Card
      className={`group flex h-full flex-col border-border/80 bg-card/80 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1 ${
        primaryUrl ? "cursor-pointer" : ""
      }`}
      onClick={openGithub}
    >
      <CardHeader className="pb-4">
        <CardTitle className="text-xl leading-tight">{project.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="mt-4 flex gap-2 border-t border-border/60 pt-4">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={buttonVariants({ variant: "outline", size: "sm" })}
            aria-label={`${project.title} on GitHub (opens in new tab)`}
          >
            <Github className="mr-1 h-4 w-4" aria-hidden="true" /> GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={buttonVariants({ variant: "outline", size: "sm" })}
            aria-label={`${project.title} live site (opens in new tab)`}
          >
            <ExternalLink className="mr-1 h-4 w-4" aria-hidden="true" /> Live
          </a>
        )}
      </CardFooter>
    </Card>
  )
}
