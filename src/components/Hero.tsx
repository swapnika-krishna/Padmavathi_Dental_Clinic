import { Calendar, PhoneCall, Star, CheckCircle, Users, Trophy, Award, ThumbsUp } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  setCurrentPage: (page: string) => void;
  onOpenBookingModal: () => void;
}

export default function Hero({ setCurrentPage, onOpenBookingModal }: HeroProps) {
  const quickCards = [
    { title: "Experienced Doctors", desc: "Expert specialists in cosmetic, implant, and surgical dental care.", color: "border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400" },
    { title: "Modern Equipment", desc: "Equipped with advanced digital imaging, lasers, and painless scaling.", color: "border-teal-500/20 bg-teal-50/50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400" },
    { title: "Affordable Treatments", desc: "Honest, patient-focused prices with no hidden consultation costs.", color: "border-indigo-500/20 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400" },
    { title: "Emergency Care", desc: "Immediate visual diagnostic checkups and treatment for severe pain.", color: "border-red-500/20 bg-red-50/50 dark:bg-red-950/20 text-red-600 dark:text-red-400" }
  ];

  const stats = [
    { id: "stat-1", count: "5000+", label: "Happy Patients", icon: Users, desc: "Smiles restored" },
    { id: "stat-2", count: "15+", label: "Years Experience", icon: Award, desc: "In clinical practice" },
    { id: "stat-3", count: "44+", label: "Google Reviews", icon: Star, desc: "Rated 4.9 out of 5" },
    { id: "stat-4", count: "100%", label: "Patient Satisfaction", icon: ThumbsUp, desc: "Our highest focus" }
  ];

  return (
    <section id="hero-section" className="relative bg-gradient-to-b from-blue-50/40 via-white to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 overflow-hidden pt-6 md:pt-12 pb-16">
      
      {/* Decorative ambient background blur lights */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-200/40 dark:bg-blue-900/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-teal-200/40 dark:bg-teal-900/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Main Hero Row Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Trust Pilot / Google Rating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 rounded-full mb-6 cursor-pointer hover:bg-blue-100/50 dark:hover:bg-blue-900/60 transition-colors"
              onClick={() => setCurrentPage("reviews")}
              id="hero-google-badge"
            >
              <div className="flex items-center gap-0.5 text-yellow-500 dark:text-yellow-400">
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
              </div>
              <span className="text-[11px] font-bold text-blue-900 dark:text-blue-300">
                ⭐ 4.9 Rating (44 Happy Google Reviews)
              </span>
            </motion.div>

            {/* Main Catchy Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6"
              id="hero-heading"
            >
              Healthy Smiles <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400">
                Begin Here
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed mb-8"
              id="hero-subheading"
            >
              Providing premium and quality dental care with advanced technology, state-of-the-art equipment, and experienced specialists. Your dental wellness is our lifelong priority.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto"
              id="hero-ctas"
            >
              <button
                onClick={onOpenBookingModal}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-200 dark:shadow-none hover:shadow-xl transition-all scale-100 active:scale-95 duration-150 cursor-pointer"
              >
                <Calendar size={16} />
                <span>Book Appointment</span>
              </button>
              <button
                onClick={() => setCurrentPage("contact")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-700/60 font-semibold text-sm rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm transition-all cursor-pointer"
              >
                <PhoneCall size={16} />
                <span>Contact Us</span>
              </button>
            </motion.div>

          </div>

          {/* Right Column Image Representation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
            id="hero-image-wrapper"
          >
            {/* Interactive Image Frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" 
                alt="Happy family smiling in clinic" 
                className="w-full h-[320px] sm:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Overlapping Clinic Signboard Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3 shadow-lg border border-white/50 dark:border-slate-800">
                <div className="p-2 bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 rounded-xl">
                  <Award size={20} />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">Padmavathi Dental</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Serving Saidabad and Hyderabad families beautifully</p>
                </div>
              </div>
            </div>
            
            {/* Visual highlight rings */}
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl -z-10 rotate-12" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-teal-100 dark:bg-teal-900/30 rounded-full -z-10" />
          </motion.div>

        </div>

        {/* Quick Core Cards (Row) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16" id="hero-quick-cards">
          {quickCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`p-5 rounded-2xl border ${card.color} text-left flex items-start gap-3.5 hover:shadow-md transition-all duration-300`}
            >
              <CheckCircle size={22} className="shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-1">{card.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics Board */}
        <div className="mt-20 border-t border-gray-100 dark:border-slate-800 pt-16">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Our Clinic Statistics</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">A track record of excellence in oral care</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8" id="hero-stats">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm text-center relative group hover:border-blue-200 dark:hover:border-slate-700 transition-colors"
                >
                  <div className="inline-flex p-3 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded-xl mb-3 group-hover:scale-110 transition-transform">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">{stat.count}</h3>
                  <p className="font-sans text-xs font-bold text-slate-700 dark:text-slate-300 mb-0.5">{stat.label}</p>
                  <p className="text-[10px] text-gray-400">{stat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
