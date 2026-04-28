import { FINANCIALS } from "@/lib/constants";
import { TrendingUp, Users, CreditCard } from "lucide-react";

export default function FinancialsSection() {
  return (
    <section id="financials" className="py-20 lg:py-28 bg-white">
      <div className="container">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0072BC] mb-3">Investment Opportunity</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Year 1 Projections
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A clear path to profitability with strong unit economics and a growing addressable market.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Key metrics + allocation */}
          <div className="space-y-8">
            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Users, label: "Total Users", value: FINANCIALS.year1.totalUsers, color: "#0072BC" },
                { icon: CreditCard, label: "Paid Subscribers", value: FINANCIALS.year1.paidSubscribers, color: "#1a8a5c" },
                { icon: TrendingUp, label: "Projected Revenue", value: FINANCIALS.year1.projectedRevenue, color: "#39B54A" },
              ].map((metric) => (
                <div key={metric.label} className="text-center p-4 rounded-xl border border-border bg-white">
                  <metric.icon className="h-6 w-6 mx-auto mb-2" style={{ color: metric.color }} />
                  <p className="font-heading text-xl sm:text-2xl font-bold" style={{ color: metric.color }}>{metric.value}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 uppercase tracking-wider font-medium">{metric.label}</p>
                </div>
              ))}
            </div>

            {/* Business model */}
            <div className="bg-[#f8fafb] rounded-xl p-6 border border-border">
              <h4 className="font-heading font-bold text-sm mb-4">Freemium Pricing Model</h4>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { tier: "Free", price: "0 ETB", features: "Basic practice questions" },
                  { tier: "Basic", price: "300 ETB/yr", features: "Full mock exams + analytics" },
                  { tier: "Premium", price: "500 ETB/yr", features: "All features + tutor access" },
                ].map((plan) => (
                  <div key={plan.tier} className={`p-3 rounded-lg border ${plan.tier === "Premium" ? "border-[#0072BC]/30 bg-[#0072BC]/5" : "border-border bg-white"}`}>
                    <p className="font-heading font-bold text-xs text-foreground">{plan.tier}</p>
                    <p className="font-heading font-bold text-lg text-[#0072BC] mt-1">{plan.price}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{plan.features}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Investment ask + allocation */}
          <div className="space-y-6">
            {/* The Ask */}
            <div className="guru-gradient rounded-2xl p-8 text-white">
              <p className="text-sm font-medium text-white/80 mb-2">We Are Raising</p>
              <p className="font-heading text-4xl sm:text-5xl font-bold mb-2">{FINANCIALS.investmentAsk}</p>
              <p className="text-sm text-white/70">Seed round to accelerate product development and market expansion</p>
            </div>

            {/* Allocation */}
            <div className="bg-white rounded-xl p-6 border border-border">
              <h4 className="font-heading font-bold text-sm mb-5">Fund Allocation</h4>
              <div className="space-y-3">
                {FINANCIALS.allocation.map((item) => (
                  <div key={item.category}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-foreground font-medium">{item.category}</span>
                      <span className="text-sm font-bold" style={{ color: item.color }}>{item.percentage}%</span>
                    </div>
                    <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
