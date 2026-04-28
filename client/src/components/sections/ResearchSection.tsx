import { ASSETS, RESEARCH_DATA } from "@/lib/constants";
import { AlertTriangle, TrendingDown } from "lucide-react";

export default function ResearchSection() {
  return (
    <section id="research" className="py-20 lg:py-28 bg-white">
      <div className="container">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0072BC] mb-3">The Problem We Solve</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            The Exit Exam Crisis
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Over 200,000 students take the university exit exam each year. Without structured digital preparation tools, failure rates remain alarmingly high — especially in rural universities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: image + stat callout */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={ASSETS.stressedStudent}
                alt="Ethiopian student stressed about exit exam"
                className="w-full h-[320px] object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-red-50 rounded-xl p-5 border border-red-100">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-red-600">Rural Universities</span>
                </div>
                <p className="font-heading text-3xl font-bold text-red-600">22%</p>
                <p className="text-xs text-red-500/80 mt-1">Lowest pass rate recorded</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-5 border border-amber-100">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className="h-5 w-5 text-amber-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">Urban Universities</span>
                </div>
                <p className="font-heading text-3xl font-bold text-amber-600">41%</p>
                <p className="text-xs text-amber-500/80 mt-1">Highest pass rate recorded</p>
              </div>
            </div>
          </div>

          {/* Right: data tables */}
          <div className="space-y-6">
            {/* Urban table */}
            <div className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="px-5 py-3 bg-[#0072BC]/5 border-b border-border">
                <h4 className="font-heading font-bold text-sm text-[#0072BC] flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#0072BC]" />
                  Urban (City) Universities
                </h4>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-5 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">College / Department</th>
                    <th className="text-right px-5 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pass Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {RESEARCH_DATA.urban.map((row) => (
                    <tr key={row.college} className="border-b border-border/50 last:border-0">
                      <td className="px-5 py-3 text-foreground">{row.college}</td>
                      <td className="px-5 py-3 text-right">
                        <span className="font-bold text-[#0072BC]">{row.passRate}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Rural table */}
            <div className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="px-5 py-3 bg-red-50 border-b border-border">
                <h4 className="font-heading font-bold text-sm text-red-600 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  Rural (Remote) Universities
                </h4>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-5 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">College / Department</th>
                    <th className="text-right px-5 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pass Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {RESEARCH_DATA.rural.map((row) => (
                    <tr key={row.college} className="border-b border-border/50 last:border-0">
                      <td className="px-5 py-3 text-foreground">{row.college}</td>
                      <td className="px-5 py-3 text-right">
                        <span className="font-bold text-red-600">{row.passRate}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-muted-foreground text-right">
              Source: {RESEARCH_DATA.source}
            </p>

            {/* Competitor callout */}
            <div className="bg-muted/50 rounded-xl p-5 border border-border">
              <h4 className="font-heading font-bold text-sm mb-2">What Exists Today?</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Telegram channels and bots post questions, but it is a hassle for students to find their department-specific exams. Printed booklets lack timed practice and analytics. <strong className="text-foreground">Neither offers structured, blueprint-aligned mock exams with real-time performance tracking.</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
