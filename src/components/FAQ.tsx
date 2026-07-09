import { useState } from "react";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  setCurrentPage?: (page: string) => void;
}

export default function FAQ({ setCurrentPage }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // open first by default

  const faqData: FAQItem[] = [
    {
      question: "How do I book an appointment?",
      answer: "You can easily book an appointment by clicking the 'Book Appointment' button on our header or home banner. Simply select your preferred doctor, choose the specific service you need, choose a convenient date and time, fill in your details, and submit. You can also dial our booking desk directly at +91 85558 32690."
    },
    {
      question: "Do you provide emergency treatment?",
      answer: "Yes, we prioritize severe dental pain, oral trauma, and emergencies during clinic operating hours. Please call us immediately at +91 85558 32690 before arriving so we can prepare a surgical room and have Dr. D. Vijaya Kumar or Dr. D. Aswani Lahari attend to you immediately."
    },
    {
      question: "Do you accept online bookings?",
      answer: "Absolutely! We accept bookings directly through this website portal. All online appointment requests are logged instantly in our admin system. Our front-desk coordinator will verify scheduling slots and text you a final confirmation with your Appointment ID."
    },
    {
      question: "How long does teeth whitening take?",
      answer: "A standard in-office professional teeth whitening treatment takes approximately 45 to 60 minutes. It is a completely painless, enamel-safe procedure that provides instant brightness by up to 8 shades in a single session."
    },
    {
      question: "What are your consultation timings?",
      answer: "Our clinic operates from Monday through Saturday with two shifts: Morning Shift is 9:00 AM – 1:30 PM, and Evening Shift is 6:00 PM – 9:00 PM. We are closed on Sundays to carry out clinical sterilization audits."
    }
  ];

  return (
    <section id="faq-section" className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Common Inquiries
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Got questions about our clinical treatments, sterilization standards, or online appointments? Check out the quick answers below.
          </p>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="space-y-4" id="faq-accordion-container">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl overflow-hidden transition-all duration-200 text-left ${
                  isOpen
                    ? "bg-gradient-to-r from-blue-50/20 to-teal-50/10 dark:from-blue-950/10 dark:to-teal-950/5 border-blue-200 dark:border-blue-900 shadow-sm"
                    : "bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 hover:border-blue-100 dark:hover:border-slate-700"
                }`}
              >
                {/* Accordion Header bar */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-sans font-bold text-sm text-slate-800 dark:text-slate-200 transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle size={16} className="text-teal-500 shrink-0" />
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Accordion Body Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-5 pt-0 border-t border-gray-100/50 dark:border-slate-800/40 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Additional Help Callout Card */}
        {setCurrentPage && (
          <div className="mt-12 p-6 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-3xl text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Still have questions?</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Our clinical desk is happy to assist you with custom pricing or orthodontic queries.</p>
            </div>
            <button
              onClick={() => setCurrentPage("contact")}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-teal-500 text-white text-xs font-semibold rounded-xl hover:shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <span>Contact Support Desk</span>
              <ArrowRight size={13} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
