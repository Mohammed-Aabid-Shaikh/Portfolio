import { Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            Built with
            <Heart className="w-4 h-4 text-destructive fill-current" />
            using React, TypeScript & Tailwind CSS
          </p>
          
          <p className="text-sm text-muted-foreground">
            © {currentYear} BCA Portfolio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
