import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delayClass?: string; // e.g., "delay-100", "delay-200"
  threshold?: number;
  triggerOnce?: boolean;
}

export function ScrollReveal({
  children,
  className,
  delayClass = "",
  threshold = 0.05,
  triggerOnce = true,
  ...props
}: ScrollRevealProps) {
  const [hasRevealed, setHasRevealed] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (hasRevealed && triggerOnce) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasRevealed(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setHasRevealed(false);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px", // triggers slightly before entering the screen fully
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, triggerOnce, hasRevealed]);

  return (
    <div
      ref={elementRef}
      className={cn(
        "reveal-transition",
        hasRevealed ? "reveal-active" : "reveal-init",
        delayClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface StaggerRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  staggerInterval?: number; // millisecond delay increment per child
  threshold?: number;
  triggerOnce?: boolean;
}

export function StaggerReveal({
  children,
  className,
  staggerInterval = 80,
  threshold = 0.05,
  triggerOnce = true,
  ...props
}: StaggerRevealProps) {
  const [hasRevealed, setHasRevealed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (hasRevealed && triggerOnce) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasRevealed(true);
          if (triggerOnce) {
            observer.unobserve(container);
          }
        } else if (!triggerOnce) {
          setHasRevealed(false);
        }
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(container);

    return () => {
      if (container) {
        observer.unobserve(container);
      }
    };
  }, [threshold, triggerOnce, hasRevealed]);

  return (
    <div ref={containerRef} className={className} {...props}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;

        const delayStyle = {
          transitionDelay: hasRevealed ? `${index * staggerInterval}ms` : "0ms",
        };

        return (
          <div
            className={cn(
              "reveal-transition",
              hasRevealed ? "reveal-active" : "reveal-init"
            )}
            style={delayStyle}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}
