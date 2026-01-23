import Hero from "@/app/_components/Hero";
import Problems from "@/app/_components/Problems";
import Features from "@/app/_components/Features";
import HowToUse from "@/app/_components/HowToUse";
import FAQ from "@/app/_components/FAQ";

export default function Home() {
  return (
    <>
      <div className="min-h-screen mt-14 bg-white">
        <main>
          <Hero />
          <Problems />
          <Features />
          <HowToUse />
          <FAQ />
        </main>
      </div>
    </>
  );
}