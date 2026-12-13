'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types/project'
import { FALLBACK_IMAGE } from '../../lib/projects'

interface ProjectCardProps {
  project: Project
  className?: string
  priority?: boolean
}

export function ProjectCard({ project, className = '', priority = false }: ProjectCardProps) {
  const [imgSrc, setImgSrc] = useState(project.thumbnail || FALLBACK_IMAGE)

  return (
    <article
      data-flip-id={project.slug}
      className={`work-card group ${className}`}
    >
      <Link href={`/works/${project.slug}`} className="block focus:outline-none">
        <div className="relative h-[300px] sm:h-[380px] lg:h-[420px] w-full overflow-hidden rounded-[28px] border border-black/[0.08] bg-[#F2F2EE] shadow-[0_18px_50px_rgba(17,17,19,0.05)]">
          <div className="work-card-parallax absolute inset-x-0 -top-[8%] h-[116%] w-full will-change-transform">
            <Image
              src={imgSrc}
              alt={project.title}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, 50vw"
              onError={() => {
                if (imgSrc !== FALLBACK_IMAGE) setImgSrc(FALLBACK_IMAGE)
              }}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          {/* Top Badges */}
          <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between gap-3 pointer-events-none">
            <span className="rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink backdrop-blur-md">
              {project.category}
            </span>
            {project.featured && (
              <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
                Featured
              </span>
            )}
          </div>

          {/* Hover Lime Action Badge */}
          <span
            aria-hidden="true"
            className="absolute right-5 bottom-5 z-10 flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-accent text-ink opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-ink/80 sm:text-[1.75rem]">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-muted">
              {project.description}
            </p>
            {project.technologies.length > 0 && (
              <div className="mt-3.5 flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-white px-3 py-1 text-[11px] font-medium text-ink/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {project.year && (
            <span className="shrink-0 pt-1 font-mono text-xs text-muted tabular-nums">
              {project.year}
            </span>
          )}
        </div>
      </Link>
    </article>
  )
}

export default ProjectCard
