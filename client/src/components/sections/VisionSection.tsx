import { ASSETS } from "@/lib/constants";
import { Globe, MapPin, Rocket } from "lucide-react";

const milestones = [
  {
    icon: MapPin,
    period: "2 Years",
    region: "Ethiopia",
    description: "Dominate the Ethiopian EdTech market with Exit-Exam, G12-Exam, and SMS products serving 50,000+ students.",
    color: "#0072BC",
  },
  {
    icon: Rocket,
    period: "5 Years",
    region: "East Africa",
    description: "Expand to Kenya, Tanzania, Uganda, and Rwanda — adapting our platform to regional exam systems and curricula.",
    color: "#1a8a5c",
  },
  {
    icon: Globe,
    period: "10 Years",
    region: "Pan-Africa",
    description: "Become the leading Pan-African educational Super App, serving millions of students across the continent.",
    color: "#39B54A",
  },
];

export default function VisionSection() {
  return (
    <section id="vision" className="py-20 lg:py-28 bg-white">
      <div className="container">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0072BC] mb-3">Our Vision & Mission</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            From Ethiopia to Africa
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We believe every student in Africa deserves access to world-class exam preparation and learning tools. Our mission is to build the infrastructure that makes this possible.
          </p>
        </div>

        {/* Image + milestones */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={ASSETS.farmerFamily}
                alt="Ethiopian family eager for education"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-border">
              <p className="font-heading font-bold text-2xl guru-gradient-text">2 → 5 → 10</p>
              <p className="text-xs text-muted-foreground">Year Expansion Plan</p>
            </div>
          </div>

          {/* Right: milestones */}
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={m.region} className="flex gap-5">
                <div className="shrink-0">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: m.color + "15" }}
                  >
                    <m.icon className="h-6 w-6" style={{ color: m.color }} />
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-px h-8 mx-auto mt-2 bg-border" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <span
                      className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: m.color }}
                    >
                      {m.period}
                    </span>
                    <h3 className="font-heading font-bold text-lg text-foreground">{m.region}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
