import { useState } from "react";
import * as Icons from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Service } from "../types";

interface ServicesProps {
  services: Service[];
  setCurrentPage: (page: string) => void;
  setSelectedServiceId: (id: string) => void;
}

// Icon mapper helper
function LucideServiceIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name] || Icons.Stethoscope;
  return <IconComponent className={className} />;
}

export default function Services({ services, setCurrentPage, setSelectedServiceId }: ServicesProps) {
  const [filterQuery, setFilterQuery] = useState("");

  const filteredServices = services.filter(s =>
    s.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(filterQuery.toLowerCase())
  );

  const handleBookService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentPage("booking");
    // Scroll to booking form
    setTimeout(() => {
      const el = document.getElementById("booking-form-card");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  return (
    <section id="services-section" className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
            Our Offerings
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Advanced Clinical Services
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            From pain-free root canals to cosmetic veneers and full dental reconstruction, we offer comprehensive services to meet your every need.
          </p>
        </div>

        {/* Local Services Filtering Searchbar */}
        <div className="max-w-md mx-auto mb-12" id="services-search-container">
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
              <Icons.Search size={16} />
            </div>
            <input
              type="text"
              placeholder="Search or filter services (e.g. Whitening, Root Canal)..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all shadow-sm"
            />
            {filterQuery && (
              <button 
                onClick={() => setFilterQuery("")}
                className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <Icons.X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid-list">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                id={`service-${service.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col hover:border-blue-200 dark:hover:border-slate-800 group"
              >
                {/* Service Header Image */}
                <div className="h-44 w-full overflow-hidden bg-gray-50 relative shrink-0">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Backdrop Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  
                  {/* Category floating icon */}
                  <div className="absolute bottom-4 left-4 h-10 w-10 rounded-xl bg-white/90 dark:bg-slate-900/95 backdrop-blur-md text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-md border border-white/50 dark:border-slate-800">
                    <LucideServiceIcon name={service.icon} className="h-5 w-5" />
                  </div>
                </div>

                {/* Service Body Content */}
                <div className="p-6 flex-1 flex flex-col text-left">
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {service.name}
                  </h3>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4 flex-1">
                    {service.description}
                  </p>

                  {/* Estimated Treatment Time */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 dark:bg-slate-800/60 rounded-lg text-[10px] font-bold text-slate-600 dark:text-slate-300 w-fit mb-4 border border-gray-100 dark:border-slate-800">
                    <Icons.Clock size={11} className="text-teal-500" />
                    <span>Duration: {service.estimatedTime}</span>
                  </div>

                  {/* Core Benefits */}
                  <div className="border-t border-gray-100 dark:border-slate-800 pt-4 mb-6">
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-gray-400 mb-2">Key Benefits</h4>
                    <ul className="flex flex-col gap-1.5">
                      {service.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                          <Icons.CheckCircle size={12} className="text-teal-500 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Booking Trigger Button */}
                  <button
                    onClick={() => handleBookService(service.id)}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white text-xs font-semibold rounded-xl transition-all scale-100 active:scale-95 duration-150 cursor-pointer mt-auto"
                  >
                    <Icons.Calendar size={13} />
                    <span>Book Service</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredServices.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-400" id="services-empty-state">
              <Icons.Stethoscope size={40} className="mx-auto mb-2 text-gray-300" />
              <p className="text-sm font-semibold">No services found matching "{filterQuery}"</p>
              <button 
                onClick={() => setFilterQuery("")}
                className="mt-2 text-xs text-blue-600 hover:underline font-medium"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
