import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { waitlistSchema, type WaitlistFormData } from "@/lib/validation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function WaitlistSection() {
  const [formData, setFormData] = useState<Partial<WaitlistFormData>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = waitlistSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (key && typeof key === "string") {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
    toast.success("You're on the list! We'll be in touch soon.");
  };

  if (submitted) {
    return (
      <section id="waitlist" className="py-20 lg:py-28 bg-[#f8fafb]">
        <div className="container">
          <div className="max-w-lg mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-[#39B54A]/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8 text-[#39B54A]" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">You're In!</h2>
            <p className="text-muted-foreground text-lg">
              Thank you for joining the GuruAcademics early access list. We'll notify you as soon as your selected product launches.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="py-20 lg:py-28 bg-[#f8fafb]">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0072BC] mb-3">Early Access</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Be the First to Know
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Join our waitlist to get early access to upcoming products and exclusive updates on our mission.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="fullName" className="text-sm font-medium mb-1.5 block">Full Name *</Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName || ""}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={errors.fullName ? "border-red-400" : ""}
                />
                {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email || ""}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={errors.email ? "border-red-400" : ""}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="phone" className="text-sm font-medium mb-1.5 block">Phone (Optional)</Label>
                <Input
                  id="phone"
                  placeholder="+251 9XX XXX XXXX"
                  value={formData.phone || ""}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="interest" className="text-sm font-medium mb-1.5 block">Product Interest *</Label>
                <Select
                  value={formData.interest}
                  onValueChange={(val) => setFormData({ ...formData, interest: val as WaitlistFormData["interest"] })}
                >
                  <SelectTrigger className={errors.interest ? "border-red-400" : ""}>
                    <SelectValue placeholder="Select a product" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="exit-exam">Guru Exit-Exam</SelectItem>
                    <SelectItem value="g12-exam">Guru G12-Exam</SelectItem>
                    <SelectItem value="courses">Guru Courses</SelectItem>
                    <SelectItem value="tutor">Guru Tutor</SelectItem>
                    <SelectItem value="podcast">Guru Podcast</SelectItem>
                    <SelectItem value="general">General Interest</SelectItem>
                  </SelectContent>
                </Select>
                {errors.interest && <p className="text-xs text-red-500 mt-1">{errors.interest}</p>}
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full guru-gradient text-white border-0 h-12 text-base font-semibold"
            >
              {loading ? "Submitting..." : "Join the Waitlist"}
              {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              We respect your privacy. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
