import { ASSETS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white/70">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img src={ASSETS.logo} alt="GuruAcademics" className="h-10 w-10 rounded-lg" />
              <span className="font-heading font-bold text-lg text-white">GuruAcademics</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Shaping the future of Ethiopian and African education through technology, one student at a time.
            </p>
            <p className="text-xs text-white/40">Addis Ababa, Ethiopia</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wider">Products</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#products" className="hover:text-white transition-colors">Guru Exit-Exam</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Guru G12-Exam</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Guru Courses</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Guru Tutor</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Guru Podcast</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">School Management</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#vision" className="hover:text-white transition-colors">Our Vision</a></li>
              <li><a href="#team" className="hover:text-white transition-colors">Team</a></li>
              <li><a href="#roadmap" className="hover:text-white transition-colors">Roadmap</a></li>
              <li><a href="#financials" className="hover:text-white transition-colors">Investors</a></li>
              <li><a href="#research" className="hover:text-white transition-colors">Research</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wider">Get in Touch</h4>
            <ul className="space-y-2.5 text-sm">
              <li>info@guruacademics.com</li>
              <li>+251 9XX XXX XXXX</li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-xs font-bold text-white">in</a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-xs font-bold text-white">X</a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-xs font-bold text-white">tg</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} GuruAcademics. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
