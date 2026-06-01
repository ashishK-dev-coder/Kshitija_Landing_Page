"use client";

import { motion } from "framer-motion";
import HeroSection from "@/components/sections/HeroSection";
import VideoSection from "@/components/sections/VideoSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import ReviewsSection from "@/components/sections/ReviewsSection";

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-x-hidden selection:bg-brand selection:text-white"
    >
      <HeroSection />
      <VideoSection />
      <BenefitsSection />
      <ReviewsSection />
    </motion.main>
  );
}
