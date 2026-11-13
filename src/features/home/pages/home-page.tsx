import HeroWidget from "@/features/home/components/hero-widget";
import { Cpu, Layers, TrendingUp, Award } from "lucide-react";

export default function HomePage() {
  const metrics = [
    {
      icon: Layers,
      value: "10+",
      label: "Shipped Projects",
      detail: "Web, Mobile, Enterprise & Quant",
    },
    {
      icon: Cpu,
      value: "33+",
      label: "Tech Competencies",
      detail: "C#, Next.js, Flutter, Cloud",
    },
    {
      icon: TrendingUp,
      value: "Multi-Asset",
      label: "Trading Algorithms",
      detail: "Pine Script v5 & MetaTrader MQL5",
    },
    {
      icon: Award,
      value: "MBA",
      label: "Digital Financial Mgmt",
      detail: "Computer Science + Quant Rigor",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center px-4 py-10 sm:py-16 max-w-7xl mx-auto w-full space-y-12 sm:space-y-16">
      {/* Hero Bento */}
      <HeroWidget
        name="Hello Tarzan"
        title="Full Stack Developer & Quantitative Trader"
        description="Software systems engineer specialized in C#, Next.js, React, Flutter, and algorithmic quantitative strategies in Pine Script & MQL5. Focused on high-performance architecture, clean engineering, and data-driven execution."
        showDownloadCV={true}
        showSocialLinks={true}
        animationType="stagger"
      />

      {/* Executive Metrics Ticker Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in pt-4 border-t border-emerald-500/10">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="canopy-glass canopy-bento-card p-4 sm:p-5 rounded-2xl border border-emerald-500/15 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/15">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  METRIC_0{index + 1}
                </span>
              </div>
              <div className="mt-3 space-y-0.5">
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-mono">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-foreground">
                  {metric.label}
                </div>
                <div className="text-[11px] text-muted-foreground truncate">
                  {metric.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
