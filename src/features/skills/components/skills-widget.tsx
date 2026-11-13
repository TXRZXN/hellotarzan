import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { SkillItem } from "@/features/skills/types/skill.types";

export interface SkillsWidgetProps {
  skills: SkillItem[];
  layout?: "grid" | "list";
  showCategories?: boolean;
}

export default function SkillsWidget({
  skills,
  layout = "grid",
  showCategories = true,
}: SkillsWidgetProps) {
  const categories = [...new Set(skills.map((skill) => skill.category))];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30";
      case "Advanced":
        return "bg-teal-500/15 text-teal-800 dark:text-teal-300 border-teal-500/30";
      case "Intermediate":
        return "bg-emerald-900/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20";
      case "Beginner":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getMeterWidth = (level: string) => {
    switch (level) {
      case "Expert":
        return "w-full bg-emerald-500";
      case "Advanced":
        return "w-4/5 bg-emerald-400";
      case "Intermediate":
        return "w-3/5 bg-teal-500/80";
      case "Beginner":
        return "w-2/5 bg-emerald-600/50";
      default:
        return "w-1/2 bg-muted-foreground";
    }
  };

  if (layout === "list") {
    return (
      <div className="space-y-6">
        {showCategories ? (
          categories.map((category) => (
            <div
              key={category}
              className="canopy-glass canopy-bento-card p-5 rounded-2xl border border-emerald-500/15 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2.5">
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                  <span>{category}</span>
                </h3>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  {skills.filter((s) => s.category === category).length} MODULES
                </span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <Badge
                      key={skill.name}
                      className={`${getLevelColor(
                        skill.level
                      )} border text-xs px-3 py-1 font-mono transition-transform hover:scale-105`}
                    >
                      {skill.name} • {skill.level}
                    </Badge>
                  ))}
              </div>
            </div>
          ))
        ) : (
          <div className="canopy-glass canopy-bento-card p-5 rounded-2xl border border-emerald-500/15 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge
                key={skill.name}
                className={`${getLevelColor(
                  skill.level
                )} border text-xs px-3 py-1 font-mono transition-transform hover:scale-105`}
              >
                {skill.name} • {skill.level}
              </Badge>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category) => (
        <Card
          key={category}
          className="canopy-glass canopy-bento-card rounded-2xl border border-emerald-500/20 transition-all shadow-sm overflow-hidden"
        >
          <CardHeader className="p-5 pb-3 border-b border-emerald-500/10 flex flex-row items-center justify-between">
            <CardTitle className="text-base sm:text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              <span>{category}</span>
            </CardTitle>
            <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              {skills.filter((s) => s.category === category).length} ITEMS
            </span>
          </CardHeader>
          <CardContent className="p-5 space-y-3.5">
            {skills
              .filter((skill) => skill.category === category)
              .map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-foreground/90 font-medium font-mono">
                      {skill.name}
                    </span>
                    <Badge
                      className={`text-[10px] font-mono px-2 py-0.2 border ${getLevelColor(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </Badge>
                  </div>
                  {/* Minimalist Proficiency Meter Bar */}
                  <div className="w-full h-1 bg-emerald-950/20 dark:bg-emerald-900/20 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${getMeterWidth(
                        skill.level
                      )}`}
                    />
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
