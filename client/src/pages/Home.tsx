import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StreamSection } from "@/components/StreamSection";
import { FinancialDashboard } from "@/components/FinancialDashboard";
import { DonationTiers } from "@/components/DonationTiers";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/use-auth";

export default function Home() {
  const { isLoading: isAuthLoading } = useAuth();

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <p className="text-muted-foreground font-medium animate-pulse">Loading Radical Transparency...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col font-body selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StreamSection />
        <FinancialDashboard />
        <DonationTiers />
      </main>
      <Footer />
    </div>
  );
}
