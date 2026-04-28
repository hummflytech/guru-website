import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 guru-gradient" />
      {/* Overlay pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 40%),
                          radial-gradient(circle at 50% 80%, rgba(255,255,255,0.08) 0%, transparent 60%)`
      }} />
      {/* Geometric shapes */}
      <div className="absolute top-20 right-10 w-64 h-64 border border-white/10 rounded-full" />
      <div className="absolute bottom-20 left-10 w-48 h-48 border border-white/5 rounded-full" />
      <div className="absolute top-1/3 right-1/4 w-32 h-32 border border-white/5 rotate-45" />

      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Now in Pilot Testing
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
            Shaping the Future of{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Ethiopian and African</span>
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-white/30 rounded-full" />
            </span>{" "}
            Education
          </h1>

          {/* Sub-headline */}
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            A connected ecosystem of learning products — from exam prep to courses to tutoring — built to close the preparation gap for millions of students.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => document.querySelector("#waitlist")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-white text-[#0072BC] hover:bg-white/90 font-semibold px-8 h-12 text-base"
            >
              Get Early Access
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.querySelector("#ecosystem")?.scrollIntoView({ behavior: "smooth" })}
              className="border-white/30 text-white hover:bg-white/10 font-medium px-8 h-12 text-base bg-transparent"
            >
              <Play className="mr-2 h-4 w-4" />
              Explore Our Ecosystem
            </Button>
          </div>

          {/* Stats bar */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { value: "200K+", label: "Students/Year" },
              { value: "6", label: "Products" },
              { value: "10yr", label: "Pan-Africa Vision" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs sm:text-sm text-white/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80V40C240 10 480 0 720 20C960 40 1200 50 1440 30V80H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
