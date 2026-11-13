"use client";

import { useState } from "react";
import SkillsWidget from "@/features/skills/components/skills-widget";
import { skillsData } from "@/features/skills/data/skills.data";
import { Cpu, Terminal, TrendingUp, Layers, LayoutGrid, ListFilter } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export default function SkillsPage() {
  const [activeLayout, setActiveLayout] = useState<"grid" | "list">("grid");

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* Editorial Header */}
      <div className="text-center space-y-3 animate-fade-in max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono tracking-wide">
          <Cpu className="w-3.5 h-3.5 text-emerald-500" />
          <span>SYSTEMS SPECIFICATION • TECHNICAL CAPABILITIES</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Skills & Technologies
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Comprehensive inventory of programming languages, full-stack frameworks, database architectures, and algorithmic trading tools.
        </p>
      </div>

      {/* Executive Skills Overview Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
        <div className="canopy-glass canopy-bento-card p-5 rounded-2xl border border-emerald-500/20 flex items-start space-x-3.5">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-500/15">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground font-mono">33+ COMPETENCIES</h2>
            <p className="text-xs text-muted-foreground mt-1">
              Evaluated across 6 engineering layers from Frontend to Core Database systems.
            </p>
          </div>
        </div>

        <div className="canopy-glass canopy-bento-card p-5 rounded-2xl border border-emerald-500/20 flex items-start space-x-3.5">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-500/15">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground font-mono">PRIMARY STACK</h2>
            <p className="text-xs text-muted-foreground mt-1">
              C# ASP.NET Core · Next.js 15 · TypeScript · Flutter · React
            </p>
          </div>
        </div>

        <div className="canopy-glass canopy-bento-card p-5 rounded-2xl border border-emerald-500/20 flex items-start space-x-3.5">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-500/15">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground font-mono">QUANT ENGINES</h2>
            <p className="text-xs text-muted-foreground mt-1">
              Pine Script v5 · MetaTrader MQL5 · Python Quantitative Modeling
            </p>
          </div>
        </div>
      </div>

      {/* Main Skills Directory with Interactive Layout Switcher */}
      <div className="animate-fade-in space-y-6 pt-4 border-t border-emerald-500/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              COMPLETE DIRECTORY
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              All Skills Overview
            </h2>
          </div>

          {/* Interactive Layout Switcher */}
          <div className="p-1 rounded-xl bg-background/80 border border-emerald-500/20 flex items-center gap-1 shadow-xs">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveLayout("grid")}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono cursor-pointer transition-all ${
                activeLayout === "grid"
                  ? "bg-emerald-600 text-white font-semibold shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-emerald-500/10"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 mr-1.5" />
              <span>Matrix View</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveLayout("list")}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono cursor-pointer transition-all ${
                activeLayout === "list"
                  ? "bg-emerald-600 text-white font-semibold shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-emerald-500/10"
              }`}
            >
              <ListFilter className="w-3.5 h-3.5 mr-1.5" />
              <span>Compact Tags</span>
            </Button>
          </div>
        </div>

        <SkillsWidget skills={skillsData} layout={activeLayout} showCategories={true} />
      </div>
    </div>
  );
}
