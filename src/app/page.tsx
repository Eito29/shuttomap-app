import Hero from "@/components/section/Hero";
import Problems from "@/components/section/Problems";
import Features from "@/components/section/Features";
import HowToUse from "@/components/section/HowToUse";
import FAQ from "@/components/section/FAQ";

export default function Home() {
  return (
    <>
      <div className="w-full flex flex-col mt-14 bg-white">
        <Hero />
        <Problems />
        <Features />
        <HowToUse />
        <FAQ />
      </div>
    </>
  );
}