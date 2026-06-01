import FadeIn from "@/components/FadeIn";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { WISTIA_VIDEO_ID } from "@/lib/content";

export default function VideoSection() {
  return (
    <Section id="video" variant="light" containerClass="max-w-5xl mx-auto px-4 md:px-6">
      <SectionHeading
        eyebrow="Introduction"
        title="See how we help you move with"
        highlight="confidence"
        subtitle="A quick look at the safe, science-backed approach behind every personalized prenatal plan."
      />

      <FadeIn delay={0.1}>
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-xl md:shadow-2xl aspect-video bg-neutral-900 ring-4 md:ring-8 ring-white">
          <iframe
            src={`https://fast.wistia.net/embed/iframe/${WISTIA_VIDEO_ID}?videoFoam=true`}
            allow="autoplay; fullscreen"
            allowFullScreen
            title="Wellness with Kshitija introduction video"
            className="absolute top-0 left-0 w-full h-full border-0"
          />
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="text-center text-xs md:text-sm text-neutral-500 mt-4 md:mt-5 max-w-md mx-auto">
          Tap play to learn how we tailor movement to your trimester, body, and goals.
        </p>
      </FadeIn>
    </Section>
  );
}
