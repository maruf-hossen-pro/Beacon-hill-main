// app/page.tsx
import HeroSection from "@/components/hero-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* ✅ Your animated hero stays here */}
      <HeroSection />

      {/* ⬇️ Add back any other home sections you had */}
      {/* <Features /> */}
      {/* <Testimonials /> */}
      {/* <FooterCTA /> */}
    </main>
  );
}
