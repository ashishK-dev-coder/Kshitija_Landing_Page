import FadeIn from "./FadeIn";
import CTAButton from "./CTAButton";

export default function Footer() {
  return (
    <footer className="bg-white py-8 md:py-12 border-t border-neutral-100 mt-auto">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <FadeIn>
          <CTAButton className="mb-6" />
          <p className="text-neutral-400 font-medium text-xs md:text-sm uppercase tracking-widest">
            © <span className="text-neutral-900 font-bold">Wellness with Kshitija</span>
          </p>
          <p className="mt-1.5 text-neutral-400 text-xs">
            Empowering women through safe and scientific prenatal movement.
          </p>
        </FadeIn>
      </div>
    </footer>
  );
}
