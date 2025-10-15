import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import { education } from "@/data/portfolio";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

export function Education() {
  return (
    <section id="education" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn direction="up">
          <div className="space-y-4 mb-16">
            <h2 className="font-serif font-semibold text-3xl md:text-4xl tracking-tight">
              Education
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
          </div>
        </FadeIn>

        <StaggerContainer className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <StaggerItem key={index}>
              <Card
                className="p-8 hover-elevate transition-all duration-300"
                data-testid={`card-education-${index}`}
              >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-primary-foreground" />
                  </div>
                </div>

                <div className="flex-1 space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-2xl">
                      {edu.degree}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        <span>{edu.institution}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.year}</span>
                      </div>
                    </div>
                    {edu.gpa && (
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                        <Award className="w-4 h-4 text-primary" />
                        <span className="text-sm font-semibold">GPA: {edu.gpa}</span>
                      </div>
                    )}
                  </div>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                        Highlights
                      </h4>
                      <ul className="space-y-2">
                        {edu.highlights.map((highlight, hIndex) => (
                          <li
                            key={hIndex}
                            className="flex items-start gap-3"
                            data-testid={`text-highlight-${hIndex}`}
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground leading-relaxed">
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
