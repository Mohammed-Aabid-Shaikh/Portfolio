import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Star, ArrowRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Link } from "wouter";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn direction="up">
          <div className="space-y-4 mb-16">
            <h2 className="font-serif font-semibold text-3xl md:text-4xl tracking-tight">
              Featured Projects
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl">
              A collection of projects showcasing my skills in web development, database design, and problem-solving.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <StaggerItem key={project.id}>
              <Card
                className="flex flex-col hover-elevate transition-all duration-300 hover:scale-105 overflow-hidden group h-full"
                data-testid={`card-project-${project.id}`}
              >
              <Link href={`/project/${project.id}`} className="flex-1 flex flex-col">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden cursor-pointer">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                      backgroundSize: '30px 30px'
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl font-bold text-primary/20 font-mono">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <Badge variant="default" className="gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        Featured
                      </Badge>
                    </div>
                  )}
                </div>

                <CardHeader className="gap-3">
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="text-xs font-mono"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="secondary" className="text-xs font-mono">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Link>

              <CardFooter className="gap-2 pt-4 border-t border-card-border flex-wrap">
                <Link href={`/project/${project.id}`} className="flex-1">
                  <Button
                    size="sm"
                    className="w-full gap-2"
                    data-testid={`button-view-details-${project.id}`}
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                {project.liveUrl && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-2"
                    asChild
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`link-live-${project.id}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </a>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-2"
                    asChild
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`link-github-${project.id}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                )}
              </CardFooter>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
