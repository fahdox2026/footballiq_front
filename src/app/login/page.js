import { StatsSidebar } from "@/components/login/stats-sidebar";
import { MobileBanner } from "@/components/login/mobile-banner";
import { LoginForm } from "@/components/login/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background lg:flex-row">
      <StatsSidebar />
      <MobileBanner />
      <LoginForm />
    </main>
  );
}