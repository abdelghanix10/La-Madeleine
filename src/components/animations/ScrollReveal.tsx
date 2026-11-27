"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type RevealVariant =
  | "fadeUp"
  | "fadeIn"
  | "fadeLeft"
  | "fadeRight"
  | "scaleUp"
  | "blurUp"
  | "textReveal";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

const HIDDEN_TRANSFORM: Record<RevealVariant, string> = {
  fadeUp: "translate3d(0, 36px, 0)",
  fadeIn: "none",
  fadeLeft: "translate3d(-36px, 0, 0)",
  fadeRight: "translate3d(36px, 0, 0)",
  scaleUp: "scale(0.95)",
  blurUp: "translate3d(0, 28px, 0)",
  textReveal: "translate3d(0, 48px, 0)",
};

function useInViewOnce(
  ref: React.RefObject<HTMLDivElement | null>,
  once = true,
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin: "-60px 0px", threshold: 0.02 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once]);

  return inView;
}

export default function ScrollReveal({
  children,
  variant = "fadeUp",
  delay = 0,
  duration = 0.7,
  className = "",
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInViewOnce(ref, once);
  const effectiveVariant =
    typeof window !== "undefined" &&
    window.innerWidth < 1024 &&
    (variant === "fadeLeft" || variant === "fadeRight")
      ? "fadeUp"
      : variant;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "none" : HIDDEN_TRANSFORM[effectiveVariant],
        transition: `opacity ${duration}s cubic-bezier(0.25,0.1,0.25,1) ${delay}s, transform ${duration}s cubic-bezier(0.25,0.1,0.25,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

const StaggerCtx = createContext<{ inView: boolean; staggerDelay: number }>({
  inView: false,
  staggerDelay: 0.1,
});

interface StaggerChildrenProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerChildren({
  children,
  className = "",
  staggerDelay = 0.1,
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(ref, true);

  return (
    <StaggerCtx.Provider value={{ inView, staggerDelay }}>
      <div ref={ref} className={className}>
        {children}
      </div>
    </StaggerCtx.Provider>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { inView, staggerDelay } = useContext(StaggerCtx);
  const ref = useRef<HTMLDivElement>(null);
  const [delay, setDelay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el?.parentElement) return;
    const idx = Array.prototype.indexOf.call(el.parentElement.children, el);
    if (idx > 0) setDelay(Math.min(idx, 6) * staggerDelay);
  }, [staggerDelay]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translate3d(0, 28px, 0)",
        transition: `opacity 0.6s cubic-bezier(0.25,0.1,0.25,1) ${delay}s, transform 0.6s cubic-bezier(0.25,0.1,0.25,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
