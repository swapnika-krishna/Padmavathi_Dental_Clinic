import { Check, Target, Eye, ShieldCheck, HeartPulse, UserCheck, Star } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const benefits = [
    { title: "Experienced Doctors", desc: "Our surgeons have 15+ years of extensive clinical practice in oral diagnostics and procedures." },
    { title: "Affordable Prices", desc: "Transparent treatments with absolutely honest pricing and no hidden clinic fees." },
    { title: "Hygienic Environment", desc: "Strict world-class multi-level autoclaving and hygiene protocols for ultimate safety." },
    { title: "Advanced Technology", desc: "Fully equipped with digital X-rays, painless lasers, and state-of-the-art cleaning chairs." },
    { title: "Personalized Treatment", desc: "Custom cosmetic or health treatment plans tailored exclusively to your oral anatomy." },
    { title: "Friendly Staff", desc: "A compassionate, warm support team committed to keeping you stress-free and relaxed." }
  ];

  return (
    <section id="about-section" className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
            Who We Are
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Padmavathi Dental Clinic
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            Padmavathi Dental Clinic provides comprehensive dental care with patient-focused treatment, advanced equipment, and personalized care for every smile. Located in Saidabad, Hyderabad, we are proud to be the trusted family clinic for thousands of happy patients.
          </p>
        </div>

        {/* Mission & Vision Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" id="about-mission-vision">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-blue-50/50 dark:bg-slate-800/40 border border-blue-100/50 dark:border-slate-800/80 text-left flex flex-col sm:flex-row gap-5 items-start"
          >
            <div className="p-4 bg-blue-600 text-white rounded-2xl shadow-md shrink-0">
              <Target size={24} />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white mb-2">Our Mission</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Our mission is to deliver world-class dental care that is highly personalized, affordable, and accessible. We strive to improve lives by creating healthy, beautiful smiles through precision dentistry, gentle treatment, and continuous medical innovation.
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-teal-50/40 dark:bg-slate-800/40 border border-teal-100/30 dark:border-slate-800/80 text-left flex flex-col sm:flex-row gap-5 items-start"
          >
            <div className="p-4 bg-teal-500 text-white rounded-2xl shadow-md shrink-0">
              <Eye size={24} />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white mb-2">Our Vision</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                To be recognized as the premier dental clinic in Hyderabad, where healthcare is practiced with deep integrity and clinical mastery. We envision a community free of dental anxiety, where preventive care is built into everyday life.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Benefits Grid Section ("Why Choose Us") */}
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-3xl p-8 sm:p-12 text-left">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:w-1/2">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-100/60 dark:bg-blue-950/50 px-3 py-1 rounded-full uppercase tracking-wider">
                Benefits
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-3 mb-4">
                Why Patients Choose Padmavathi
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                From our state-of-the-art sterilization techniques to our compassionate chair-side manners, every single detail of your experience has been designed to provide you with safe, professional, and trustworthy care.
              </p>
              
              <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-yellow-100 dark:bg-yellow-950/40 text-yellow-500 rounded-xl">
                  <Star size={24} fill="currentColor" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Rated 4.9 out of 5 Stars</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Verified by 44 patient reviews on Google Maps for orthodontic quality.</p>
                </div>
              </div>
            </div>

            {/* Right Grid Column (The requested benefits) */}
            <div className="lg:w-1/2 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="about-benefits-grid">
                {benefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex gap-3"
                  >
                    <div className="h-6 w-6 rounded-full bg-teal-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={14} className="stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{benefit.title}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
