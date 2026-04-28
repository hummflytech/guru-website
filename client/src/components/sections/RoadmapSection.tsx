import { ROADMAP } from "@/lib/constants";
import { CheckCircle2, Circle, Clock } from "lucide-react";

function StatusIcon({ status }: { status: string }) {
  if (status === "active") return <CheckCircle2 className="h-5 w-5 text-[#39B54A]" />;
  if (status === "upcoming") return <Clock className="h-5 w-5 text-[#0072BC]" />;
  return <Circle className="h-5 w-5 text-muted-foreground/40" />;
}

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="py-20 lg:py-28 bg-gradient-to-b from-[#f0f7ff] to-white">
      <div className="container">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0072BC] mb-3">Product Roadmap</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            From Pilot to Pan-Africa
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A phased approach to building the most comprehensive educational platform on the continent.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {/* Desktop timeline */}
          <div className="hidden md:grid grid-cols-4 gap-6">
            {ROADMAP.map((phase, i) => (
              <div key={phase.phase} className="relative">
                {/* Connector line */}
                {i < ROADMAP.length - 1 && (
                  <div className="absolute top-6 left-[calc(50%+24px)] right-0 h-0.5 bg-border z-0" />
                )}
                <div className={`relative z-10 p-5 rounded-2xl border transition-all ${
                  phase.status === "active"
                    ? "bg-[#0072BC]/5 border-[#0072BC]/30 shadow-sm"
                    : phase.status === "upcoming"
                    ? "bg-white border-border hover:border-[#0072BC]/20 hover:shadow-sm"
                    : "bg-white border-border/60"
                }`}>
                  <div className="flex items-center gap-2 mb-3">
                    <StatusIcon status={phase.status} />
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{phase.phase}</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-foreground mb-1">{phase.title}</h3>
                  <p className="text-xs font-medium text-[#0072BC] mb-3">{phase.period}</p>
                  <ul className="space-y-1.5">
                    {phase.items.map((item) => (
                      <li key={item} className="text-xs text-muted-foreground flex items-start gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-muted-foreground/40 mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile timeline */}
          <div className="md:hidden space-y-4">
            {ROADMAP.map((phase, i) => (
              <div key={phase.phase} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <StatusIcon status={phase.status} />
                  {i < ROADMAP.length - 1 && <div className="w-0.5 flex-1 bg-border mt-2" />}
                </div>
                <div className={`flex-1 p-4 rounded-xl border mb-2 ${
                  phase.status === "active" ? "bg-[#0072BC]/5 border-[#0072BC]/30" : "bg-white border-border"
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{phase.phase}</span>
                    <span className="text-xs font-medium text-[#0072BC]">{phase.period}</span>
                  </div>
                  <h3 className="font-heading font-bold text-sm text-foreground mb-2">{phase.title}</h3>
                  <ul className="space-y-1">
                    {phase.items.map((item) => (
                      <li key={item} className="text-xs text-muted-foreground flex items-start gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-muted-foreground/40 mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
