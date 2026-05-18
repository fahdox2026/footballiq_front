import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

export function Testimonial() {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Card className="p-8 sm:p-12">
          <Quote className="h-7 w-7 text-primary/40" />
          <p className="mt-4 text-center text-xl font-medium leading-relaxed sm:text-2xl">
            FootballIQ transformed how we prepare for matches. What used to take
            hours now takes minutes.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-700">
              MT
            </div>
            <div>
              <p className="text-sm font-semibold">Mohamed Trainer</p>
              <p className="text-xs text-muted-foreground">
                Head Coach, FC Atlas
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}