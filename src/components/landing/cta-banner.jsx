import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-br from-primary to-emerald-600 px-6 py-12 text-center sm:py-16 lg:py-20">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Ready to elevate your coaching?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-white/90">
          Start your free analysis today — no credit card required
        </p>
        <Button size="lg" variant="secondary" className="mt-7">
          Get Started Free
        </Button>
      </div>
    </section>
  );
}