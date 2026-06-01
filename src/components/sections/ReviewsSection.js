"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { REVIEWS } from "@/lib/content";

export default function ReviewsSection() {
  const scrollerRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const autoScrollMs = 2800;
  const offsetsRef = useRef([]);
  const indexRef = useRef(0);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  useEffect(() => {
    if (!scrollerRef.current) return;
    if (prefersReducedMotion) return;

    const el = scrollerRef.current;

    // Precompute each card's left offset so we can "snap" to every image.
    const cards = Array.from(el.children);
    offsetsRef.current = cards.map((card) => card.offsetLeft);
    if (offsetsRef.current.length === 0) return;

    const findClosestIndex = () => {
      const left = el.scrollLeft;
      let bestIdx = 0;
      let bestDist = Infinity;
      offsetsRef.current.forEach((x, i) => {
        const d = Math.abs(x - left);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      });
      return bestIdx;
    };

    indexRef.current = findClosestIndex();

    const tick = () => {
      if (paused) return;

      const offsets = offsetsRef.current;
      if (!offsets.length) return;

      const nextIndex = (indexRef.current + 1) % offsets.length;
      indexRef.current = nextIndex;
      el.scrollTo({ left: offsets[nextIndex], behavior: "smooth" });
    };

    const id = window.setInterval(tick, autoScrollMs);
    return () => window.clearInterval(id);
  }, [paused, autoScrollMs, prefersReducedMotion]);

  return (
    <Section id="reviews" variant="light">
      <SectionHeading
        eyebrow="Client Stories"
        title="Loved by Modern Mothers"
        highlight="Everywhere"
        subtitle="Real feedback from women who stayed active, strong, and confident through pregnancy."
      />

      <FadeIn delay={0.1}>
        <div
          ref={scrollerRef}
          className="flex gap-3 md:gap-5 overflow-x-auto pb-4 md:pb-5 snap-x snap-mandatory hide-scrollbar -mx-1 px-1"
          style={{ overscrollBehaviorX: "contain", overscrollBehaviorY: "contain" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {REVIEWS.map((src, index) => (
            <motion.div
              key={src}
              whileHover={{ scale: 1.01 }}
              className="snap-center shrink-0 w-[78vw] sm:w-[320px] md:w-[420px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg md:shadow-xl shadow-neutral-200/80 border-2 md:border-4 border-white bg-white"
            >
              <img
                src={src}
                alt={`Client review ${index + 1}`}
                className="w-full h-auto object-cover"
              />
            </motion.div>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="text-center text-xs text-neutral-400 mt-2 md:mt-3">
          Swipe to read more reviews →
        </p>
      </FadeIn>
    </Section>
  );
}
