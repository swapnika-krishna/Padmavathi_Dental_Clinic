import React, { useState, useEffect } from "react";
import { 
  Lock, Key, LogOut, Users, Calendar, AlertCircle, Plus, Trash2, Edit, Save, 
  X, Check, Clock, Stethoscope, Star, Image as ImageIcon, MessageSquare, ShieldCheck, 
  TrendingUp, RefreshCw, Eye, EyeOff, CheckCircle, XCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Doctor, Service, Appointment, Timing, Review, GalleryItem, Inquiry, DashboardStats } from "../types";

interface AdminPanelProps {
  doctors: Doctor[];
  services: Service[];
  onRefreshData: () => void;
}

export default function AdminPanel({ doctors, services, onRefreshData }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Active tab inside Admin Panel
  const [activeTab, setActiveTab] = useState<"dashboard" | "appointments" | "doctors" | "services" | "timings" | "gallery" | "reviews" | "inquiries">("dashboard");

  // State loaded from backend
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [timings, setTimings] = useState<Timing[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(false);

  // Appointment filters
  const [aptSearch, setAptSearch] = useState("");
  const [aptFilterStatus, setAptFilterStatus] = useState<string>("All");

  // Add / Edit Modal states
  const [doctorModalOpen, setDoctorModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [docForm, setDocForm] = useState({
    name: "",
    qualification: "",
    specialization: "",
    experience: "",
    availability: "",
    bio: "",
    languages: "",
    photo: ""
  });

  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [serviceForm, setServiceForm] = useState({
    name: "",
    description: "",
    estimatedTime: "",
    benefits: "",
    icon: "Stethoscope",
    image: ""
  });

  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [galleryForm, setGalleryForm] = useState({
    url: "",
    category: "Interior" as any,
    title: ""
  });

  // Check login state on mount
  useEffect(() => {
    const token = localStorage.getItem("padma_admin_token");
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch all admin data once authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminData();
    }
  }, [isAuthenticated]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [aptRes, timeRes, revRes, galRes, inqRes, statsRes] = await Promise.all([
        fetch("/api/appointments").then(r => r.json()),
        fetch("/api/timings").then(r => r.json()),
        fetch("/api/reviews").then(r => r.json()),
        fetch("/api/gallery").then(r => r.json()),
        fetch("/api/inquiries").then(r => r.json()),
        fetch("/api/stats").then(r => r.json())
      ]);

      setAppointments(aptRes);
      setTimings(timeRes);
      setReviews(revRes);
      setGallery(galRes);
      setInquiries(inqRes);
      setStats(statsRes);
    } catch (err) {
      console.error("Error loading admin data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem("padma_admin_token", data.token);
        setIsAuthenticated(true);
        setUsername("");
        setPassword("");
      } else {
        setLoginError(data.error || "Incorrect login credentials.");
      }
    } catch (err) {
      setLoginError("Failed to connect to authentication server.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("padma_admin_token");
    setIsAuthenticated(false);
  };

  // Appointment Actions
  const handleUpdateAptStatus = async (id: string, status: 'Confirmed' | 'Completed' | 'Cancelled') => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteApt = async (id: string) => {
    if (!confirm("Are you sure you want to delete this appointment record?")) return;
    try {
      const res = await fetch(`/api/appointments/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Inquiry Actions
  const handleUpdateInquiryStatus = async (id: string, status: 'Read' | 'Archived') => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Timings Actions
  const handleToggleClosed = (idx: number) => {
    const updated = [...timings];
    updated[idx].isClosed = !updated[idx].isClosed;
    setTimings(updated);
  };

  const handleTimingChange = (idx: number, field: 'morningTime' | 'eveningTime', val: string) => {
    const updated = [...timings];
    updated[idx][field] = val;
    setTimings(updated);
  };

  const handleSaveTimings = async () => {
    try {
      const res = await fetch("/api/timings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(timings)
      });
      if (res.ok) {
        alert("Clinic Timings Updated Successfully!");
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Doctors Actions
  const handleOpenDoctorModal = (doctor?: Doctor) => {
    if (doctor) {
      setSelectedDoctor(doctor);
      setDocForm({
        name: doctor.name,
        qualification: doctor.qualification,
        specialization: doctor.specialization.join(", "),
        experience: doctor.experience,
        availability: doctor.availability,
        bio: doctor.bio,
        languages: doctor.languages.join(", "),
        photo: doctor.photo
      });
    } else {
      setSelectedDoctor(null);
      setDocForm({
        name: "",
        qualification: "BDS",
        specialization: "Dental Implants, Root Canal, Cosmetic Dentistry",
        experience: "5+ Years",
        availability: "Monday – Saturday (9:00 AM – 1:30 PM)",
        bio: "",
        languages: "English, Telugu, Hindi",
        photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400"
      });
    }
    setDoctorModalOpen(true);
  };

  const handleSaveDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: docForm.name,
      qualification: docForm.qualification,
      specialization: docForm.specialization.split(",").map(s => s.trim()),
      experience: docForm.experience,
      availability: docForm.availability,
      bio: docForm.bio,
      languages: docForm.languages.split(",").map(l => l.trim()),
      photo: docForm.photo
    };

    try {
      const method = selectedDoctor ? "PUT" : "POST";
      const url = selectedDoctor ? `/api/doctors/${selectedDoctor.id}` : "/api/doctors";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setDoctorModalOpen(false);
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteDoctor = async (id: string) => {
    if (!confirm("Are you sure you want to delete this doctor?")) return;
    try {
      const res = await fetch(`/api/doctors/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Services Actions
  const handleOpenServiceModal = (service?: Service) => {
    if (service) {
      setSelectedService(service);
      setServiceForm({
        name: service.name,
        description: service.description,
        estimatedTime: service.estimatedTime,
        benefits: service.benefits.join(", "),
        icon: service.icon,
        image: service.image
      });
    } else {
      setSelectedService(null);
      setServiceForm({
        name: "",
        description: "",
        estimatedTime: "30 Mins",
        benefits: "Instant results, Painless scaling",
        icon: "Sparkles",
        image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600"
      });
    }
    setServiceModalOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: serviceForm.name,
      description: serviceForm.description,
      estimatedTime: serviceForm.estimatedTime,
      benefits: serviceForm.benefits.split(",").map(b => b.trim()),
      icon: serviceForm.icon,
      image: serviceForm.image
    };

    try {
      const method = selectedService ? "PUT" : "POST";
      const url = selectedService ? `/api/services/${selectedService.id}` : "/api/services";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setServiceModalOpen(false);
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    try {
      const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Gallery actions
  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(galleryForm)
      });
      if (res.ok) {
        setGalleryModalOpen(false);
        setGalleryForm({ url: "", category: "Interior", title: "" });
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (!confirm("Delete this gallery photo?")) return;
    try {
      const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Reviews actions
  const handleDeleteReview = async (id: string) => {
    if (!confirm("Delete this patient review?")) return;
    try {
      const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchAdminData();
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filtered Appointments
  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.patientName.toLowerCase().includes(aptSearch.toLowerCase()) || 
                          apt.phone.includes(aptSearch) ||
                          apt.id.includes(aptSearch);
    const matchesStatus = aptFilterStatus === "All" || apt.status === aptFilterStatus;
    return matchesSearch && matchesStatus;
  });

  if (!isAuthenticated) {
    /* ADMIN LOGIN PANEL GATE */
    return (
      <section className="py-20 min-h-[70vh] flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-8 shadow-xl w-full max-w-md text-left"
          id="admin-login-box"
        >
          <div className="text-center mb-8">
            <div className="h-12 w-12 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck size={28} />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Clinic Admin Portal</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Authorized Padmavathi Dental Clinic Staff Only</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/40 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl flex items-center gap-2">
                <AlertCircle size={14} />
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                  <Lock size={15} />
                </div>
                <input
                  type="text"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Passcode</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                  <Key size={15} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Secure Login
            </button>
          </form>

          <div className="mt-6 border-t border-gray-100 dark:border-slate-800 pt-4 text-center">
            <p className="text-[10px] text-gray-400">Default Credentials for Evaluation:</p>
            <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold mt-1">Username: admin | Passcode: admin123</p>
          </div>
        </motion.div>
      </section>
    );
  }

  /* LOGGED IN ADMIN DASHBOARD PANEL */
  return (
    <section className="py-10 bg-slate-50 dark:bg-slate-950 min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Admin Header with quick logout */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-gray-200 dark:border-slate-800 pb-5" id="admin-header-row">
          <div className="text-left">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="text-blue-600" size={24} />
              <span>Clinic Control Room</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Manage schedules, roster databases, reviews, and patients.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchAdminData}
              className="p-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-400 hover:text-blue-600 hover:bg-slate-50 transition-colors cursor-pointer"
              title="Refresh Data Logs"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-4 py-2 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/20 text-xs font-bold rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-all cursor-pointer"
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Dashboard Grid Container split into Tab Selection + Core Views */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Navigation Menu Panel (Col Span 3) */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-4 space-y-1 shadow-sm text-left">
            {[
              { id: "dashboard", label: "Dashboard Analytics", icon: TrendingUp },
              { id: "appointments", label: `Appointments (${appointments.length})`, icon: Calendar },
              { id: "doctors", label: `Doctors (${doctors.length})`, icon: Users },
              { id: "services", label: `Services (${services.length})`, icon: Stethoscope },
              { id: "timings", label: "Manage Timings", icon: Clock },
              { id: "gallery", label: `Gallery Photos (${gallery.length})`, icon: ImageIcon },
              { id: "reviews", label: `Reviews (${reviews.length})`, icon: Star },
              { id: "inquiries", label: `Patient Inquiries (${inquiries.filter(i => i.status === "Unread").length})`, icon: MessageSquare }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-100 dark:shadow-none"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <Icon size={15} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Core Details View panel (Col Span 9) */}
          <div className="lg:col-span-9 w-full">
            
            {loading && appointments.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-12 rounded-2xl text-center shadow-sm">
                <div className="h-8 w-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin mx-auto mb-2"></div>
                <p className="text-xs text-gray-400 font-medium">Synchronizing Secure Medical Cloud Database...</p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                
                {/* 1. VIEW TAB: ANALYTICS DASHBOARD */}
                {activeTab === "dashboard" && stats && (
                  <motion.div
                    key="tab-dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-8"
                  >
                    {/* Stats counters grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="admin-stats-grid">
                      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm text-left">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Appointments</p>
                        <h4 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.totalAppointments}</h4>
                        <p className="text-[9px] text-blue-500 font-bold mt-1.5">Registered clinic log</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm text-left">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Today's Appointments</p>
                        <h4 className="text-2xl font-bold text-blue-600 mt-1">{stats.todayAppointments}</h4>
                        <p className="text-[9px] text-green-500 font-bold mt-1.5">Expected patient queue</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm text-left">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pending Approvals</p>
                        <h4 className="text-2xl font-bold text-yellow-600 mt-1">{stats.pendingAppointments}</h4>
                        <p className="text-[9px] text-yellow-500 font-bold mt-1.5">Requires SMS validation</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm text-left">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Happy Patients</p>
                        <h4 className="text-2xl font-bold text-teal-600 mt-1">{stats.totalPatients}+</h4>
                        <p className="text-[9px] text-teal-500 font-bold mt-1.5">100% Patient Satisfaction</p>
                      </div>
                    </div>

                    {/* Recent incoming appointments panel */}
                    <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-2xl text-left shadow-sm">
                      <div className="flex justify-between items-center mb-4 border-b border-gray-100 dark:border-slate-800/60 pb-3">
                        <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Recent Queue Activity</h3>
                        <button onClick={() => setActiveTab("appointments")} className="text-[11px] text-blue-600 hover:underline font-bold">View Full Bookings</button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-gray-100 dark:border-slate-800/80 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                              <th className="py-3 px-2">Patient</th>
                              <th className="py-3 px-2">Schedule</th>
                              <th className="py-3 px-2">Doctor / Service</th>
                              <th className="py-3 px-2">Status</th>
                            </tr>
                          </thead>
                          <tbody className="text-xs">
                            {appointments.slice(0, 4).map(apt => (
                              <tr key={apt.id} className="border-b border-gray-50 dark:border-slate-800/40 hover:bg-slate-50/50">
                                <td className="py-3.5 px-2">
                                  <p className="font-bold text-slate-800 dark:text-slate-200">{apt.patientName}</p>
                                  <p className="text-[10px] text-gray-400">{apt.phone} • {apt.age}y/o ({apt.gender})</p>
                                </td>
                                <td className="py-3.5 px-2">
                                  <p className="font-bold text-slate-700 dark:text-slate-300">{apt.date}</p>
                                  <p className="text-[10px] text-slate-500">{apt.time}</p>
                                </td>
                                <td className="py-3.5 px-2">
                                  <p className="font-bold text-slate-700 dark:text-slate-300">{doctors.find(d => d.id === apt.doctorId)?.name || "Clinic Staff"}</p>
                                  <p className="text-[10px] text-teal-600 font-semibold">{services.find(s => s.id === apt.serviceId)?.name || "General Checkup"}</p>
                                </td>
                                <td className="py-3.5 px-2">
                                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                                    apt.status === "Confirmed" ? "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400" :
                                    apt.status === "Pending" ? "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-400" :
                                    apt.status === "Completed" ? "bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400" :
                                    "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400"
                                  }`}>
                                    {apt.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. VIEW TAB: APPOINTMENTS FULL MANAGER */}
                {activeTab === "appointments" && (
                  <motion.div
                    key="tab-appointments"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                      {/* Search & filter bars */}
                      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
                        <input
                          type="text"
                          placeholder="Search patients (Name, Phone, ID)..."
                          value={aptSearch}
                          onChange={(e) => setAptSearch(e.target.value)}
                          className="w-full sm:w-72 px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                        />
                        <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto">
                          {["All", "Pending", "Confirmed", "Completed", "Cancelled"].map(st => (
                            <button
                              key={st}
                              onClick={() => setAptFilterStatus(st)}
                              className={`px-3 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                                aptFilterStatus === st
                                  ? "bg-blue-600 border-blue-600 text-white"
                                  : "bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Queue Table */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-gray-100 dark:border-slate-800 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                              <th className="py-3 px-2">Booking ID</th>
                              <th className="py-3 px-2">Patient Details</th>
                              <th className="py-3 px-2">Schedule Time</th>
                              <th className="py-3 px-2">Doctor / Service</th>
                              <th className="py-3 px-2">Status</th>
                              <th className="py-3 px-2 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="text-xs">
                            {filteredAppointments.map(apt => (
                              <tr key={apt.id} className="border-b border-gray-50 dark:border-slate-800/40 hover:bg-slate-50/50">
                                <td className="py-3.5 px-2 font-mono font-bold text-blue-600 dark:text-blue-400">
                                  #{apt.id}
                                </td>
                                <td className="py-3.5 px-2">
                                  <p className="font-bold text-slate-800 dark:text-slate-200">{apt.patientName}</p>
                                  <p className="text-[10px] text-gray-400">{apt.phone}</p>
                                  <p className="text-[10px] text-gray-400">{apt.email || "No email"} • Age: {apt.age} ({apt.gender})</p>
                                  {apt.notes && <p className="text-[9px] mt-1 text-slate-500 italic bg-gray-50 dark:bg-slate-850 p-1.5 rounded">Notes: {apt.notes}</p>}
                                </td>
                                <td className="py-3.5 px-2">
                                  <p className="font-bold text-slate-700 dark:text-slate-300">{apt.date}</p>
                                  <p className="text-[10px] text-slate-500">{apt.time}</p>
                                </td>
                                <td className="py-3.5 px-2">
                                  <p className="font-bold text-slate-700 dark:text-slate-300">{doctors.find(d => d.id === apt.doctorId)?.name || "Clinic Doctor"}</p>
                                  <p className="text-[10px] text-teal-600 font-semibold">{services.find(s => s.id === apt.serviceId)?.name || "Dental Care"}</p>
                                </td>
                                <td className="py-3.5 px-2">
                                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                                    apt.status === "Confirmed" ? "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400" :
                                    apt.status === "Pending" ? "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-400 animate-pulse" :
                                    apt.status === "Completed" ? "bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400" :
                                    "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400"
                                  }`}>
                                    {apt.status}
                                  </span>
                                </td>
                                <td className="py-3.5 px-2 text-right">
                                  <div className="flex justify-end gap-1">
                                    {apt.status === "Pending" && (
                                      <button
                                        onClick={() => handleUpdateAptStatus(apt.id, "Confirmed")}
                                        className="p-1 text-green-600 hover:bg-green-50 rounded"
                                        title="Confirm Booking"
                                      >
                                        <CheckCircle size={15} />
                                      </button>
                                    )}
                                    {apt.status === "Confirmed" && (
                                      <button
                                        onClick={() => handleUpdateAptStatus(apt.id, "Completed")}
                                        className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                                        title="Mark Completed"
                                      >
                                        <Check size={15} />
                                      </button>
                                    )}
                                    {apt.status !== "Cancelled" && apt.status !== "Completed" && (
                                      <button
                                        onClick={() => handleUpdateAptStatus(apt.id, "Cancelled")}
                                        className="p-1 text-yellow-600 hover:bg-yellow-50 rounded"
                                        title="Cancel Booking"
                                      >
                                        <XCircle size={15} />
                                      </button>
                                    )}
                                    <button
                                      onClick={() => handleDeleteApt(apt.id)}
                                      className="p-1 text-red-600 hover:bg-red-50 rounded"
                                      title="Delete Record"
                                    >
                                      <Trash2 size={15} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 3. VIEW TAB: DOCTORS CRUD LIST */}
                {activeTab === "doctors" && (
                  <motion.div
                    key="tab-doctors"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Dentist Registry</h3>
                      <button
                        onClick={() => handleOpenDoctorModal()}
                        className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
                      >
                        <Plus size={14} />
                        <span>Add New Doctor</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="admin-doctors-grid">
                      {doctors.map(d => (
                        <div key={d.id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex gap-4">
                          <img src={d.photo} alt={d.name} className="h-20 w-20 rounded-xl object-cover border shrink-0" referrerPolicy="no-referrer" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">{d.name}</h4>
                            <p className="text-[10px] text-teal-600 font-bold">{d.qualification} • Specialist</p>
                            <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{d.bio}</p>
                            
                            <div className="flex justify-end gap-2 mt-4">
                              <button
                                onClick={() => handleOpenDoctorModal(d)}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 rounded"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteDoctor(d.id)}
                                className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 4. VIEW TAB: SERVICES CRUD LIST */}
                {activeTab === "services" && (
                  <motion.div
                    key="tab-services"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Services Catalog</h3>
                      <button
                        onClick={() => handleOpenServiceModal()}
                        className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
                      >
                        <Plus size={14} />
                        <span>Add New Service</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="admin-services-grid">
                      {services.map(s => (
                        <div key={s.id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex gap-4">
                          <img src={s.image} alt={s.name} className="h-16 w-16 rounded-xl object-cover border shrink-0" referrerPolicy="no-referrer" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">{s.name}</h4>
                            <p className="text-[10px] text-teal-600 font-bold">Icon: {s.icon} • {s.estimatedTime}</p>
                            <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{s.description}</p>
                            
                            <div className="flex justify-end gap-2 mt-3">
                              <button
                                onClick={() => handleOpenServiceModal(s)}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 rounded"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteService(s.id)}
                                className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 5. VIEW TAB: TIMINGS MANAGER */}
                {activeTab === "timings" && (
                  <motion.div
                    key="tab-timings"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Edit Operating Shifts</h3>
                        <button
                          onClick={handleSaveTimings}
                          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
                        >
                          <Save size={14} />
                          <span>Save Schedule Updates</span>
                        </button>
                      </div>

                      <div className="space-y-3">
                        {timings.map((t, idx) => (
                          <div key={t.day} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-gray-100 dark:border-slate-800 rounded-xl gap-3">
                            <div className="flex items-center gap-3 w-40">
                              <span className={`h-2 w-2 rounded-full ${t.isClosed ? "bg-gray-400" : "bg-teal-500"}`}></span>
                              <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{t.day}</span>
                            </div>

                            <div className="flex flex-1 flex-col sm:flex-row gap-4 items-center w-full">
                              {t.isClosed ? (
                                <span className="text-red-500 font-bold text-xs uppercase flex-1 text-left sm:text-center">Closed Whole Day</span>
                              ) : (
                                <>
                                  <div className="flex items-center gap-2 w-full sm:w-auto">
                                    <span className="text-[10px] text-gray-400 shrink-0">Morning:</span>
                                    <input
                                      type="text"
                                      value={t.morningTime}
                                      onChange={(e) => handleTimingChange(idx, "morningTime", e.target.value)}
                                      className="px-2 py-1 text-xs bg-gray-50 dark:bg-slate-800 border rounded focus:outline-none focus:border-blue-500 text-slate-800 dark:text-white"
                                    />
                                  </div>
                                  <div className="flex items-center gap-2 w-full sm:w-auto">
                                    <span className="text-[10px] text-gray-400 shrink-0">Evening:</span>
                                    <input
                                      type="text"
                                      value={t.eveningTime}
                                      onChange={(e) => handleTimingChange(idx, "eveningTime", e.target.value)}
                                      className="px-2 py-1 text-xs bg-gray-50 dark:bg-slate-800 border rounded focus:outline-none focus:border-blue-500 text-slate-800 dark:text-white"
                                    />
                                  </div>
                                </>
                              )}

                              <button
                                type="button"
                                onClick={() => handleToggleClosed(idx)}
                                className={`px-2.5 py-1 text-[10px] font-bold rounded ml-auto transition-colors cursor-pointer ${
                                  t.isClosed 
                                    ? "bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400" 
                                    : "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400"
                                }`}
                              >
                                {t.isClosed ? "Open Day" : "Close Day"}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 6. VIEW TAB: GALLERY ADMIN LIST */}
                {activeTab === "gallery" && (
                  <motion.div
                    key="tab-gallery"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Clinic Media Library</h3>
                      <button
                        onClick={() => setGalleryModalOpen(true)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
                      >
                        <Plus size={14} />
                        <span>Upload Photo URL</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="admin-gallery-grid">
                      {gallery.map(g => (
                        <div key={g.id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm relative group">
                          <img src={g.url} alt={g.title} className="h-32 w-full object-cover shrink-0" referrerPolicy="no-referrer" />
                          <div className="p-3 text-left">
                            <p className="font-bold text-[11px] text-slate-800 dark:text-slate-200 truncate">{g.title}</p>
                            <p className="text-[9px] text-gray-400 uppercase font-semibold">{g.category}</p>
                          </div>
                          <button
                            onClick={() => handleDeleteGallery(g.id)}
                            className="absolute top-2 right-2 p-1.5 bg-red-600/95 hover:bg-red-700 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 7. VIEW TAB: REVIEWS ADMIN LIST */}
                {activeTab === "reviews" && (
                  <motion.div
                    key="tab-reviews"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-6">Patient Reviews Log</h3>

                      <div className="space-y-4">
                        {reviews.map(r => (
                          <div key={r.id} className="flex justify-between items-start p-4 border border-gray-100 dark:border-slate-800 rounded-xl hover:border-red-100 transition-colors">
                            <div className="text-left space-y-1 max-w-2xl">
                              <div className="flex gap-1 text-yellow-500 text-xs">
                                {Array.from({ length: r.rating }).map((_, i) => (
                                  <Star key={i} size={11} fill="currentColor" />
                                ))}
                              </div>
                              <p className="text-xs text-slate-700 dark:text-slate-300 italic">"{r.text}"</p>
                              <p className="text-[10px] text-gray-400 font-bold mt-1">Written by {r.author} • {r.date}</p>
                            </div>
                            <button
                              onClick={() => handleDeleteReview(r.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded"
                              title="Delete Review"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 8. VIEW TAB: PATIENT INQUIRIES LOG */}
                {activeTab === "inquiries" && (
                  <motion.div
                    key="tab-inquiries"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-6">Inquiries Mailbox</h3>

                      <div className="space-y-4">
                        {inquiries.map(inq => (
                          <div 
                            key={inq.id} 
                            className={`p-4 border rounded-xl flex justify-between items-start transition-colors ${
                              inq.status === "Unread"
                                ? "bg-blue-50/20 border-blue-200 dark:border-blue-900"
                                : "bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800"
                            }`}
                          >
                            <div className="text-left space-y-1.5 max-w-2xl">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{inq.name}</span>
                                <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                                  inq.status === "Unread" ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-500"
                                }`}>
                                  {inq.status}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 font-medium">Phone: {inq.phone} | Email: {inq.email || "N/A"}</p>
                              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-gray-50/50 dark:bg-slate-850 p-2 rounded">
                                {inq.message}
                              </p>
                              <p className="text-[9px] text-gray-400">Received @ {new Date(inq.createdAt).toLocaleString()}</p>
                            </div>
                            <div className="flex gap-1">
                              {inq.status === "Unread" && (
                                <button
                                  onClick={() => handleUpdateInquiryStatus(inq.id, "Read")}
                                  className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                                  title="Mark as Read"
                                >
                                  <Check size={14} />
                                </button>
                              )}
                              {inq.status !== "Archived" && (
                                <button
                                  onClick={() => handleUpdateInquiryStatus(inq.id, "Archived")}
                                  className="p-1.5 text-gray-400 hover:bg-gray-50 rounded"
                                  title="Archive"
                                >
                                  <X size={14} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}

                        {inquiries.length === 0 && (
                          <div className="py-8 text-center text-gray-400">
                            <MessageSquare size={32} className="mx-auto mb-2 text-gray-300" />
                            <p className="text-xs">No patient inquiries received yet</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            )}

          </div>

        </div>

      </div>

      {/* --- ADD/EDIT DOCTOR FORM MODAL --- */}
      <AnimatePresence>
        {doctorModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-left overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {selectedDoctor ? "Edit Doctor Profile" : "Register New Doctor"}
                </h3>
                <button onClick={() => setDoctorModalOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveDoctor} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Doctor Name</label>
                    <input
                      type="text"
                      value={docForm.name}
                      onChange={(e) => setDocForm({ ...docForm, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Qualification</label>
                    <input
                      type="text"
                      value={docForm.qualification}
                      onChange={(e) => setDocForm({ ...docForm, qualification: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Specialization (comma-separated)</label>
                  <input
                    type="text"
                    value={docForm.specialization}
                    onChange={(e) => setDocForm({ ...docForm, specialization: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Experience</label>
                    <input
                      type="text"
                      value={docForm.experience}
                      onChange={(e) => setDocForm({ ...docForm, experience: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Languages Spoken</label>
                    <input
                      type="text"
                      value={docForm.languages}
                      onChange={(e) => setDocForm({ ...docForm, languages: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Availability Schedule</label>
                  <input
                    type="text"
                    value={docForm.availability}
                    onChange={(e) => setDocForm({ ...docForm, availability: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Photo Image URL</label>
                  <input
                    type="text"
                    value={docForm.photo}
                    onChange={(e) => setDocForm({ ...docForm, photo: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Short Biography</label>
                  <textarea
                    value={docForm.bio}
                    onChange={(e) => setDocForm({ ...docForm, bio: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white h-20"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
                >
                  Save Doctor Record
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- ADD/EDIT SERVICE FORM MODAL --- */}
      <AnimatePresence>
        {serviceModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-left overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {selectedService ? "Edit Service" : "Add New Service"}
                </h3>
                <button onClick={() => setServiceModalOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveService} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Service Name</label>
                    <input
                      type="text"
                      value={serviceForm.name}
                      onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Est. Treatment Time</label>
                    <input
                      type="text"
                      value={serviceForm.estimatedTime}
                      onChange={(e) => setServiceForm({ ...serviceForm, estimatedTime: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Lucide Icon String</label>
                    <select
                      value={serviceForm.icon}
                      onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                    >
                      <option value="Sparkles">Sparkles</option>
                      <option value="Shield">Shield</option>
                      <option value="Stethoscope">Stethoscope</option>
                      <option value="Award">Award</option>
                      <option value="Grid">Grid</option>
                      <option value="Heart">Heart</option>
                      <option value="Smile">Smile</option>
                      <option value="Zap">Zap</option>
                      <option value="Scissors">Scissors</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Header Image URL</label>
                    <input
                      type="text"
                      value={serviceForm.image}
                      onChange={(e) => setServiceForm({ ...serviceForm, image: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Benefits (comma-separated)</label>
                  <input
                    type="text"
                    value={serviceForm.benefits}
                    onChange={(e) => setServiceForm({ ...serviceForm, benefits: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Service Description</label>
                  <textarea
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white h-20"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
                >
                  Save Service
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- ADD TO GALLERY FORM MODAL --- */}
      <AnimatePresence>
        {galleryModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full text-left"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Add Photo URL</h3>
                <button onClick={() => setGalleryModalOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveGallery} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Photo Title</label>
                  <input
                    type="text"
                    placeholder="E.g. Advanced Autoclave Machine"
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Category</label>
                    <select
                      value={galleryForm.category}
                      onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value as any })}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                    >
                      <option value="Interior">Clinic Interior</option>
                      <option value="Treatment">Treatment Rooms</option>
                      <option value="Equipment">Equipment</option>
                      <option value="Reception">Reception</option>
                      <option value="Doctors">Doctors</option>
                      <option value="Patients">Patients</option>
                      <option value="BeforeAfter">Before & After Smile Transformations</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase">Image Unsplash URL</label>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/..."
                    value={galleryForm.url}
                    onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-slate-800 border rounded-xl text-slate-800 dark:text-white"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
                >
                  Save Gallery Item
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
