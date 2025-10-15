import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Github, Linkedin, Mail, Twitter } from "lucide-react";
import { socialLinks } from "@/data/portfolio";
import { FadeIn } from "@/components/animations/FadeIn";

const iconMap: Record<string, any> = {
  Github,
  Linkedin,
  Mail,
  Twitter,
};

export function Hero() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 opacity-50" />
<<<<<<< HEAD

      <div
=======
      
      <div 
>>>>>>> e9d2483256fce54c692d917645b62d828dedfaec
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-0">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <FadeIn delay={0.1}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <div className="w-2 h-2 rounded-full bg-chart-3 animate-pulse" />
                  <span className="text-sm font-mono text-muted-foreground">
                    Open to opportunities
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h1 className="font-serif font-bold text-5xl md:text-6xl lg:text-7xl leading-tight">
                  <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                    BCA Graduate
                  </span>
                  <br />
                  <span className="text-foreground">
                    & Developer
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.3}>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
<<<<<<< HEAD
                  Passionate about building elegant web applications that solve real-world problems.
=======
                  Passionate about building elegant web applications that solve real-world problems. 
>>>>>>> e9d2483256fce54c692d917645b62d828dedfaec
                  Specializing in full-stack development with modern technologies.
                </p>
              </FadeIn>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <FadeIn delay={0.4} asChild>
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  data-testid="button-contact"
                  className="gap-2"
                >
                  Get in Touch
                  <ArrowDown className="w-4 h-4" />
                </Button>
              </FadeIn>

              <FadeIn delay={0.45} asChild>
<<<<<<< HEAD
                <a href="/resume.pdf" download="Aabid_Shaikh_Resume.pdf">
                  <Button
                    size="lg"
                    variant="outline"
                    data-testid="button-resume"
                    className="gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </Button>
                </a>
=======
                <Button
                  size="lg"
                  variant="outline"
                  data-testid="button-resume"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
>>>>>>> e9d2483256fce54c692d917645b62d828dedfaec
              </FadeIn>
            </div>

            <div className="flex items-center gap-3 pt-4">
              {socialLinks.slice(0, 3).map((link, index) => {
                const Icon = iconMap[link.icon];
                return (
                  <FadeIn key={link.platform} delay={0.5 + index * 0.05} asChild>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`link-social-${link.platform.toLowerCase()}`}
                    >
                      <Button
                        size="icon"
                        variant="ghost"
                        className="rounded-md"
                      >
                        <Icon className="w-5 h-5" />
                      </Button>
                    </a>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          <FadeIn direction="right" delay={0.3}>
            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl rotate-6 animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-tl from-primary/20 to-chart-2/20 rounded-2xl -rotate-6" />
                <div className="relative w-full h-full bg-card rounded-2xl border border-card-border flex items-center justify-center overflow-hidden">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
<<<<<<< HEAD
                      <img
                        src="/profile.png"
                        alt="Profile"
                        className="w-28 h-28 rounded-full object-cover  shadow-lg"
                      />
                    </div>
                    <div className="space-y-2">
                      <p className="font-mono text-sm text-muted-foreground">Hi, I'm</p>
                      <p className="font-serif font-bold text-xl">Shaikh Mohammed Aabid</p>
=======
                      <span className="text-5xl font-bold text-primary-foreground">BC</span>
                    </div>
                    <div className="space-y-2">
                      <p className="font-mono text-sm text-muted-foreground">Bachelor of</p>
                      <p className="font-serif font-bold text-xl">Computer Applications</p>
>>>>>>> e9d2483256fce54c692d917645b62d828dedfaec
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        data-testid="button-scroll-down"
      >
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </button>
    </section>
  );
}
