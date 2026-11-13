import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Calendar, MapPin, GraduationCap, Briefcase, Compass, ShieldCheck } from "lucide-react";
import { personalInfoData, experiencesData, educationData } from "@/features/about/data/about.data";

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 animate-fade-in max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-mono tracking-wide">
          <Compass className="w-3.5 h-3.5 text-emerald-500" />
          <span>Professional Background & Philosophy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          About Me
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          The intersection of rigorous full-stack software engineering, scalable cloud architectures, and algorithmic quantitative strategy.
        </p>
      </div>

      {/* Two-Column Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Personal Context & Philosophy (5 Cols) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <Card className="canopy-glass canopy-bento-card rounded-2xl border border-emerald-500/20 shadow-md overflow-hidden">
            <CardHeader className="pb-3 border-b border-emerald-500/10">
              <CardTitle className="text-lg font-bold tracking-tight text-foreground flex items-center justify-between">
                <span>Personal Information</span>
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  PROFILE_DATA
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              {personalInfoData.bioParagraphs.map((paragraph, index) => (
                <p key={index} className="text-foreground/80 leading-relaxed text-sm">
                  {paragraph}
                </p>
              ))}

              <div className="grid grid-cols-1 gap-3 pt-3 border-t border-emerald-500/10">
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-foreground/90">
                  <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{personalInfoData.location}</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-foreground/90">
                  <Calendar className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{personalInfoData.availability}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {personalInfoData.tags.map((tag) => (
                  <Badge
                    key={tag}
                    className="bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 text-xs px-2.5 py-0.5 font-mono"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Engineering Philosophy Card */}
          <div className="canopy-glass p-5 rounded-2xl border border-emerald-500/15 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>CORE ENGINEERING CREED</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed italic">
              &ldquo;Clean code is not an aesthetic preference; it is a risk mitigation strategy. In software and algorithmic trading alike, disciplined architecture is what separates robust systems from critical failures.&rdquo;
            </p>
          </div>
        </div>

        {/* Right Column: Connected Node Timeline (7 Cols) */}
        <div className="lg:col-span-7 space-y-10">
          {/* Work Experience Timeline */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <Briefcase className="h-5 w-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                Work Experience
              </h2>
            </div>

            {/* Connected Nodes */}
            <div className="relative pl-8 sm:pl-10 space-y-6">
              {/* Continuous Timeline Track Line */}
              <div
                className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-emerald-500/20"
                aria-hidden="true"
              />
              {experiencesData.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Perfectly Centered Node Dot */}
                  <span
                    className="absolute -left-[23px] sm:-left-[31px] top-5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
                    aria-hidden="true"
                  />
                  <Card className="canopy-glass canopy-bento-card rounded-2xl border border-emerald-500/15 shadow-xs overflow-hidden">
                    <CardHeader className="pb-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <CardTitle className="text-base sm:text-lg font-bold text-foreground">
                          {exp.title}
                        </CardTitle>
                        <Badge className="w-fit font-mono text-xs bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
                          {exp.period}
                        </Badge>
                      </div>
                      <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                        {exp.company}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground/80 text-xs sm:text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div className="space-y-6 pt-4 border-t border-emerald-500/10">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                Education
              </h2>
            </div>

            {/* Connected Nodes */}
            <div className="relative pl-8 sm:pl-10 space-y-6">
              {/* Continuous Timeline Track Line */}
              <div
                className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-emerald-500/20"
                aria-hidden="true"
              />
              {educationData.map((edu, index) => (
                <div key={index} className="relative">
                  {/* Perfectly Centered Node Dot */}
                  <span
                    className="absolute -left-[23px] sm:-left-[31px] top-5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
                    aria-hidden="true"
                  />
                  <Card className="canopy-glass canopy-bento-card rounded-2xl border border-emerald-500/15 shadow-xs overflow-hidden">
                    <CardHeader className="pb-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <CardTitle className="text-base sm:text-lg font-bold text-foreground">
                          {edu.degree}
                        </CardTitle>
                        <Badge className="w-fit font-mono text-xs bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
                          {edu.period}
                        </Badge>
                      </div>
                      <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                        {edu.school}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground/80 text-xs sm:text-sm leading-relaxed">
                        {edu.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
