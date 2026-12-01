"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { Download, Github, Linkedin, Mail, ArrowRight, Terminal, TrendingUp, CheckCircle2 } from "lucide-react";
import TypewriterText from "@/features/home/components/typewriter-text";
import AnimatedText from "@/features/home/components/animated-text";
import StaggerText from "@/features/home/components/stagger-text";
import packageJson from "../../../../package.json";

export interface HeroWidgetProps {
  name: string;
  title: string;
  description: string;
  showDownloadCV?: boolean;
  showSocialLinks?: boolean;
  animationType?: "typewriter" | "stagger" | "fadeIn" | "gradient";
}

export default function HeroWidget({
  name,
  title,
  description,
  showDownloadCV = true,
  showSocialLinks = true,
  animationType = "stagger",
}: HeroWidgetProps) {
  const [showTitle, setShowTitle] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [activeConsoleTab, setActiveConsoleTab] = useState<"systems" | "quant">("systems");

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/cv/CV_Naruechatbu.pdf";
    link.download = "CV_Naruechatbu.pdf";
    link.click();
  };

  const renderAnimatedName = () => {
    switch (animationType) {
      case "typewriter":
        return (
          <TypewriterText
            text={name}
            delay={500}
            speed={150}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground"
            onComplete={() => {
              setShowTitle(true);
              setShowDescription(true);
              setShowButtons(true);
            }}
          />
        );
      case "stagger":
        return (
          <StaggerText
            text={name}
            delay={500}
            staggerDelay={100}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground"
          />
        );
      case "gradient":
        return (
          <AnimatedText
            text={name}
            delay={500}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-canopy-gradient"
            animation="scaleIn"
          />
        );
      default:
        return (
          <AnimatedText
            text={name}
            delay={500}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400"
            animation="fadeInUp"
          />
        );
    }
  };

  return (
    <div className="w-full">
      {/* Bento Grid Hero Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Value Pitch & Executive Statement (7 Cols) */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          {/* Availability / Hireability Status Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono tracking-wide shadow-xs">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>SYSTEM ONLINE • OPEN TO FREELANCE &amp; COLLABS</span>
          </div>

          {/* Headline Name */}
          <div className="min-h-[4rem] sm:min-h-[4.5rem] flex items-center justify-center lg:justify-start">
            <h1>{renderAnimatedName()}</h1>
          </div>

          {/* Subtitle / Title */}
          {(showTitle || animationType !== "typewriter") && (
            <div className="animate-fade-in">
              <AnimatedText
                text={title}
                delay={animationType === "typewriter" ? 0 : 800}
                className="text-xl sm:text-2xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400"
                animation="slideInLeft"
              />
            </div>
          )}

          {/* Executive Value Description */}
          <div className="min-h-[3rem]">
            {(showDescription || animationType !== "typewriter") && (
              <AnimatedText
                text={description}
                delay={animationType === "typewriter" ? 0 : 1200}
                className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0"
                animation="fadeInUp"
              />
            )}
          </div>

          {/* Action Cluster */}
          <div
            className={`pt-2 transition-all duration-700 ease-out ${
              showButtons || animationType !== "typewriter"
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{
              transitionDelay: animationType === "typewriter" ? "0ms" : "1500ms",
            }}
          >
            <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start items-center">
              {showDownloadCV && (
                <Button
                  onClick={handleDownloadCV}
                  size="lg"
                  className="group shadow-md hover:shadow-lg transition-all bg-emerald-600 hover:bg-emerald-700 text-white border-0 font-medium cursor-pointer"
                >
                  <Download className="mr-2 h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
                  Download CV
                </Button>
              )}

              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-emerald-500/25 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-foreground font-medium group cursor-pointer"
              >
                <Link href="/projects">
                  Explore Projects
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform text-emerald-500" />
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="lg"
                asChild
                className="text-muted-foreground hover:text-emerald-500 hover:bg-emerald-500/5"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>

            {/* Social Shortcuts */}
            {showSocialLinks && (
              <div className="flex justify-center lg:justify-start items-center space-x-3 pt-4">
                <span className="text-xs font-mono text-muted-foreground">CONNECT:</span>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-10 w-10 sm:h-8 sm:w-8 p-0 rounded-full bg-background border-emerald-500/20 hover:border-emerald-500/40 hover:text-emerald-500 hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
                  aria-label="GitHub Profile"
                >
                  <a
                    href="https://github.com/TXRZXN"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-10 w-10 sm:h-8 sm:w-8 p-0 rounded-full bg-background border-emerald-500/20 hover:border-emerald-500/40 hover:text-emerald-500 hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
                  aria-label="LinkedIn Profile"
                >
                  <a
                    href="https://www.linkedin.com/in/naruechat-buranasombat/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-10 w-10 sm:h-8 sm:w-8 p-0 rounded-full bg-background border-emerald-500/20 hover:border-emerald-500/40 hover:text-emerald-500 hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
                  aria-label="Send Email"
                >
                  <a href="mailto:naruechat.b@gmail.com">
                    <Mail className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                  </a>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Interactive Dual Identity Console Card (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="canopy-glass canopy-bento-card p-5 sm:p-6 rounded-2xl border border-emerald-500/20 shadow-xl overflow-hidden relative">
            {/* Ambient Background Watermark */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Profile Avatar & Identity Header */}
            <div className="flex items-center space-x-4 pb-5 border-b border-emerald-500/15">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-2 ring-emerald-500/40 shrink-0 relative shadow-md">
                <Image
                  src="/Me_Image.jpg"
                  alt="Naruechat Buranasombat"
                  width={150}
                  height={150}
                  priority
                  className="object-cover object-bottom w-full h-full"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between w-full gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  <span>TXRZXN</span>
                  <span>v{packageJson.version}</span>
                </div>
                <h3 className="font-bold text-foreground text-lg sm:text-xl tracking-tight">
                  Naruechat Buranasombat
                </h3>
                <p className="text-xs text-muted-foreground">
                  Bangkok, Thailand • UTC+7
                </p>
              </div>
            </div>

            {/* Console Switcher Tabs */}
            <div className="pt-4">
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-background/80 border border-emerald-500/15">
                <button
                  type="button"
                  onClick={() => setActiveConsoleTab("systems")}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    activeConsoleTab === "systems"
                      ? "bg-emerald-600 text-white shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Systems Stack</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveConsoleTab("quant")}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    activeConsoleTab === "quant"
                      ? "bg-emerald-600 text-white shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Quant Edge</span>
                </button>
              </div>

              {/* Console Tab Content */}
              <div className="mt-4 min-h-[160px]">
                {activeConsoleTab === "systems" ? (
                  <div className="space-y-3 animate-fade-in text-xs font-mono">
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 space-y-1.5">
                      <p className="text-muted-foreground flex items-center justify-between">
                        <span>ARCHITECTURE</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Modular / Clean</span>
                      </p>
                      <p className="text-foreground font-sans font-medium text-sm">
                        C# ASP.NET Core · Next.js 15 · React · Flutter
                      </p>
                    </div>
                    <div className="space-y-1.5 pt-1 text-muted-foreground font-sans">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>High-performance RESTful APIs & WebSocket feeds</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Rigorous Automated Testing (≥ 80% Coverage)</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 animate-fade-in text-xs font-mono">
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 space-y-1.5">
                      <p className="text-muted-foreground flex items-center justify-between">
                        <span>STRATEGY ENGINES</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Automated / Quant</span>
                      </p>
                      <p className="text-foreground font-sans font-medium text-sm">
                        Pine Script v5 · MetaTrader MQL5 · Python
                      </p>
                    </div>
                    <div className="space-y-1.5 pt-1 text-muted-foreground font-sans">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Multi-timeframe Candlestick Win Rate analysis</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Risk-adjusted Position Sizing & ATR volatility filters</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
