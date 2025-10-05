import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/portfolio";
import { Quote, Star } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn direction="up">
          <div className="space-y-4 mb-16 text-center">
            <h2 className="font-serif font-semibold text-3xl md:text-4xl tracking-tight">
              What People Say
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full mx-auto" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Feedback from clients and colleagues I've had the pleasure to work with.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.id}>
              <Card
                className="hover-elevate transition-all duration-300 h-full"
                data-testid={`card-testimonial-${testimonial.id}`}
              >
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <Quote className="w-10 h-10 text-primary/20" />
                  
                  {testimonial.rating && (
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                  )}

                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-testimonial-content-${testimonial.id}`}>
                    "{testimonial.content}"
                  </p>

                  <div className="pt-4 border-t border-card-border">
                    <p className="font-semibold" data-testid={`text-testimonial-name-${testimonial.id}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                      {testimonial.company && ` at ${testimonial.company}`}
                    </p>
                  </div>
                </div>
              </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
