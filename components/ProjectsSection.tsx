"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FEATURED_PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
} from "@/data/landing";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const visibleProjects =
    activeCategory === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter(
          (project) => project.category === activeCategory,
        );

  return (
    <section id="cong-trinh" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-primary uppercase">
              Công trình thực tế
            </p>
            <h2 className="mt-2 text-2xl/tight font-black tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Thư viện dự án đã thi công
            </h2>
          </div>

          {/* Bộ lọc 1 chạm */}
          <div
            role="tablist"
            aria-label="Lọc công trình theo hạng mục"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-border bg-background text-foreground hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group relative overflow-hidden rounded-2xl border border-border bg-background shadow-xs"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-charcoal">
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-charcoal/95 via-charcoal/45 to-transparent opacity-85 transition-opacity group-hover:opacity-95"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-semibold text-amber-300">
                    {project.scope}
                  </p>
                  <h3 className="mt-1 text-lg font-bold">{project.title}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
