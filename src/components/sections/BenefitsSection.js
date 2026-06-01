"use client";

import { motion } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { BENEFITS } from "@/lib/content";

export default function BenefitsSection() {
  return (
    <Section id="benefits" variant="white">
      <SectionHeading
        eyebrow="Free Strategy Call"
        title="What we will uncover together in your"
        highlight="free strategy call"
        subtitle="Every session is tailored to your trimester, fitness level, and how your body feels today."
      />

      <div className="grid md:grid-cols-2 gap-3 md:gap-5 lg:gap-6 max-w-5xl mx-auto">
        {BENEFITS.map((benefit) => (
          <FadeIn key={benefit.title} delay={benefit.delay}>
            <motion.div
              whileHover={{ y: -4 }}
              className="group flex gap-3 md:gap-4 items-start bg-neutral-50 p-4 md:p-5 lg:p-6 rounded-2xl md:rounded-3xl border border-neutral-100 hover:bg-white hover:shadow-lg hover:shadow-neutral-200/40 transition-all duration-300 h-full"
            >
              <div className="flex-shrink-0 p-2 md:p-2.5 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                <img
                  src={benefit.icon}
                  alt=""
                  className="w-10 h-10 md:w-12 md:h-12 object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base md:text-lg font-bold text-neutral-900 group-hover:text-brand transition-colors mb-1.5 md:mb-2 leading-snug">
                  {benefit.title}
                </h3>
                <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
