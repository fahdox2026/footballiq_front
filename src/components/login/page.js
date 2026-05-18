import { StatsSidebar } from "@/components/login/stats-sidebar";
import { MobileBanner } from "@/components/login/mobile-banner";
import { LoginForm } from "@/components/login/login-form";

export const metadata = {
  title: "Sign In — FootballIQ",
  description: "Sign in to your FootballIQ coaching account",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background lg:flex-row">
      {/* Left: Stats sidebar (desktop only) */}
      <StatsSidebar />

      {/* Mobile/Tablet top banner */}
      <MobileBanner />

      {/* Right: Login form */}
      <LoginForm />
    </main>
  );
}