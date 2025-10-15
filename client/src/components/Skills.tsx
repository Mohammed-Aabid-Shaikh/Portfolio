import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { skills } from "@/data/portfolio";
import type { Skill } from "@shared/schema";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

const categories = ["All", "Languages", "Frameworks", "Tools", "Databases"] as const;

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredSkills = selectedCategory === "All"
    ? skills
    : skills.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn direction="up">
          <div className="space-y-4 mb-16">
            <h2 className="font-serif font-semibold text-3xl md:text-4xl tracking-tight">
              Skills & Technologies
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
          </div>
        </FadeIn>

        <div className="space-y-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <FadeIn key={category} delay={0.2 + index * 0.05} asChild>
                <Button
                  size="sm"
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`button-filter-${category.toLowerCase()}`}
                  className="font-mono text-xs"
                >
                  {category}
                </Button>
              </FadeIn>
            ))}
          </div>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredSkills.map((skill, index) => (
              <StaggerItem key={`${skill.name}-${index}`}>
                <div
                  className="group relative"
                  data-testid={`skill-${skill.name.toLowerCase().replace(/[\/\s]/g, '-')}`}
                >
                  <Badge
                    variant="secondary"
                    className="w-full justify-center py-3 px-4 font-mono text-sm hover-elevate transition-all duration-300 cursor-default"
                  >
                    {skill.name}
                  </Badge>
                  {skill.level && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <div className="bg-popover border border-popover-border rounded-full px-3 py-1 shadow-lg">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                          <span className="text-xs font-mono text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {filteredSkills.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No skills found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
