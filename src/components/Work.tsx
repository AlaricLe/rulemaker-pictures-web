"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { projectCategories, projects, type Project, type ProjectCategory } from "@/data/projects";
import { Reveal } from "@/components/Reveal";

const easeOutQuart = [0.25, 1, 0.5, 1] as const;

// Bento-style span pattern for a 6-column desktop grid — asymmetric on
// purpose (brand.md permits art direction per section over identical cards).
const spanPattern = [
  "sm:col-span-4 sm:row-span-2",
  "sm:col-span-2",
  "sm:col-span-2",
  "sm:col-span-2",
  "sm:col-span-2",
  "sm:col-span-2",
];

type Filter = "All" | ProjectCategory;

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="work" className="border-t border-ink/10 bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-6 sm:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Reveal variant="blur">
            <h2 className="max-w-xl font-display text-[2.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[3.375rem]">
              Selected work.
            </h2>
          </Reveal>

          <Reveal delay={0.1} y={16}>
            <div className="flex flex-wrap gap-x-6 gap-y-2" role="group" aria-label="Filter by category">
              {(["All", ...projectCategories] as Filter[]).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={filter === category}
                  className={`font-sans text-sm transition-colors duration-200 ${
                    filter === category ? "text-primary" : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-6 sm:auto-rows-[16rem]">
          {filtered.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={(i % 6) * 0.06}
              variant="clip"
              className={spanPattern[i % spanPattern.length]}
            >
              <ProjectCard project={project} onOpen={() => setActiveProject(project)} />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-sm text-muted">No projects in this category yet.</p>
        )}
      </div>

      <Lightbox project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => videoRef.current?.play()}
      onMouseLeave={() => videoRef.current?.pause()}
      className="group relative block h-64 w-full overflow-hidden rounded-sm text-left sm:h-full"
    >
      {project.video ? (
        <video
          ref={videoRef}
          src={project.video}
          muted
          loop
          playsInline
          preload="metadata"
          poster={project.image}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
        />
      ) : (
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5">
        <span className="font-sans text-xs font-medium tracking-[0.08em] text-primary uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {project.category} · {project.year}
        </span>
        <span className="font-display text-xl font-medium text-ink sm:text-2xl">
          {project.title}
        </span>
      </div>

      <span className="absolute right-4 top-4 flex h-9 w-9 -translate-y-1 items-center justify-center rounded-full bg-ink/10 text-ink opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <ExpandIcon />
      </span>
    </button>
  );
}

function Lightbox({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[90vh] w-[min(90vw,64rem)] rounded-md bg-surface-1 p-0 text-ink backdrop:bg-bg/85 backdrop:backdrop-blur-sm"
    >
      {project && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: easeOutQuart }}
        >
          <div className="relative aspect-video w-full">
            {project.video ? (
              <video
                src={project.video}
                controls
                autoPlay
                playsInline
                poster={project.image}
                className="h-full w-full object-cover"
              />
            ) : (
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="90vw"
                className="object-cover"
              />
            )}
          </div>
          <div className="flex flex-col gap-3 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-sans text-xs font-medium tracking-[0.08em] text-primary uppercase">
                {project.category} · {project.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition-colors duration-200 hover:text-ink"
              >
                <CloseIcon />
              </button>
            </div>
            <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              {project.title}
            </h3>
            <p className="text-sm text-muted">{project.client}</p>
            <p className="max-w-[65ch] text-base leading-relaxed text-ink/80">
              {project.summary}
            </p>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}

function ExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 2H2V6M10 2H14V6M14 10V14H10M2 10V14H6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
