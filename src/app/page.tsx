import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NutritionSection from "@/components/NutritionSection";
import NewSection from "@/components/NewSection";
import PricingSection from "@/components/PricingSection";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <Hero />
      <NutritionSection />
      <NewSection />
      <PricingSection />
    </div>
  );
}
