import { Calendar, Languages, Clock, GraduationCap, Award, Check } from "lucide-react";
import { motion } from "motion/react";
import { Doctor } from "../types";

interface DoctorsProps {
  doctors: Doctor[];
  setCurrentPage: (page: string) => void;
  setSelectedDoctorId: (id: string) => void;
}

export default function Doctors({ doctors, setCurrentPage, setSelectedDoctorId }: DoctorsProps) {
  
  const handleBookDoctor = (doctorId: string) => {
    setSelectedDoctorId(doctorId);
    setCurrentPage("booking");
    // Scroll to booking form
    setTimeout(() => {
      const el = document.getElementById("booking-form-card");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  return (
    <section id="doctors-section" className="py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Our Specialists
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Meet Our Experienced Dentists
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Our expert dentists bring together advanced degrees, rigorous sanitization practices, and years of clinical mastery to give you a pain-free, healthy smile.
          </p>
        </div>

        {/* Doctor Grid / Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto" id="doctors-list-grid">
          {doctors.map((doctor, idx) => (
            <motion.div
              key={doctor.id}
              id={`doctor-${doctor.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-left shadow-md hover:shadow-xl transition-all flex flex-col md:flex-row gap-6 items-start relative overflow-hidden group"
            >
              {/* Doctor Photo */}
              <div className="w-full md:w-44 h-56 md:h-56 rounded-2xl overflow-hidden shadow-inner shrink-0 bg-gray-50 border border-gray-100 dark:border-slate-800 relative">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2.5 left-2.5 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                  {doctor.experience} Exp
                </span>
              </div>

              {/* Doctor Details */}
              <div className="flex-1 flex flex-col h-full w-full">
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {doctor.name}
                  </h3>
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-600 bg-teal-50 dark:bg-teal-950/40 dark:text-teal-400 px-2.5 py-0.5 rounded-full border border-teal-100/30">
                    <GraduationCap size={12} />
                    <span>{doctor.qualification}</span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {doctor.specialization.map((spec, sIdx) => (
                    <span 
                      key={sIdx}
                      className="text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Bio text */}
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4 flex-1">
                  {doctor.bio}
                </p>

                {/* Doctor Metadata */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-[11px] text-slate-600 dark:text-slate-400 border-t border-gray-100 dark:border-slate-800 pt-4">
                  <div className="flex items-center gap-2">
                    <Clock size={13} className="text-teal-500 shrink-0" />
                    <span className="truncate">Availability: Mon - Sat</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Languages size={13} className="text-blue-500 shrink-0" />
                    <span>Languages: {doctor.languages.join(", ")}</span>
                  </div>
                </div>

                {/* Book Doctor Button */}
                <button
                  onClick={() => handleBookDoctor(doctor.id)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white text-xs font-semibold rounded-xl shadow-md transition-all scale-100 active:scale-95 cursor-pointer mt-auto"
                >
                  <Calendar size={13} />
                  <span>Request Dr. {doctor.name.split(" ").slice(-2).join(" ")}</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
