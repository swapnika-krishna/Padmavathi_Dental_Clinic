import { useState, useEffect } from "react";
import { 
  Smile, Phone, Calendar, ArrowRight, MessageSquare, ChevronLeft, ChevronRight, 
  CheckCircle, ShieldAlert, Award, Star, Clock, X 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Doctor, Service } from "./types";

// Component Imports
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Doctors from "./components/Doctors";
import Booking from "./components/Booking";
import Timings from "./components/Timings";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Prefill states for appointment booking
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>("");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");

  // Modal Popup states
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);

  // Testimonials Carousel Index
  const [testimonialIndex, setTestimonialIndex] = useState<number>(0);

  // Fetch doctors and services on mount
  const fetchDoctorsAndServices = () => {
    setLoading(true);
    Promise.all([
      fetch("/api/doctors").then((res) => res.json()),
      fetch("/api/services").then((res) => res.json())
    ])
      .then(([docData, serviceData]) => {
        setDoctors(docData);
        setServices(serviceData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading doctors and services", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDoctorsAndServices();
    // Initialize dark mode from localStorage
    const savedTheme = localStorage.getItem("padma_theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    }
  }, []);

  // Sync dark mode class with HTML tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("padma_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("padma_theme", "light");
    }
  }, [darkMode]);

  // Home Page Testimonials list (simulated Google Reviews)
  const homeTestimonials = [
    { author: "Sai Kumar", text: "Quality treatment and friendly staff. Dr. D. Vijaya Kumar is extremely knowledgeable.", rating: 5, date: "2026-06-15" },
    { author: "Lakshmi Prasanna", text: "Very experienced doctor and excellent service. Extremely clean clinic hygiene.", rating: 5, date: "2026-06-28" },
    { author: "Rajesh K.", text: "Affordable treatment with proper explanation. They don't charge high consulting charges.", rating: 5, date: "2026-07-02" },
    { author: "Anusha Reddy", text: "Highly recommended for dental care. My root canal was completely painless!", rating: 5, date: "2026-07-05" }
  ];

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev === homeTestimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev === 0 ? homeTestimonials.length - 1 : prev - 1));
  };

  const handleOpenBooking = () => {
    // If no preselected doctor/service, select first available
    if (!selectedDoctorId && doctors.length > 0) setSelectedDoctorId(doctors[0].id);
    if (!selectedServiceId && services.length > 0) setSelectedServiceId(services[0].id);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300 flex flex-col font-sans" id="root-app-container">
      
      {/* Header component */}
      <Header 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        services={services}
        doctors={doctors}
        onOpenBookingModal={handleOpenBooking}
      />

      {/* Main Core Page Frame with routing */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          
          {/* 1. VIEW PAGE: HOME */}
          {currentPage === "home" && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero segment */}
              <Hero setCurrentPage={setCurrentPage} onOpenBookingModal={handleOpenBooking} />

              {/* Quick Doctor Intro (Carousel Row style) */}
              <section className="py-16 bg-slate-50 dark:bg-slate-950" id="home-doctors-showcase">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
                    Expert Clinicians
                  </span>
                  <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
                    Meet Our Senior Dental Surgeons
                  </h2>
                  <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-10" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {loading ? (
                      <p className="col-span-2 text-xs text-gray-400">Loading specialist registry...</p>
                    ) : (
                      doctors.map((doc) => (
                        <div 
                          key={doc.id}
                          className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left flex gap-5 shadow-sm hover:shadow-md transition-all group"
                        >
                          <img 
                            src={doc.photo} 
                            alt={doc.name} 
                            className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover shrink-0 border border-gray-100"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="text-[10px] font-bold text-teal-600 uppercase bg-teal-50 dark:bg-teal-950/30 dark:text-teal-400 px-2.5 py-0.5 rounded-full">
                              {doc.qualification} Specialist
                            </span>
                            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white mt-2 group-hover:text-blue-600 transition-colors">
                              {doc.name}
                            </h3>
                            <p className="text-[11px] text-gray-400 mt-1">Specialties: {doc.specialization.slice(0, 3).join(", ")}</p>
                            <p className="text-[11px] text-slate-500 line-clamp-2 mt-2 leading-relaxed">{doc.bio}</p>
                            <button
                              onClick={() => {
                                setSelectedDoctorId(doc.id);
                                setCurrentPage("doctors");
                              }}
                              className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline font-bold mt-3 flex items-center gap-1.5"
                            >
                              <span>View Roster & Schedule</span>
                              <ArrowRight size={12} />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </section>

              {/* Quick Services Preview Catalog */}
              <section className="py-16 bg-white dark:bg-slate-900" id="home-services-showcase">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
                    Dental Care Specialties
                  </span>
                  <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
                    Our Treatment Offerings
                  </h2>
                  <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-12" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                      <p className="col-span-3 text-xs text-gray-400">Loading catalog...</p>
                    ) : (
                      services.slice(0, 6).map((service) => (
                        <div 
                          key={service.id}
                          className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 text-left flex flex-col justify-between shadow-sm hover:shadow-md transition-all hover:border-blue-100 group"
                        >
                          <div>
                            <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold mb-4">
                              <Smile size={20} />
                            </div>
                            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white group-hover:text-blue-600 transition-colors">
                              {service.name}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2.5 line-clamp-3">
                              {service.description}
                            </p>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wide mt-4">
                              <Clock size={12} className="text-teal-500" />
                              <span>{service.estimatedTime} duration</span>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              setSelectedServiceId(service.id);
                              setCurrentPage("services");
                            }}
                            className="w-full text-center py-2 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-slate-700 transition-all mt-6 cursor-pointer"
                          >
                            Read Full Benefits
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <button
                    onClick={() => setCurrentPage("services")}
                    className="mt-12 inline-flex items-center gap-1.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white text-xs font-bold rounded-xl shadow hover:shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <span>View All Clinical Services</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </section>

              {/* Testimonial Slider / Carousel Section */}
              <section className="py-16 bg-slate-50 dark:bg-slate-950" id="home-testimonials-slider">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
                    Reviews Slider
                  </span>
                  <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-3 mb-10">
                    Trusted By Saidabad Families
                  </h2>
                  
                  {/* Slider Body Container */}
                  <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-8 sm:p-12 rounded-3xl shadow-md text-left relative overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={testimonialIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="flex gap-1 text-yellow-500">
                          {Array.from({ length: homeTestimonials[testimonialIndex].rating }).map((_, i) => (
                            <Star key={i} size={16} fill="currentColor" />
                          ))}
                        </div>
                        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-medium italic">
                          "{homeTestimonials[testimonialIndex].text}"
                        </p>
                        
                        <div className="flex justify-between items-center border-t border-gray-100 dark:border-slate-800 pt-4 mt-6">
                          <div>
                            <h4 className="font-bold text-xs sm:text-sm text-slate-950 dark:text-white leading-none mb-1">
                              {homeTestimonials[testimonialIndex].author}
                            </h4>
                            <p className="text-[10px] text-gray-400 font-medium">Verified Patient Review • Google Maps</p>
                          </div>
                          
                          {/* Dot indicators */}
                          <div className="flex gap-1">
                            {homeTestimonials.map((_, dotIdx) => (
                              <button
                                key={dotIdx}
                                onClick={() => setTestimonialIndex(dotIdx)}
                                className={`h-2 rounded-full transition-all ${
                                  dotIdx === testimonialIndex ? "w-4 bg-blue-600" : "w-2 bg-gray-200"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Navigation arrow buttons */}
                    <button
                      onClick={handlePrevTestimonial}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-gray-50 hover:bg-gray-100 text-gray-500 rounded-full border border-gray-100 transition-colors hidden sm:block"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      onClick={handleNextTestimonial}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gray-50 hover:bg-gray-100 text-gray-500 rounded-full border border-gray-100 transition-colors hidden sm:block"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                  
                  <button
                    onClick={() => setCurrentPage("reviews")}
                    className="mt-8 text-xs text-blue-600 dark:text-blue-400 hover:underline font-bold"
                  >
                    Read All 44 Reviews on Our Reviews Page
                  </button>
                </div>
              </section>

              {/* Dynamic Call-to-Action Roster segment */}
              <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-500 text-white" id="home-booking-cta">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                    Start Your Pain-Free Journey Today
                  </h2>
                  <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">
                    Scheduling an appointment takes less than 2 minutes. Receive real-time clinical SMS confirmation and book your smile transformation.
                  </p>
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={handleOpenBooking}
                      className="px-6 py-3 bg-white text-blue-900 font-bold text-xs rounded-xl shadow hover:bg-blue-50 transition-colors cursor-pointer"
                    >
                      Book Appointment Online
                    </button>
                    <a
                      href="tel:+918555832690"
                      className="px-6 py-3 bg-blue-700/50 hover:bg-blue-700 text-white font-bold text-xs border border-blue-400/30 rounded-xl transition-all"
                    >
                      Call Front Desk Directly
                    </a>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* 2. VIEW PAGE: ABOUT US */}
          {currentPage === "about" && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <About />
            </motion.div>
          )}

          {/* 3. VIEW PAGE: SERVICES */}
          {currentPage === "services" && (
            <motion.div
              key="services-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Services 
                services={services} 
                setCurrentPage={setCurrentPage} 
                setSelectedServiceId={setSelectedServiceId} 
              />
            </motion.div>
          )}

          {/* 4. VIEW PAGE: DOCTORS */}
          {currentPage === "doctors" && (
            <motion.div
              key="doctors-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Doctors 
                doctors={doctors} 
                setCurrentPage={setCurrentPage} 
                setSelectedDoctorId={setSelectedDoctorId} 
              />
            </motion.div>
          )}

          {/* 5. VIEW PAGE: BOOKING FORM */}
          {currentPage === "booking" && (
            <motion.div
              key="booking-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Booking 
                doctors={doctors} 
                services={services} 
                selectedDoctorId={selectedDoctorId}
                setSelectedDoctorId={setSelectedDoctorId}
                selectedServiceId={selectedServiceId}
                setSelectedServiceId={setSelectedServiceId}
                onBookingSuccess={fetchDoctorsAndServices}
              />
            </motion.div>
          )}

          {/* 6. VIEW PAGE: TIMINGS SCHEDULE */}
          {currentPage === "timings" && (
            <motion.div
              key="timings-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Timings />
            </motion.div>
          )}

          {/* 7. VIEW PAGE: REVIEWS FEED */}
          {currentPage === "reviews" && (
            <motion.div
              key="reviews-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Reviews />
            </motion.div>
          )}

          {/* 8. VIEW PAGE: GALLERY MASONRY LIGHTBOX */}
          {currentPage === "gallery" && (
            <motion.div
              key="gallery-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Gallery />
            </motion.div>
          )}

          {/* 9. VIEW PAGE: CONTACT US MAP */}
          {currentPage === "contact" && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Contact />
            </motion.div>
          )}

          {/* 10. VIEW PAGE: FAQ ACCORDIONS */}
          {currentPage === "faq" && (
            <motion.div
              key="faq-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <FAQ setCurrentPage={setCurrentPage} />
            </motion.div>
          )}

          {/* 11. VIEW PAGE: ADMIN CONTROL ROOM */}
          {currentPage === "admin" && (
            <motion.div
              key="admin-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <AdminPanel 
                doctors={doctors} 
                services={services} 
                onRefreshData={fetchDoctorsAndServices} 
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer Segment */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* --- PERSISTENT FLOATING EMERGENCY BUTTONS --- */}
      <div className="fixed bottom-6 right-6 z-45 flex flex-col gap-3 items-end" id="floating-actions-container">
        
        {/* Call Now Floating badge */}
        <a
          href="tel:+918555832690"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full text-xs font-bold shadow-lg hover:bg-blue-700 transition-all scale-100 hover:scale-105 active:scale-95 border border-blue-500"
          title="Dial Clinic Front Desk"
          id="floating-call-btn"
        >
          <Phone size={14} className="animate-bounce" />
          <span className="hidden sm:inline">Call Front Desk</span>
        </a>

        {/* WhatsApp Chat Floating badge */}
        <a
          href="https://wa.me/918555832690"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-full text-xs font-bold shadow-lg hover:bg-emerald-700 transition-all scale-100 hover:scale-105 active:scale-95 border border-emerald-500"
          title="WhatsApp Chat"
          id="floating-whatsapp-btn"
        >
          <MessageSquare size={14} />
          <span className="hidden sm:inline">WhatsApp Chat</span>
        </a>
      </div>

      {/* --- INLINE POPUP BOOKING MODAL OVERLAY --- */}
      <AnimatePresence>
        {bookingModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl w-full max-w-4xl shadow-2xl relative overflow-hidden text-left"
              id="booking-modal-box"
            >
              {/* Close Modal button */}
              <button
                onClick={() => setBookingModalOpen(false)}
                className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full z-10 transition-colors cursor-pointer"
                aria-label="Close Booking Modal"
              >
                <X size={18} />
              </button>

              {/* Scrollable Modal Content */}
              <div className="max-h-[90vh] overflow-y-auto">
                <Booking 
                  doctors={doctors} 
                  services={services} 
                  selectedDoctorId={selectedDoctorId}
                  setSelectedDoctorId={setSelectedDoctorId}
                  selectedServiceId={selectedServiceId}
                  setSelectedServiceId={setSelectedServiceId}
                  onBookingSuccess={() => {
                    fetchDoctorsAndServices();
                    // Keep modal open so they see success state, or let them dismiss manually!
                  }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
