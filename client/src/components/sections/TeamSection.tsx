import { Linkedin } from "lucide-react";

const TEAM = [
  {
    name: "Habtamu",
    role: "CEO & Co-Founder",
    initial: "H",
    bio: "Visionary leader driving GuruAcademics' mission to democratize quality education across Africa.",
    gradient: "from-[#0072BC] to-[#1a8a5c]",
  },
  {
    name: "Natnael",
    role: "CTO & Co-Founder",
    initial: "N",
    bio: "Full-stack architect building scalable EdTech systems that serve thousands of students daily.",
    gradient: "from-[#39B54A] to-[#1a8a5c]",
  },
  {
    name: "Ermias",
    role: "Product Lead",
    initial: "E",
    bio: "User-obsessed product thinker translating student pain points into seamless digital experiences.",
    gradient: "from-[#1a8a5c] to-[#0072BC]",
  },
  {
    name: "Gutu",
    role: "Engineering",
    initial: "G",
    bio: "Backend engineer and systems thinker ensuring our platform's reliability and performance at scale.",
    gradient: "from-[#0072BC] to-[#5cc4e8]",
  },
  {
    name: "Dawit",
    role: "Marketing & Growth",
    initial: "D",
    bio: "Growth strategist connecting GuruAcademics with students, institutions, and partner organizations.",
    gradient: "from-[#5cc4e8] to-[#39B54A]",
  },
  {
    name: "Kaleab",
    role: "Operations",
    initial: "K",
    bio: "Operations lead ensuring smooth execution from campus partnerships to content delivery pipelines.",
    gradient: "from-[#39B54A] to-[#0072BC]",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-20 lg:py-28 bg-gradient-to-b from-[#f8fafb] to-white">
      <div className="container">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0072BC] mb-3">Our Team</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            The People Behind the Mission
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Six passionate individuals committed to transforming how students learn and prepare across Ethiopia and beyond.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="group bg-white rounded-2xl border border-border p-6 hover:shadow-lg hover:border-[#0072BC]/20 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                {/* Avatar */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-heading font-bold text-2xl shadow-md group-hover:scale-105 transition-transform shrink-0`}
                >
                  {member.initial}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-foreground">{member.name}</h4>
                  <p className="text-xs font-semibold text-[#0072BC] mt-0.5">{member.role}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <p className="text-center text-muted-foreground text-sm mt-12">
          Interested in joining the mission?{" "}
          <a href="mailto:info@guruacademics.com" className="text-[#0072BC] font-medium hover:underline">
            Get in touch →
          </a>
        </p>
      </div>
    </section>
  );
}
