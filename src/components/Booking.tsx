import React, { useState, useEffect } from "react";
import { Calendar as CalendarIcon, User, Phone, Mail, Clock, FileText, CheckCircle2, ChevronRight, Stethoscope } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Doctor, Service, Appointment } from "../types";

interface BookingProps {
  doctors: Doctor[];
  services: Service[];
  selectedDoctorId: string;
  setSelectedDoctorId: (id: string) => void;
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
  onBookingSuccess?: () => void;
}

export default function Booking({
  doctors,
  services,
  selectedDoctorId,
  setSelectedDoctorId,
  selectedServiceId,
  setSelectedServiceId,
  onBookingSuccess
}: BookingProps) {
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other" | "">("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [bookedAppointment, setBookedAppointment] = useState<Appointment | null>(null);

  // Prefill dates with tomorrow as default
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    setDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const timeSlots = [
    { label: "Morning", slots: ["09:00 AM", "09:45 AM", "10:30 AM", "11:15 AM", "12:00 PM", "12:45 PM"] },
    { label: "Evening", slots: ["06:00 PM", "06:45 PM", "07:30 PM", "08:15 PM"] }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    
    // Form Validation
    if (!patientName || !phone || !age || !gender || !selectedDoctorId || !selectedServiceId || !date || !time) {
      setErrorMessage("Please complete all required fields (*).");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patientName,
          phone,
          email,
          age,
          gender,
          doctorId: selectedDoctorId,
          serviceId: selectedServiceId,
          date,
          time,
          notes
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to book appointment. Please try again.");
      }

      const data = await response.json();
      setBookedAppointment(data);
      setSuccess(true);
      
      // Clear form
      setPatientName("");
      setPhone("");
      setEmail("");
      setAge("");
      setGender("");
      setNotes("");
      setTime("");

      if (onBookingSuccess) {
        onBookingSuccess();
      }
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const selectedDoctorObj = doctors.find(d => d.id === selectedDoctorId);
  const selectedServiceObj = services.find(s => s.id === selectedServiceId);

  return (
    <section id="booking-section" className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
            Appointment Desk
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Book Your Session Online
          </h2>
          <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Fill in the medical details below. Our staff will confirm your selected date and time slots within 2 hours.
          </p>
        </div>

        <div className="max-w-4xl mx-auto" id="booking-form-card">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.div
                key="booking-form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-lg"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Error Notification Alert */}
                  {errorMessage && (
                    <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/40 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl text-left flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-red-600"></div>
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Section 1: Patient Information */}
                  <div className="text-left">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-300 uppercase tracking-wider mb-4 border-b border-gray-50 dark:border-slate-800/40 pb-2">
                      1. Patient Personal Details
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Patient Name *</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                            <User size={15} />
                          </div>
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            className="w-full pl-10 pr-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                            required
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Phone Number *</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                            <Phone size={15} />
                          </div>
                          <input
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-10 pr-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                            required
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Email Address (Optional)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                            <Mail size={15} />
                          </div>
                          <input
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                          />
                        </div>
                      </div>

                      {/* Age & Gender Grid */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Age *</label>
                          <input
                            type="number"
                            placeholder="Age"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="w-full px-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                            min="1"
                            max="120"
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Gender *</label>
                          <select
                            value={gender}
                            onChange={(e) => setGender(e.target.value as any)}
                            className="w-full px-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                            required
                          >
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Clinical Selections */}
                  <div className="text-left">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-300 uppercase tracking-wider mb-4 border-b border-gray-50 dark:border-slate-800/40 pb-2">
                      2. Clinical Selections
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Doctor Select */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Choose Doctor *</label>
                        <select
                          value={selectedDoctorId}
                          onChange={(e) => setSelectedDoctorId(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                          required
                        >
                          <option value="">Select Doctor</option>
                          {doctors.map(d => (
                            <option key={d.id} value={d.id}>{d.name} ({d.qualification})</option>
                          ))}
                        </select>
                      </div>

                      {/* Service Select */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Choose Service *</label>
                        <select
                          value={selectedServiceId}
                          onChange={(e) => setSelectedServiceId(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                          required
                        >
                          <option value="">Select Service</option>
                          {services.map(s => (
                            <option key={s.id} value={s.id}>{s.name} ({s.estimatedTime})</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Time and Date Selection */}
                  <div className="text-left">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-300 uppercase tracking-wider mb-4 border-b border-gray-50 dark:border-slate-800/40 pb-2">
                      3. Date & Preferred Timing
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Date Picker */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Preferred Appointment Date *</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                            <CalendarIcon size={15} />
                          </div>
                          <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full pl-10 pr-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all"
                            required
                          />
                        </div>
                      </div>

                      {/* Time Slots Selector */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Time Slot *</label>
                        <div className="space-y-3">
                          {timeSlots.map((section, sIdx) => (
                            <div key={sIdx} className="space-y-1">
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{section.label}</p>
                              <div className="grid grid-cols-3 gap-1.5">
                                {section.slots.map((slot) => (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => setTime(slot)}
                                    className={`py-1.5 px-2 text-[10px] font-bold rounded-lg border text-center transition-all cursor-pointer ${
                                      time === slot
                                        ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                                        : "bg-gray-50 dark:bg-slate-800 border-gray-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-slate-600"
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 4: Notes & Submission */}
                  <div className="text-left space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Additional Notes (Symptoms, past history, etc.)</label>
                      <div className="relative">
                        <div className="absolute top-3 left-3 text-gray-400">
                          <FileText size={15} />
                        </div>
                        <textarea
                          placeholder="Please specify any dental pain, allergies, or other health concerns..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-800 dark:text-white transition-all h-24"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-xl text-sm shadow-md shadow-blue-100 dark:shadow-none hover:shadow-lg transition-all scale-100 active:scale-95 duration-150 cursor-pointer disabled:opacity-50"
                    >
                      {loading ? (
                        <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                      ) : (
                        <>
                          <span>Submit Booking Request</span>
                          <ChevronRight size={16} />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              </motion.div>
            ) : (
              /* Success screen (Renders when 'success === true') */
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-slate-900 border border-green-100 dark:border-green-950/40 rounded-3xl p-8 sm:p-12 text-center shadow-xl max-w-2xl mx-auto"
                id="booking-success-box"
              >
                <div className="inline-flex p-4 bg-green-50 dark:bg-green-950/40 text-green-500 rounded-full mb-6 animate-bounce">
                  <CheckCircle2 size={54} className="stroke-[2]" />
                </div>
                
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Appointment Request Sent Successfully
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
                  Thank you for choosing Padmavathi Dental Clinic. Your booking details are synchronized with our roster database. A SMS confirmation will arrive shortly.
                </p>

                {/* Booking Receipt Summary */}
                {bookedAppointment && (
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 text-left space-y-4 mb-8">
                    <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-3">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Booking Receipt</span>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">ID: #{bookedAppointment.id}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-[10px] text-gray-400">Patient Name</p>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{bookedAppointment.patientName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400">Selected Service</p>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{selectedServiceObj?.name || "Dental Care"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400">Assigned Doctor</p>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{selectedDoctorObj?.name || "Clinic Doctor"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400">Schedule Date & Time</p>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{bookedAppointment.date} @ {bookedAppointment.time}</p>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setSuccess(false)}
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-teal-500 text-white text-xs font-semibold rounded-xl hover:shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  Book Another Appointment
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
