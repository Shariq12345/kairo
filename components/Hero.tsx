"use client";

import Link from "next/link";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TypingAnimation } from "./ui/typing-animation";

const Hero = () => {
  return (
    <section className="relative min-h-svh w-full overflow-hidden flex items-center justify-center px-4">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-primary/3 to-background" />
      <div className="absolute inset-0 bg-[url('/noise.png')]" />

      {/* Abstract accent */}
      <div className="absolute bottom-1/4 left-[-15%] w-160 h-24 bg-primary/10 blur-3xl opacity-30" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-6 sm:gap-8 py-24">
        {/* Headline */}
        <h1 className="font-semibold tracking-tight leading-[1.02] text-[clamp(3rem,8vw,7.5rem)]">
          Wear the
          <span className="block font-light italic opacity-90">
            <span className="inline-block">
              <TypingAnimation
                showCursor={false}
                words={["Moment", "Mood", "Era"]}
                loop
                typeSpeed={100}
                deleteSpeed={150}
                pauseDelay={2000}
              />
            </span>
          </span>
        </h1>

        {/* Subtext */}
        <p className="max-w-xl text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed">
          Thoughtfully designed pieces for everyday expression
        </p>

        {/* CTA */}
        <div className="pt-4">
          <Button
            asChild
            size="lg"
            className="group rounded-full px-8 py-6 text-sm tracking-wide transition-colors duration-200"
          >
            <Link href="/shop" className="flex items-center gap-2">
              View Collection
              <MoveRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        {/* Trust / culture line */}
        <p className="pt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Limited Drops • Designed in India
        </p>
      </div>
    </section>
  );
};

export default Hero;
