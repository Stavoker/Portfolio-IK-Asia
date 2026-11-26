"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import styles from "./Shot.module.css";

type ShotProps = {
  children: ReactNode;
  delay?: number;
  align?: { x: string; y: string };
  place?: string;
};

export function Shot({ children, delay = 0, align, place }: ShotProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    node.classList.add(styles.pending);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.classList.remove(styles.pending);
        node.classList.add(styles.in);
        observer.disconnect();
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const shift = Math.max(-10, Math.min(10, progress * -16));
        node.style.setProperty("--shift", `${shift.toFixed(2)}px`);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={align ? `${styles.shot} ${styles.corner}` : styles.shot}
      data-place={place}
      style={
        {
          "--delay": `${delay}ms`,
          ...(align ? { "--corner-x": align.x, "--corner-y": align.y } : null),
        } as CSSProperties
      }
    >
      <div className={styles.shift}>
        <div className={styles.cover} aria-hidden="true" />
        <div className={styles.media}>{children}</div>
      </div>
    </div>
  );
}
