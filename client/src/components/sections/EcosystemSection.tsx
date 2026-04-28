const ecosystemNodes = [
  {
    id: "podcast",
    label: "Podcast",
    sublabel: "Awareness",
    emoji: "🎙️",
    description: "Driving awareness for families, students, teachers & policy makers.",
    color: "#8B5CF6",
    angle: 270, // top
  },
  {
    id: "exam",
    label: "Exam",
    sublabel: "Acquisition",
    emoji: "📝",
    description: "Exit-Exam & G12-Exam prep — the entry point for students.",
    color: "#0072BC",
    angle: 18, // top-right
  },
  {
    id: "course",
    label: "Courses",
    sublabel: "Retention",
    emoji: "📚",
    description: "University & high school courses with interactive digital labs.",
    color: "#1a8a5c",
    angle: 90, // bottom-right → bottom
  },
  {
    id: "tutor",
    label: "Tutor",
    sublabel: "Personalization",
    emoji: "👨‍🏫",
    description: "One-on-one tutoring tailored to individual learning needs.",
    color: "#39B54A",
    angle: 162, // bottom-left
  },
  {
    id: "sms-outer",
    label: "SMS",
    sublabel: "Administration",
    emoji: "🏫",
    description: "School Management System — the digital backbone connecting it all.",
    color: "#0072BC",
    angle: 234, // left
  },
];

const RADIUS = 170;
const CX = 240;
const CY = 240;

function polarToXY(angleDeg: number, r: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: CX + r * Math.cos(rad),
    y: CY + r * Math.sin(rad),
  };
}

export default function EcosystemSection() {
  return (
    <section id="ecosystem" className="py-20 lg:py-28 bg-gradient-to-b from-white to-[#f0f7ff]">
      <div className="container">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0072BC] mb-3">The Growth Loop</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            One Ecosystem, Infinite Impact
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Every product feeds the next. Podcast drives awareness, Exams acquire users, Courses retain them, Tutors personalize — all powered by the SMS backbone.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center max-w-5xl mx-auto">
          {/* SVG Diagram */}
          <div className="shrink-0 w-full max-w-[480px] mx-auto lg:mx-0">
            <svg viewBox="0 0 480 480" className="w-full hidden md:block" style={{ overflow: "visible" }}>
              <defs>
                <radialGradient id="smsCenterGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0072BC" />
                  <stop offset="100%" stopColor="#1a8a5c" />
                </radialGradient>
                <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="#0072BC" opacity="0.4" />
                </marker>
              </defs>

              {/* Outer ring */}
              <circle cx={CX} cy={CY} r={RADIUS} fill="none" stroke="#0072BC" strokeWidth="1" strokeOpacity="0.12" strokeDasharray="6 4" />

              {/* Connection lines from center to each node */}
              {ecosystemNodes.map((node) => {
                const outer = polarToXY(node.angle, RADIUS - 28);
                return (
                  <line
                    key={node.id}
                    x1={CX}
                    y1={CY}
                    x2={outer.x}
                    y2={outer.y}
                    stroke={node.color}
                    strokeWidth="1.5"
                    strokeOpacity="0.25"
                    strokeDasharray="5 4"
                    markerEnd="url(#arrow)"
                  />
                );
              })}

              {/* Outer nodes */}
              {ecosystemNodes.map((node) => {
                const pos = polarToXY(node.angle, RADIUS);
                return (
                  <g key={node.id} style={{ cursor: "default" }}>
                    {/* Glow halo */}
                    <circle cx={pos.x} cy={pos.y} r={34} fill={node.color} fillOpacity="0.08" />
                    {/* Node circle */}
                    <circle cx={pos.x} cy={pos.y} r={28} fill={node.color} />
                    {/* Emoji */}
                    <text x={pos.x} y={pos.y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="18">
                      {node.emoji}
                    </text>
                    {/* Label below */}
                    <text x={pos.x} y={pos.y + 42} textAnchor="middle" fontSize="11" fontWeight="700" fill={node.color} fontFamily="Space Grotesk, Inter, sans-serif">
                      {node.label}
                    </text>
                    <text x={pos.x} y={pos.y + 56} textAnchor="middle" fontSize="9" fill="#888" fontFamily="Inter, sans-serif">
                      {node.sublabel}
                    </text>
                  </g>
                );
              })}

              {/* Center SMS node */}
              <circle cx={CX} cy={CY} r={54} fill="url(#smsCenterGrad)" />
              <text x={CX} y={CY - 8} textAnchor="middle" dominantBaseline="middle" fontSize="22" fill="white" fontWeight="800" fontFamily="Space Grotesk, Inter, sans-serif">SMS</text>
              <text x={CX} y={CY + 16} textAnchor="middle" dominantBaseline="middle" fontSize="11" fill="rgba(255,255,255,0.75)" fontFamily="Inter, sans-serif">Backbone</text>
            </svg>

            {/* Mobile: stacked cards */}
            <div className="md:hidden space-y-3">
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border shadow-sm">
                <div className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center text-white text-xl guru-gradient">🏫</div>
                <div>
                  <h4 className="font-heading font-bold text-sm">SMS — Backbone</h4>
                  <p className="text-xs text-muted-foreground">The digital backbone connecting all products.</p>
                </div>
              </div>
              {ecosystemNodes.map((node) => (
                <div key={node.id} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border shadow-sm">
                  <div className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center text-xl" style={{ backgroundColor: node.color }}>
                    {node.emoji}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h4 className="font-heading font-bold text-sm">{node.label}</h4>
                      <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full" style={{ color: node.color, backgroundColor: node.color + "15" }}>{node.sublabel}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{node.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: node descriptions */}
          <div className="flex-1 space-y-4">
            {/* SMS card */}
            <div className="flex gap-4 p-4 rounded-xl bg-white border border-[#0072BC]/20 shadow-sm">
              <div className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center text-lg guru-gradient">🏫</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-heading font-bold text-sm text-foreground">SMS</h4>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0072BC]/10 text-[#0072BC]">Backbone</span>
                </div>
                <p className="text-xs text-muted-foreground">The digital hub for school management — connects attendance, grading, and student data across all products.</p>
              </div>
            </div>
            {ecosystemNodes.map((node) => (
              <div key={node.id} className="flex gap-4 p-4 rounded-xl bg-white border border-border hover:border-current/20 hover:shadow-sm transition-all">
                <div className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center text-lg" style={{ backgroundColor: node.color + "20" }}>
                  <span>{node.emoji}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-heading font-bold text-sm text-foreground">{node.label}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ color: node.color, backgroundColor: node.color + "15" }}>{node.sublabel}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{node.description}</p>
                </div>
              </div>
            ))}

            {/* Flow text */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 text-xs text-muted-foreground border-t border-border">
              <span className="font-semibold" style={{ color: "#8B5CF6" }}>Podcast</span>
              <span>→</span>
              <span className="font-semibold" style={{ color: "#0072BC" }}>Exam</span>
              <span>→</span>
              <span className="font-semibold" style={{ color: "#1a8a5c" }}>Courses</span>
              <span>→</span>
              <span className="font-semibold" style={{ color: "#39B54A" }}>Tutor</span>
              <span>→ loop repeats</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
