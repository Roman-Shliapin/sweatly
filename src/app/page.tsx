import Features from "@/components/Features/Features";
import Hero from "@/components/HeroSection/Hero";
import Pricing from "@/components/Pricing/Pricing";
import Problems from "@/components/Problems/Problems";
import Waitlist from "@/components/Waitlist/Waitlist";


export default function Home() {
  return (
    <main>
      <Hero />
      <Problems />
      <Features />
      <Pricing />
      <Waitlist />
    </main>
  );
};