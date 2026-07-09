import { useState, useEffect } from "react";
import { Clock, Calendar, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { Timing } from "../types";

export default function Timings() {
  const [timings, setTimings] = useState<Timing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/timings")
      .then(res => res.json())
      .then(data => {
        setTimings(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching timings", err);
        setLoading(false);
      });
  }, []);

  // Determine current day to highlight today
  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const todayIndex = new Date().getDay();
  const todayName = daysOfWeek[todayIndex];

  return (
    <section id="timings-section" className="py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Clinic Hours
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Weekly Schedule & Timings
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Check our weekly morning and evening schedules. We strongly recommend booking appointments in advance to minimize wait times.
          </p>
        </div>

        <div className="max-w-3xl mx-auto" id="timings-card-container">
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
            
            {/* Today highlight message banner */}
            <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 rounded-2xl text-left flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-600 text-white rounded-xl">
                  <Clock size={20} className="animate-spin" style={{ animationDuration: "12s" }} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Today is {todayName}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {todayName === "Sunday" ? "The clinic is closed today. You can still book appointments online!" : "We are open today! Check shifts below."}
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                <span>{todayName === "Sunday" ? "Closed" : "Open Today"}</span>
              </div>
            </div>

            {loading ? (
              <div className="py-8 text-center flex flex-col items-center justify-center">
                <div className="h-6 w-6 rounded-full border-2 border-blue-600 border-t-transparent animate-spin mb-2"></div>
                <p className="text-xs text-gray-400">Loading schedules...</p>
              </div>
            ) : (
              /* Timings List table style */
              <div className="space-y-3" id="timings-list">
                {timings.map((t) => {
                  const isToday = t.day === todayName;
                  return (
                    <motion.div
                      key={t.day}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-2xl border transition-colors ${
                        isToday
                          ? "bg-gradient-to-r from-blue-50/50 to-teal-50/20 dark:from-blue-950/20 dark:to-teal-950/10 border-blue-200 dark:border-blue-900 shadow-sm"
                          : t.isClosed
                            ? "bg-gray-50/60 dark:bg-slate-950/30 border-gray-100 dark:border-slate-800/60 opacity-60"
                            : "bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 hover:bg-gray-50/50 dark:hover:bg-slate-800/30"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`h-2.5 w-2.5 rounded-full ${t.isClosed ? "bg-gray-400" : "bg-teal-500"} shrink-0`}></span>
                        <span className="font-display font-bold text-sm text-slate-800 dark:text-slate-200">{t.day}</span>
                        {isToday && (
                          <span className="text-[9px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-100/60 dark:bg-blue-950/60 px-1.5 py-0.5 rounded-md">
                            Today
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-xs mt-2 sm:mt-0 w-full sm:w-auto text-left sm:text-right">
                        {t.isClosed ? (
                          <span className="font-bold text-red-500 dark:text-red-400 uppercase tracking-wide">Closed</span>
                        ) : (
                          <>
                            <div className="flex items-center gap-1.5 sm:justify-end text-slate-700 dark:text-slate-300">
                              <span className="text-[10px] text-gray-400">Morning:</span>
                              <span className="font-semibold">{t.morningTime}</span>
                            </div>
                            <div className="flex items-center gap-1.5 sm:justify-end text-slate-700 dark:text-slate-300 border-t sm:border-t-0 border-gray-100 sm:pt-0 pt-1.5 w-full sm:w-auto">
                              <span className="text-[10px] text-gray-400">Evening:</span>
                              <span className="font-semibold">{t.eveningTime}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            <div className="mt-8 border-t border-gray-100 dark:border-slate-800 pt-6 text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2">
              <AlertCircle size={14} className="text-blue-500" />
              <span>We are closed on Sundays and National Holidays.</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
