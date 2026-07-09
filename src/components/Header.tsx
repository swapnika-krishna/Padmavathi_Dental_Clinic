import { useState, useEffect } from "react";
import { 
  Sun, 
  Moon, 
  Search, 
  Menu, 
  X, 
  Phone, 
  Calendar, 
  MapPin, 
  Stethoscope,
  Smile,
  Info,
  Clock,
  Star,
  Image as ImageIcon,
  HelpCircle,
  Lock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Service, Doctor } from "../types";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  services: Service[];
  doctors: Doctor[];
  onOpenBookingModal: () => void;
}

export default function Header({
  currentPage,
  setCurrentPage,
  darkMode,
  setDarkMode,
  services,
  doctors,
  onOpenBookingModal
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll handler for sticky effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter search results
  const filteredServices = searchQuery
    ? services.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];
  const filteredDoctors = searchQuery
    ? doctors.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.specialization.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase())))
    : [];

  const hasResults = filteredServices.length > 0 || filteredDoctors.length > 0;

  const navItems = [
    { id: "home", label: "Home", icon: Smile },
    { id: "about", label: "About Us", icon: Info },
    { id: "services", label: "Services", icon: Stethoscope },
    { id: "doctors", label: "Our Doctors", icon: Smile },
    { id: "timings", label: "Timings", icon: Clock },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "gallery", label: "Gallery", icon: ImageIcon },
    { id: "contact", label: "Contact Us", icon: MapPin },
    { id: "faq", label: "FAQ", icon: HelpCircle },
    { id: "admin", label: "Admin Panel", icon: Lock },
  ];

  const handleSearchResultClick = (type: string, id: string) => {
    setSearchQuery("");
    setShowSearchResults(false);
    if (type === "service") {
      setCurrentPage("services");
      // Scroll to service card with a slight delay
      setTimeout(() => {
        const el = document.getElementById(`service-${id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    } else if (type === "doctor") {
      setCurrentPage("doctors");
      // Scroll to doctor card
      setTimeout(() => {
        const el = document.getElementById(`doctor-${id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    }
  };

  return (
    <>
      {/* Top Banner (Contact info & Google Rating) */}
      <div id="top-banner" className="bg-blue-600 dark:bg-blue-950 text-white py-2 px-4 text-xs font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone size={13} className="text-teal-300" />
              <a href="tel:+918555832690" className="hover:underline font-medium">+91 85558 32690</a>
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <MapPin size={13} className="text-teal-300" />
              Saidabad, Hyderabad, Telangana
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-yellow-300 font-semibold bg-blue-700 dark:bg-blue-900 px-2 py-0.5 rounded">
              <Star size={12} fill="currentColor" />
              <span>4.9 / 5</span>
            </div>
            <span className="text-blue-100 sm:inline hidden">Based on 44 Google Reviews</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header id="main-header" className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-md py-3" 
          : "bg-white dark:bg-slate-900 py-4 border-b border-gray-100 dark:border-slate-800"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div 
            onClick={() => setCurrentPage("home")} 
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            id="nav-logo"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center text-white shadow-md shadow-blue-200 dark:shadow-none group-hover:scale-105 transition-transform duration-300">
              <Smile size={24} className="animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight text-blue-900 dark:text-blue-400 tracking-tight">
                Padmavathi
              </span>
              <span className="text-[11px] font-sans font-semibold tracking-wider text-teal-600 dark:text-teal-400 uppercase leading-none">
                Dental Clinic
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Menu */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-1 shrink-0">
            {navItems.slice(0, 9).map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-3 py-2 rounded-lg text-[13px] font-medium tracking-wide transition-all ${
                  currentPage === item.id
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400"
                    : "text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-slate-800/50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Search, Theme and CTAs */}
          <div className="flex items-center gap-2.5 ml-auto">
            
            {/* Search Input Box */}
            <div className="relative hidden md:block w-48 lg:w-56" id="header-search">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                <Search size={15} />
              </div>
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                onBlur={() => setTimeout(() => setShowSearchResults(false), 250)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
              />
              
              {/* Search Dropdown Results */}
              <AnimatePresence>
                {showSearchResults && searchQuery && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-50 text-left"
                  >
                    <div className="p-3 border-b border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Search Results
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {hasResults ? (
                        <>
                          {/* Services results */}
                          {filteredServices.map(s => (
                            <button
                              key={s.id}
                              onClick={() => handleSearchResultClick("service", s.id)}
                              className="w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-slate-800 border-b border-gray-50 dark:border-slate-800/40 flex items-center gap-2"
                            >
                              <div className="h-2 w-2 rounded-full bg-teal-500 shrink-0"></div>
                              <div className="truncate">
                                <p className="text-xs font-semibold text-gray-800 dark:text-slate-200">{s.name}</p>
                                <p className="text-[10px] text-gray-400 truncate">{s.description}</p>
                              </div>
                            </button>
                          ))}
                          
                          {/* Doctors results */}
                          {filteredDoctors.map(d => (
                            <button
                              key={d.id}
                              onClick={() => handleSearchResultClick("doctor", d.id)}
                              className="w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-slate-800 border-b border-gray-50 dark:border-slate-800/40 flex items-center gap-2"
                            >
                              <div className="h-2 w-2 rounded-full bg-blue-500 shrink-0"></div>
                              <div className="truncate">
                                <p className="text-xs font-semibold text-gray-800 dark:text-slate-200">{d.name}</p>
                                <p className="text-[10px] text-gray-400 truncate">{d.qualification} • {d.specialization.join(", ")}</p>
                              </div>
                            </button>
                          ))}
                        </>
                      ) : (
                        <div className="p-4 text-center text-xs text-gray-400">
                          No services or doctors found matching "{searchQuery}"
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors shrink-0"
              aria-label="Toggle Theme"
              id="theme-toggle"
            >
              {darkMode ? <Sun size={19} className="text-yellow-400" /> : <Moon size={19} />}
            </button>

            {/* Quick Booking CTA */}
            <button
              onClick={onOpenBookingModal}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-lg text-xs font-semibold tracking-wide shadow-md shadow-blue-100 dark:shadow-none hover:shadow-lg transition-all scale-100 active:scale-95 duration-150 cursor-pointer shrink-0"
              id="header-booking-btn"
            >
              <Calendar size={14} />
              <span>Book Appointment</span>
            </button>

            {/* Admin Quick Entry Button */}
            <button
              onClick={() => setCurrentPage("admin")}
              className="hidden lg:flex items-center justify-center p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors shrink-0"
              title="Admin Panel"
              id="header-admin-btn"
            >
              <Lock size={19} className={currentPage === "admin" ? "text-blue-600 dark:text-blue-400" : ""} />
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors shrink-0"
              aria-label="Open Navigation Menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white dark:bg-slate-900 shadow-2xl z-50 p-6 flex flex-col lg:hidden overflow-y-auto"
              id="mobile-nav-drawer"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                    <Smile size={18} />
                  </div>
                  <span className="font-display font-bold text-blue-900 dark:text-blue-400">Padmavathi</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="relative mb-6">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                  <Search size={15} />
                </div>
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                  }}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                />
                
                {searchQuery && (
                  <div className="absolute left-0 right-0 mt-1 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-lg shadow-lg overflow-hidden z-50 text-left max-h-48 overflow-y-auto">
                    {hasResults ? (
                      <>
                        {filteredServices.map(s => (
                          <button
                            key={s.id}
                            onClick={() => {
                              handleSearchResultClick("service", s.id);
                              setIsMobileMenuOpen(false);
                            }}
                            className="w-full px-3 py-2 text-left text-xs hover:bg-gray-50 dark:hover:bg-slate-800 flex items-center gap-2 border-b border-gray-50 dark:border-slate-800/40"
                          >
                            <span className="truncate font-semibold text-gray-800 dark:text-slate-200">{s.name}</span>
                          </button>
                        ))}
                        {filteredDoctors.map(d => (
                          <button
                            key={d.id}
                            onClick={() => {
                              handleSearchResultClick("doctor", d.id);
                              setIsMobileMenuOpen(false);
                            }}
                            className="w-full px-3 py-2 text-left text-xs hover:bg-gray-50 dark:hover:bg-slate-800 flex items-center gap-2 border-b border-gray-50 dark:border-slate-800/40"
                          >
                            <span className="truncate font-semibold text-gray-800 dark:text-slate-200">{d.name}</span>
                          </button>
                        ))}
                      </>
                    ) : (
                      <div className="p-3 text-center text-xs text-gray-400">No matches</div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Items */}
              <nav className="flex flex-col gap-1.5 mb-8">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentPage(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        currentPage === item.id
                          ? "bg-blue-500 text-white"
                          : "text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Mobile CTA */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBookingModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold rounded-lg text-sm shadow-md shadow-blue-100 dark:shadow-none hover:shadow-lg transition-all scale-100 active:scale-95 duration-150 cursor-pointer mb-4"
              >
                <Calendar size={16} />
                <span>Book Appointment</span>
              </button>
              
              <div className="mt-auto border-t border-gray-100 dark:border-slate-800 pt-4 text-center">
                <p className="text-[11px] text-gray-400">Call Us Anytime</p>
                <a href="tel:+918555832690" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">+91 85558 32690</a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
