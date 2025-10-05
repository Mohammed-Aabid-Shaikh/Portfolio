import { Card } from "@/components/ui/card";
import { Code2, GraduationCap, Lightbulb, Rocket } from "lucide-react";
import { aboutText } from "@/data/portfolio";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Developer",
    description: "Experienced in building end-to-end web applications",
  },
  {
    icon: GraduationCap,
    title: "BCA Graduate",
    description: "Strong foundation in computer science fundamentals",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Passionate about creating elegant technical solutions",
  },
  {
    icon: Rocket,
    title: "Fast Learner",
    description: "Quick to adapt to new technologies and frameworks",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn direction="up">
          <div className="space-y-4 mb-16">
            <h2 className="font-serif font-semibold text-3xl md:text-4xl tracking-tight">
              About Me
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <FadeIn direction="left" delay={0.2}>
            <div className="space-y-6">
            {aboutText.split('\n\n').map((paragraph, index) => (
              <p
                key={index}
                className="text-lg leading-relaxed text-muted-foreground"
                data-testid={`text-about-paragraph-${index}`}
              >
                {paragraph}
              </p>
            ))}
            </div>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={index}>
                  <Card
                    className="p-6 hover-elevate transition-all duration-300 hover:scale-105 h-full"
                    data-testid={`card-highlight-${index}`}
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
