import { useRoute, Link } from "wouter";
import { projects } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ExternalLink, Github, CheckCircle2, AlertCircle, TrendingUp, Users, Calendar, Briefcase } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function ProjectDetails() {
  const [, params] = useRoute("/project/:id");
  const project = projects.find((p) => p.id === params?.id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <AlertCircle className="w-16 h-16 mx-auto text-muted-foreground" />
              <h1 className="text-2xl font-bold">Project Not Found</h1>
              <p className="text-muted-foreground">
                The project you're looking for doesn't exist.
              </p>
              <Link href="/">
                <Button data-testid="button-back-home">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <Link href="/#projects">
            <Button variant="ghost" className="mb-8 gap-2" data-testid="button-back-projects">
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Button>
          </Link>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-serif font-bold text-4xl md:text-5xl" data-testid="text-project-title">
                  {project.title}
                </h1>
                {project.featured && (
                  <Badge variant="default" className="gap-1">
                    Featured
                  </Badge>
                )}
              </div>

              <p className="text-xl text-muted-foreground" data-testid="text-project-description">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary" data-testid={`badge-tech-${index}`}>
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {project.role && (
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Briefcase className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Role</p>
                        <p className="font-semibold" data-testid="text-project-role">{project.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {project.duration && (
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Duration</p>
                        <p className="font-semibold" data-testid="text-project-duration">{project.duration}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {project.teamSize && (
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Team Size</p>
                        <p className="font-semibold" data-testid="text-project-team">{project.teamSize}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {project.longDescription && (
              <Card>
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-semibold mb-4">Overview</h2>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-project-overview">
                    {project.longDescription}
                  </p>
                </CardContent>
              </Card>
            )}

            {project.features && project.features.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-semibold">Key Features</h2>
                  </div>
                  <ul className="space-y-3">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`feature-${index}`}>
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {project.challenges && project.challenges.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-semibold">Challenges & Solutions</h2>
                  </div>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`challenge-${index}`}>
                        <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {project.outcomes && project.outcomes.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-semibold">Outcomes & Impact</h2>
                  </div>
                  <ul className="space-y-3">
                    {project.outcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`outcome-${index}`}>
                        <TrendingUp className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            <div className="flex flex-wrap gap-4 pt-4">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="gap-2" data-testid="button-live-demo">
                    <ExternalLink className="w-4 h-4" />
                    View Live Demo
                  </Button>
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="gap-2" data-testid="button-github">
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
