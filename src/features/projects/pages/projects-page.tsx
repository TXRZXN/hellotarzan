"use client";

import { useState } from "react";
import ProjectWidget from "@/features/projects/components/project-widget";
import { projectsData } from "@/features/projects/data/projects.data";
import { ProjectCategory } from "@/features/projects/types/project.types";
import { Button } from "@/shared/components/ui/button";
import { Layers } from "lucide-react";

const categories: ProjectCategory[] = ["All", "Trading", "Web", "Mobile", "Other"];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filteredProjects = selectedCategory === "All"
    ? projectsData
    : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-10">
      {/* Editorial Header */}
      <div className="text-center space-y-3 animate-fade-in max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono tracking-wide">
          <Layers className="w-3.5 h-3.5 text-emerald-500" />
          <span>PRODUCTION REPOSITORY • SYSTEMS & QUANT</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          My Projects
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Production-grade web systems, enterprise mobile applications, and algorithmic quantitative trading models designed for high-stakes reliability.
        </p>

        {/* Filter Console Bar */}
        <div className="pt-4 flex justify-center">
          <div className="canopy-glass p-1.5 rounded-2xl border border-emerald-500/20 flex flex-wrap justify-center gap-1.5 shadow-sm">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              const count = category === "All" 
                ? projectsData.length 
                : projectsData.filter((p) => p.category === category).length;

              return (
                <Button
                  key={category}
                  variant={isSelected ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-1.5 text-xs font-mono tracking-wide transition-all cursor-pointer ${
                    isSelected
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs"
                      : "text-muted-foreground hover:text-foreground hover:bg-emerald-500/10"
                  }`}
                >
                  {category}
                  <span className="ml-1 opacity-75">({count})</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Projects Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
        {filteredProjects.map((project) => (
          <ProjectWidget
            key={project.id}
            {...project}
            category={project.category}
          />
        ))}
      </div>
    </div>
  );
}
