import FeatureCard from "@/components/ui/FeatureCard";
import Step from "@/components/ui/Steps";
import {  MessageCircle,  Sparkles,  Calendar,  LayoutDashboard,} from "lucide-react";
import { LandingNav } from "./_components/LandingNav";
import { HeroSection } from "./_components/HeroSection";
import { FeaturesSection } from "./_components/Features";
import { HowItWorksSection } from "./_components/HowItWorksSection";
import { CTASection } from "./_components/CTASection";
import { Footer } from "./_components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <LandingNav />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </main>
  );
}
