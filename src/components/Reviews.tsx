import React, { useState, useEffect } from "react";
import { Star, MessageSquare, Quote, PenTool, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Review } from "../types";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [newAuthor, setNewAuthor] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const fetchReviews = () => {
    fetch("/api/reviews")
      .then(res => res.json())
      .then(data => {
        setReviews(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching reviews", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newText) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: newAuthor,
          rating: newRating,
          text: newText
        })
      });

      if (res.ok) {
        setNewAuthor("");
        setNewText("");
        setNewRating(5);
        setSuccessMsg("Review submitted successfully! Thank you for your feedback.");
        setShowForm(false);
        fetchReviews(); // reload list
        setTimeout(() => setSuccessMsg(""), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews-section" className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
            Patient Feedback
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            What Our Patients Say
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Read authentic, five-star feedback verified from our Google Maps clinic reviews. We maintain a stellar rating based on 44 reviews.
          </p>
        </div>

        {/* Google Scoreboard Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
          
          {/* Left Column: Aggregated Google Rating Display */}
          <div className="lg:col-span-4 bg-gradient-to-br from-blue-600 to-teal-500 text-white rounded-3xl p-8 text-center shadow-lg relative overflow-hidden" id="reviews-scoreboard">
            <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none">
              <Quote size={120} />
            </div>
            
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-blue-100 mb-1">Google Business</h3>
            <p className="text-xs text-blue-200 mb-4">Saidabad Clinic Branch</p>

            <h4 className="font-display text-6xl font-extrabold tracking-tight mb-2">4.9</h4>
            
            <div className="flex justify-center gap-1 text-yellow-300 mb-2">
              <Star size={20} fill="currentColor" />
              <Star size={20} fill="currentColor" />
              <Star size={20} fill="currentColor" />
              <Star size={20} fill="currentColor" />
              <Star size={20} fill="currentColor" />
            </div>

            <p className="text-xs font-bold text-teal-100 mb-6">Based on 44 Verified Reviews</p>

            {/* Quick success message notice */}
            <AnimatePresence>
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-4 p-3 bg-green-500/90 text-white text-[11px] font-bold rounded-xl flex items-center gap-1.5"
                >
                  <Check size={14} className="stroke-[3]" />
                  <span>{successMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full flex items-center justify-center gap-1.5 py-3 bg-white text-blue-900 font-bold text-xs rounded-xl hover:bg-blue-50 transition-all scale-100 active:scale-95 duration-150 cursor-pointer"
            >
              <PenTool size={13} />
              <span>{showForm ? "Cancel Review" : "Write a Review"}</span>
            </button>
          </div>

          {/* Right Column: Write review or View feed */}
          <div className="lg:col-span-8 w-full">
            <AnimatePresence mode="wait">
              {showForm ? (
                /* Write Review Form Overlay */
                <motion.div
                  key="review-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-left"
                >
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <PenTool size={18} className="text-teal-500" />
                    <span>Write Your Review</span>
                  </h3>

                  <form onSubmit={handleAddReview} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Your Name</label>
                        <input
                          type="text"
                          placeholder="E.g. Dr. Satish"
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                          required
                        />
                      </div>
                      
                      {/* Rating select stars click */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">Rating Star</label>
                        <div className="flex gap-1.5 mt-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewRating(star)}
                              className="text-gray-300 dark:text-gray-700 hover:scale-110 transition-transform"
                            >
                              <Star 
                                size={22} 
                                fill={star <= newRating ? "#eab308" : "none"} 
                                className={star <= newRating ? "text-yellow-500" : "text-gray-300 dark:text-slate-600"} 
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Feedback content */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Review Comments</label>
                      <textarea
                        placeholder="Share your experience with our staff, hygiene and clinical results..."
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white h-24"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold text-xs rounded-xl shadow hover:shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      {submitting ? "Posting..." : "Submit Review"}
                    </button>
                  </form>
                </motion.div>
              ) : (
                /* Standard Review List Feed */
                <motion.div
                  key="review-feed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                  id="reviews-grid-list"
                >
                  {loading ? (
                    <div className="col-span-full py-8 text-center flex flex-col items-center justify-center">
                      <div className="h-6 w-6 rounded-full border-2 border-blue-600 border-t-transparent animate-spin mb-2"></div>
                      <p className="text-xs text-gray-400">Loading reviews...</p>
                    </div>
                  ) : (
                    reviews.map((rev) => (
                      <motion.div
                        key={rev.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-6 bg-slate-50 dark:bg-slate-800/40 border border-gray-100 dark:border-slate-800/50 rounded-2xl text-left flex flex-col justify-between hover:border-blue-100 dark:hover:border-slate-800 transition-colors"
                      >
                        <div className="relative">
                          {/* Rating Stars */}
                          <div className="flex gap-0.5 text-yellow-500 mb-3.5">
                            {Array.from({ length: 5 }).map((_, sIdx) => (
                              <Star
                                key={sIdx}
                                size={13}
                                fill={sIdx < rev.rating ? "currentColor" : "none"}
                                className={sIdx < rev.rating ? "" : "text-gray-200 dark:text-slate-700"}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic mb-4">
                            "{rev.text}"
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2 border-t border-gray-100 dark:border-slate-800/60 pt-3.5 mt-auto">
                          <div className="h-7 w-7 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xs font-bold uppercase">
                            {rev.author.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-none mb-1">{rev.author}</h4>
                            <p className="text-[9px] text-gray-400 font-medium">Verified Patient • {rev.date}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
