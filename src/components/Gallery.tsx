import React, { useState, useEffect } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading gallery", err);
        setLoading(false);
      });
  }, []);

  const categories = [
    { id: "All", label: "Show All" },
    { id: "Interior", label: "Interior" },
    { id: "Treatment", label: "Treatments" },
    { id: "Equipment", label: "Technology" },
    { id: "Reception", label: "Reception" },
    { id: "Doctors", label: "Doctors" },
    { id: "Patients", label: "Patients" },
    { id: "BeforeAfter", label: "Smile Transformations" }
  ];

  const filteredItems = activeTab === "All" 
    ? items 
    : items.filter(item => item.category === activeTab);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  // Keyboard navigation support for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowLeft") handlePrev(e as any);
      if (e.key === "ArrowRight") handleNext(e as any);
      if (e.key === "Escape") setLightboxIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  return (
    <section id="gallery-section" className="py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Visual Tour
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Our Clinic Gallery
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Take a visual tour around our highly sanitized clinics, premium diagnostic machinery rooms, welcoming lobby, and smiling patients.
          </p>
        </div>

        {/* Filter Category Tabs bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 w-full" id="gallery-filter-tabs">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setLightboxIndex(null); // reset index
              }}
              className={`px-4 py-2 text-[11px] font-bold rounded-full border transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-200 dark:hover:border-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry Columns/Grid */}
        {loading ? (
          <div className="py-12 text-center flex flex-col items-center justify-center">
            <div className="h-6 w-6 rounded-full border-2 border-blue-600 border-t-transparent animate-spin mb-2"></div>
            <p className="text-xs text-gray-400">Loading gallery photos...</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6" id="gallery-columns-grid">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxIndex(idx)}
                  className="break-inside-avoid relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-800 group cursor-pointer"
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle black overlay with icon on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl mb-2">
                      <Maximize2 size={20} />
                    </div>
                    <p className="text-xs font-bold font-display uppercase tracking-wider">{item.title}</p>
                    <span className="text-[9px] text-gray-300 bg-black/30 px-2 py-0.5 rounded-full mt-1.5">{item.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredItems.length === 0 && (
              <div className="col-span-full py-16 text-center text-gray-400">
                <ImageIcon size={40} className="mx-auto mb-2 text-gray-300" />
                <p className="text-sm font-semibold">No pictures uploaded in this section yet</p>
              </div>
            )}
          </div>
        )}

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              id="gallery-lightbox-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X size={24} />
              </button>

              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Main Image View */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 180 }}
                className="max-w-4xl max-h-[80vh] flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[lightboxIndex].url}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="mt-4 text-center text-white">
                  <h4 className="font-display font-bold text-base">{filteredItems[lightboxIndex].title}</h4>
                  <span className="text-[11px] text-gray-400 uppercase tracking-wider">{filteredItems[lightboxIndex].category}</span>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
