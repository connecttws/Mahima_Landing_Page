import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import BloodSugarChallengesSection from "@/components/BloodSugarChallengesSection";
import MetabolicMethodSection from "@/components/MetabolicMethodSection";
import ReviewsSection from "@/components/ReviewsSection";
import TestimonialSection from "@/components/TestimonialSection";
import MeetMahimaSection from "@/components/MeetMahimaSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-[100dvh] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TrustStrip />
      <BloodSugarChallengesSection />
      <MetabolicMethodSection />
      <TestimonialSection />
      <ReviewsSection />
      <MeetMahimaSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

