import { motion } from "framer-motion";
import { ReactNode } from "react";
import { Slot } from "@radix-ui/react-slot";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  asChild?: boolean;
}

export function FadeIn({ 
  children, 
  delay = 0, 
  duration = 0.5, 
  direction = "up",
  className = "",
  asChild = false
}: FadeInProps) {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
    none: { y: 0, x: 0 }
  };

  const MotionComponent = asChild ? motion.create(Slot) : motion.div;

  return (
    <MotionComponent
      initial={{ 
        opacity: 0, 
        ...directions[direction]
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0 
      }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration, 
        delay,
        ease: "easeOut"
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}
