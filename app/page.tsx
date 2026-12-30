import HeroCarousel from "@/components/hero-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function HomePage() {
  return (
    <div className="bg-white">
      <HeroCarousel />
      <div className="bg-[#f6c648] text-[#00418d] py-4 px-6 inline-block">
        <h2 className="text-xl font-bold">
          SkillKwiz – Verified Skills, Simplified Hiring
        </h2>
      </div>
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
