import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Github, Linkedin, Mail, Twitter, Send } from "lucide-react";
import { socialLinks } from "@/data/portfolio";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { InsertContactMessage } from "@shared/schema";

const iconMap: Record<string, any> = {
  Github,
  Linkedin,
  Mail,
  Twitter,
};

export function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing fields",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-4 mb-16">
          <h2 className="font-serif font-semibold text-3xl md:text-4xl tracking-tight">
            Get In Touch
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full" />
          <p className="text-lg text-muted-foreground max-w-2xl">
            I'm always open to new opportunities and interesting projects. 
            Feel free to reach out if you'd like to connect!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold text-xl mb-4">Connect with me</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.icon];
                  return (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`link-social-${link.platform.toLowerCase()}`}
                    >
                      <Card className="p-4 hover-elevate transition-all duration-300 hover:scale-105 cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{link.platform}</p>
                            <p className="text-xs text-muted-foreground">
                              {link.platform === "Email" ? "Send email" : `Follow on ${link.platform}`}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-xl">Quick Facts</h3>
              <Card className="p-6">
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm text-muted-foreground">Location</dt>
                    <dd className="text-base font-medium">Available for Remote</dd>
                  </div>
                  <div className="border-t border-border pt-3">
                    <dt className="text-sm text-muted-foreground">Status</dt>
                    <dd className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-chart-3 animate-pulse" />
                      <span className="text-base font-medium">Open to opportunities</span>
                    </dd>
                  </div>
                  <div className="border-t border-border pt-3">
                    <dt className="text-sm text-muted-foreground">Response Time</dt>
                    <dd className="text-base font-medium">Within 24 hours</dd>
                  </div>
                </dl>
              </Card>
            </div>
          </div>

          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  data-testid="input-name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  data-testid="input-email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project or opportunity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  data-testid="input-message"
                  rows={5}
                  className="resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full gap-2"
                disabled={contactMutation.isPending}
                data-testid="button-submit"
              >
                {contactMutation.isPending ? (
                  <>Sending...</>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
