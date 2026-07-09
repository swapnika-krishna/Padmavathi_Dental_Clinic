import { Star, Smile, MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="main-footer" className="bg-slate-900 text-slate-400 font-sans border-t border-slate-800">
      
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand & Google Rating Badge (Span 4) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div 
              onClick={() => handleNavigation("home")}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center text-white">
                <Smile size={20} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base leading-tight text-white">
                  Padmavathi
                </span>
                <span className="text-[10px] font-semibold tracking-widest text-teal-400 uppercase leading-none">
                  Dental Clinic
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              "Your Smile, Our Priority." Padmavathi Dental Clinic is dedicated to providing high-quality dental diagnostics and restorative, cosmetic, and surgical treatments with complete medical integrity.
            </p>

            {/* Google rating footer box */}
            <div className="p-4 bg-slate-800/50 border border-slate-800 rounded-2xl w-fit flex items-center gap-3">
              <div className="h-10 w-10 bg-yellow-500/10 text-yellow-500 rounded-xl flex items-center justify-center">
                <Star size={20} fill="currentColor" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white">⭐ 4.9 / 5</span>
                  <span className="text-[10px] bg-slate-700 text-white px-1.5 py-0.5 rounded font-bold">Google</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Based on 44 Patient Reviews</p>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links (Span 2) */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="flex flex-col gap-2.5 text-xs font-medium">
              {["home", "about", "doctors", "timings", "reviews", "gallery", "contact", "faq"].map((page) => (
                <li key={page}>
                  <button
                    onClick={() => handleNavigation(page)}
                    className="hover:text-blue-400 capitalize transition-colors text-left"
                  >
                    {page === "faq" ? "FAQs" : page === "about" ? "About Us" : page === "contact" ? "Contact Us" : page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services (Span 3) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">Our Services</h4>
            <ul className="flex flex-col gap-2.5 text-xs font-medium">
              {[
                { id: "teeth-whitening", label: "Teeth Whitening" },
                { id: "dental-implants", label: "Dental Implants" },
                { id: "root-canal", label: "Root Canal Treatment" },
                { id: "teeth-cleaning", label: "Teeth Scaling & Cleaning" },
                { id: "children-dentistry", label: "Children Dentistry" },
                { id: "laser-dentistry", label: "Laser Treatments" }
              ].map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => {
                      handleNavigation("services");
                      setTimeout(() => {
                        const el = document.getElementById(`service-${s.id}`);
                        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                      }, 400);
                    }}
                    className="hover:text-blue-400 transition-colors text-left"
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Timings & Address (Span 3) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">Contact & Hours</h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex gap-2">
                <MapPin size={15} className="text-teal-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  Sayeedabad Road, Beside Union Bank, Saidabad, Hyderabad, Telangana – 500059
                </span>
              </li>
              <li className="flex gap-2">
                <Phone size={15} className="text-teal-400 shrink-0" />
                <span className="font-bold text-white">
                  <a href="tel:+918555832690" className="hover:underline">+91 85558 32690</a>
                </span>
              </li>
              <li className="flex gap-2">
                <Clock size={15} className="text-teal-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-slate-400">
                  <p className="font-semibold text-slate-300">Mon - Sat Operating Hours:</p>
                  <p>09:00 AM – 01:30 PM</p>
                  <p>06:00 PM – 09:00 PM</p>
                  <p className="text-red-400 font-bold">Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Legal Sub-Footer Bar */}
      <div className="border-t border-slate-800 bg-slate-950 py-6 text-xs text-slate-500 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div>
            <p>© {currentYear} Padmavathi Dental Clinic. All Rights Reserved. Designed for Saidabad, Hyderabad.</p>
          </div>
          <div className="flex gap-6">
            <button onClick={() => alert("Privacy Policy: All medical and appointment data is treated under strict patient confidentiality standards.")} className="hover:text-blue-400 transition-colors">Privacy Policy</button>
            <button onClick={() => alert("Terms & Conditions: Appointments scheduled online are requests subject to clinical roster availability.")} className="hover:text-blue-400 transition-colors">Terms & Conditions</button>
            <button onClick={() => handleNavigation("admin")} className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-teal-500" />
              <span>Staff Login</span>
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
