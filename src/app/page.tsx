import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HistorySection from "@/components/HistorySection";
import SeafoodSection from "@/components/SeafoodSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HistorySection />
        <SeafoodSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
