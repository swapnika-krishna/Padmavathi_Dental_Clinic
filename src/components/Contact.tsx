import React, { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle, MessageSquare, Facebook, Instagram, Video, Youtube } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) {
      setErrorMsg("Please fill in Name, Phone, and Message.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message })
      });

      if (res.ok) {
        setSuccess(true);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        throw new Error("Failed to submit inquiry.");
      }
    } catch (err) {
      setErrorMsg("A network error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact-section" className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Connect With Our Clinic
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Have questions about dental implants, root canals, or pricing? Drop us a message, dial our desk directly, or chat with us on WhatsApp.
          </p>
        </div>

        {/* Info & Form Split Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-start">
          
          {/* Left Column: Direct Info Cards & Quick Action Buttons */}
          <div className="lg:col-span-5 space-y-6 text-left" id="contact-info-panel">
            
            {/* Main Info Card */}
            <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white mb-4">Padmavathi Dental Clinic</h3>
              
              <div className="flex gap-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl h-fit shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Clinic Location</h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed mt-1">
                    Sayeedabad Road,<br />
                    Beside Union Bank, Saidabad,<br />
                    Hyderabad, Telangana – 500059
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 rounded-xl h-fit shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone Booking Desk</h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-bold leading-relaxed mt-1">
                    <a href="tel:+918555832690" className="hover:underline">+91 85558 32690</a>
                  </p>
                  <p className="text-[10px] text-gray-400">Available Mon-Sat 9 AM – 9 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Trigger Call / WhatsApp Row */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="tel:+918555832690"
                className="flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition-colors text-center cursor-pointer"
                id="contact-call-btn"
              >
                <Phone size={14} />
                <span>Call Front Desk</span>
              </a>
              <a
                href="https://wa.me/918555832690"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition-colors text-center cursor-pointer"
                id="contact-whatsapp-btn"
              >
                <MessageSquare size={14} />
                <span>WhatsApp Chat</span>
              </a>
            </div>

            {/* Social Links Panel */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Join Our Community</span>
              <div className="flex gap-2.5">
                <a href="#" className="h-8 w-8 rounded-lg bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-blue-600 transition-colors">
                  <Facebook size={16} />
                </a>
                <a href="#" className="h-8 w-8 rounded-lg bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-pink-600 transition-colors">
                  <Instagram size={16} />
                </a>
                <a href="#" className="h-8 w-8 rounded-lg bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-red-600 transition-colors">
                  <Youtube size={16} />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Inquiry Form */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-lg text-left" id="contact-form-box">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1">Send a Quick Message</h3>
              <p className="text-[11px] text-gray-400 mb-6">Our clinicians will respond via Email or Phone within 24 hours.</p>

              <AnimatePresence mode="wait">
                {!success ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSendMessage}
                    className="space-y-4"
                  >
                    {errorMsg && (
                      <div className="p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/40 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl">
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Your Name *</label>
                        <input
                          type="text"
                          placeholder="Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                          required
                        />
                      </div>
                      
                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Phone Number *</label>
                        <input
                          type="tel"
                          placeholder="Phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                          required
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Email Address (Optional)</label>
                      <input
                        type="email"
                        placeholder="email@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Your Message *</label>
                      <textarea
                        placeholder="Please ask us about services, consulting hours, or anything else..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all h-24"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-1.5 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold text-xs rounded-xl hover:shadow shadow-md transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? (
                        <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                      ) : (
                        <>
                          <Send size={13} />
                          <span>Submit Inquiry Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  /* Form success notice state */
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center space-y-4"
                  >
                    <div className="inline-flex p-3 bg-green-50 dark:bg-green-950 text-green-500 rounded-full">
                      <CheckCircle size={32} />
                    </div>
                    <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">Message Dispatched!</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      We have received your inquiry. A clinical assistant will contact you at your provided phone number shortly.
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="text-xs text-blue-600 hover:underline font-semibold"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Real Google Map Embed (Union Bank Road, Saidabad) */}
        <div className="rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-800 shadow-lg h-96 w-full relative" id="contact-google-map-box">
          <iframe
            title="Padmavathi Dental Clinic Map Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.204558509355!2d78.5085448!3d17.3538417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb986616091177%3A0xe5a3c613ea2eb0e9!2sPadmavathi%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            className="absolute inset-0 w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  );
}
