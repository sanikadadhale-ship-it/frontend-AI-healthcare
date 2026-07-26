import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  MapPin,
  Plus,
  Video,
  Building2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Filter,
  Stethoscope,
  ChevronRight,
  PhoneCall,
  Search,
  Check,
  X,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Sparkles,
  FileText,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export interface DoctorAppointment {
  id: string;
  doctorName: string;
  specialty: string;
  hospitalName: string;
  patientName: string;
  patientPhone?: string;
  patientAge?: number;
  patientGender?: string;
  date: string;
  time: string;
  type: 'In-person' | 'Video Consult' | 'Phone';
  status: 'Pending' | 'Accepted' | 'Upcoming' | 'Completed' | 'Cancelled' | 'Rejected';
  rejectionReason?: string;
  doctorNotes?: string;
  symptomsOrNotes?: string;
  doctorAvatar?: string;
}

const initialAppointments: DoctorAppointment[] = [
  {
    id: 'apt_101',
    doctorName: 'Dr. Sarah Jenkins, MD',
    specialty: 'Cardiology & Vascular Health',
    hospitalName: 'Apollo Heart Institute, New Delhi',
    patientName: 'Rahul Sharma',
    patientPhone: '+91 98765 12345',
    patientAge: 42,
    patientGender: 'Male',
    date: new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0],
    time: '10:30 AM',
    type: 'In-person',
    status: 'Pending',
    symptomsOrNotes: 'Experiencing mild chest heaviness and persistent morning BP spikes (145/92). Requesting urgent consult.',
    doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'apt_102',
    doctorName: 'Dr. Sarah Jenkins, MD',
    specialty: 'Cardiology & Vascular Health',
    hospitalName: 'Apollo Heart Institute, New Delhi',
    patientName: 'Priya Verma',
    patientPhone: '+91 98112 88990',
    patientAge: 35,
    patientGender: 'Female',
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    time: '02:15 PM',
    type: 'Video Consult',
    status: 'Pending',
    symptomsOrNotes: 'Follow up on lipid panel report after 4 weeks of atorvastatin 10mg.',
    doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'apt_103',
    doctorName: 'Dr. Rajesh Verma, MBBS, DM',
    specialty: 'Endocrinology & Diabetes',
    hospitalName: 'Max Healthcare Medical Center',
    patientName: 'Alex Morgan (You)',
    patientPhone: '+91 99000 11223',
    patientAge: 29,
    patientGender: 'Male',
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    time: '04:00 PM',
    type: 'Video Consult',
    status: 'Accepted',
    symptomsOrNotes: 'Review fasting blood glucose logs and dietary adjustments.',
    doctorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'apt_104',
    doctorName: 'Dr. Priya Nair, MD',
    specialty: 'General Medicine & Pathology',
    hospitalName: 'Fortis Healthcare Center',
    patientName: 'Vikram Patel',
    patientPhone: '+91 97766 55443',
    patientAge: 51,
    patientGender: 'Male',
    date: '2026-06-15',
    time: '11:00 AM',
    type: 'In-person',
    status: 'Completed',
    symptomsOrNotes: 'Annual routine health checkup and lipid panel verification.',
    doctorNotes: 'Prescribed daily multivitamin, recommended 30 min brisk walk.',
    doctorAvatar: 'https://images.unsplash.com/photo-1594824813566-888242274b8a?auto=format&fit=crop&w=250&q=80',
  },
];

export const DoctorAppointments: React.FC = () => {
  const { t, language } = useLanguage();
  const { user } = useAuth();

  const [appointments, setAppointments] = useState<DoctorAppointment[]>(() => {
    const saved = localStorage.getItem('medimind_appointments');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  // Determine view based directly on logged-in user role
  const isDoctorView = user?.role === 'doctor';

  const [filter, setFilter] = useState<'All' | 'Pending' | 'Accepted' | 'Rejected' | 'Completed'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookModal, setShowBookModal] = useState(false);

  // Reject Modal state
  const [rejectingAptId, setRejectingAptId] = useState<string | null>(null);
  const [rejectionReasonInput, setRejectionReasonInput] = useState('');

  // Doctor Notes Modal state
  const [noteAptId, setNoteAptId] = useState<string | null>(null);
  const [doctorNoteInput, setDoctorNoteInput] = useState('');

  // Toast alert
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New appointment form state (for patient booking)
  const [newDoctor, setNewDoctor] = useState('Dr. Sarah Jenkins, MD');
  const [newSpecialty, setNewSpecialty] = useState('Cardiology & Vascular Health');
  const [newHospital, setNewHospital] = useState('Apollo Heart Institute');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('10:30 AM');
  const [newType, setNewType] = useState<'In-person' | 'Video Consult' | 'Phone'>('In-person');
  const [newNotes, setNewNotes] = useState('');

  useEffect(() => {
    localStorage.setItem('medimind_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoctor || !newDate) return;

    const newApt: DoctorAppointment = {
      id: `apt_${Date.now()}`,
      doctorName: newDoctor.startsWith('Dr.') ? newDoctor : `Dr. ${newDoctor}`,
      specialty: newSpecialty,
      hospitalName: newHospital || 'MediMind Partner Clinic',
      patientName: user?.name || 'Alex Morgan',
      patientPhone: user?.emergencyContact?.phone || '+91 98765 43210',
      patientAge: user?.age || 29,
      patientGender: user?.gender || 'Male',
      date: newDate,
      time: newTime,
      type: newType,
      status: 'Pending', // Sent to doctor for approval
      symptomsOrNotes: newNotes,
      doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=250&q=80',
    };

    setAppointments([newApt, ...appointments]);
    setShowBookModal(false);
    triggerToast(
      language === 'hi'
        ? 'अपॉइंटमेंट का अनुरोध डॉक्टर को भेज दिया गया है। मंजूरी की प्रतीक्षा है।'
        : 'Appointment request sent to Doctor! Pending doctor approval.'
    );

    // Reset fields
    setNewNotes('');
  };

  // Doctor Action: Accept Appointment
  const handleAcceptAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: 'Accepted' as const,
              doctorNotes: a.doctorNotes || 'Appointment accepted by doctor.',
            }
          : a
      )
    );
    const apt = appointments.find((a) => a.id === id);
    triggerToast(
      language === 'hi'
        ? `अपॉइंटमेंट स्वीकार कर लिया गया! (${apt?.patientName || 'मरीज़'})`
        : `Appointment ACCEPTED for ${apt?.patientName || 'Patient'}!`
    );
  };

  // Doctor Action: Open Reject Modal
  const handleOpenRejectModal = (id: string) => {
    setRejectingAptId(id);
    setRejectionReasonInput('Schedule conflict / Doctor on emergency surgery duty.');
  };

  // Doctor Action: Confirm Rejection
  const handleConfirmRejection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingAptId) return;

    setAppointments((prev) =>
      prev.map((a) =>
        a.id === rejectingAptId
          ? {
              ...a,
              status: 'Rejected' as const,
              rejectionReason: rejectionReasonInput || 'Doctor unavailable at selected time slot.',
            }
          : a
      )
    );

    const apt = appointments.find((a) => a.id === rejectingAptId);
    setRejectingAptId(null);
    triggerToast(
      language === 'hi'
        ? `अपॉइंटमेंट अस्वीकार कर दिया गया। (${apt?.patientName || 'मरीज़'})`
        : `Appointment REJECTED for ${apt?.patientName || 'Patient'}.`
    );
  };

  // Doctor Action: Mark Completed
  const handleMarkCompleted = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Completed' as const } : a))
    );
    triggerToast(
      language === 'hi' ? 'अपॉइंटमेंट पूर्ण के रूप में चिह्नित किया गया।' : 'Consultation marked as Completed.'
    );
  };

  // Doctor Action: Save Note
  const handleSaveDoctorNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteAptId) return;

    setAppointments((prev) =>
      prev.map((a) => (a.id === noteAptId ? { ...a, doctorNotes: doctorNoteInput } : a))
    );
    setNoteAptId(null);
    triggerToast(language === 'hi' ? 'डॉक्टर का नोट सहेजा गया।' : 'Doctor note saved successfully.');
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Cancelled' as const } : a))
    );
    triggerToast(language === 'hi' ? 'अपॉइंटमेंट रद्द कर दिया गया।' : 'Appointment cancelled.');
  };

  const filteredAppointments = appointments.filter((a) => {
    const matchesFilter =
      filter === 'All'
        ? true
        : filter === 'Accepted'
        ? a.status === 'Accepted' || a.status === 'Upcoming'
        : a.status === filter;

    const matchesSearch =
      a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.hospitalName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const pendingCount = appointments.filter((a) => a.status === 'Pending').length;
  const acceptedCount = appointments.filter((a) => a.status === 'Accepted' || a.status === 'Upcoming').length;
  const completedCount = appointments.filter((a) => a.status === 'Completed').length;

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-slate-900 text-white px-5 py-3 shadow-2xl border border-emerald-500/30 text-xs font-bold animate-bounce">
          <Sparkles className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm dark:border-emerald-900/60 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800">
                <Stethoscope className="h-3.5 w-3.5 text-emerald-600" />
                {isDoctorView ? 'Doctor Portal Management' : 'MediMind Patient Appointments'}
              </span>

              {pendingCount > 0 && isDoctorView && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-black text-white animate-pulse">
                  {pendingCount} Pending Request{pendingCount > 1 ? 's' : ''}
                </span>
              )}
            </div>

            <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl flex items-center gap-2">
              {isDoctorView
                ? language === 'hi'
                  ? 'डॉक्टर पोर्टल - अपॉइंटमेंट अनुरोध'
                  : 'Doctor Portal - Patient Requests'
                : language === 'hi'
                ? 'डॉक्टर अपॉइंटमेंट बुक करें'
                : 'Doctor Appointments'}
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
              {isDoctorView
                ? 'Review, accept, or reject incoming patient consultation requests with custom notes.'
                : 'Book and track consultations with certified medical specialists.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!isDoctorView && (
              <button
                onClick={() => setShowBookModal(true)}
                className="flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
              >
                <Plus className="h-4 w-4" />
                {language === 'hi' ? 'नई अपॉइंटमेंट बुक करें' : 'Book New Appointment'}
              </button>
            )}
          </div>
        </div>

        {/* Doctor Summary Stats */}
        {isDoctorView && (
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 dark:border-slate-800 pt-4 text-xs">
            <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 p-3 border border-amber-200 dark:border-amber-900/40">
              <p className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                Pending Approval
              </p>
              <p className="text-xl font-black text-amber-800 dark:text-amber-200">{pendingCount}</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 p-3 border border-emerald-200 dark:border-emerald-900/40">
              <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                Accepted / Scheduled
              </p>
              <p className="text-xl font-black text-emerald-800 dark:text-emerald-200">{acceptedCount}</p>
            </div>
            <div className="rounded-2xl bg-blue-50 dark:bg-blue-950/40 p-3 border border-blue-200 dark:border-blue-900/40">
              <p className="text-[10px] font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">
                Completed Consultations
              </p>
              <p className="text-xl font-black text-blue-800 dark:text-blue-200">{completedCount}</p>
            </div>
          </div>
        )}
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center rounded-2xl bg-slate-100 p-1 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          {(['All', 'Pending', 'Accepted', 'Rejected', 'Completed'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all relative ${
                filter === tab
                  ? 'bg-white text-emerald-800 shadow-sm dark:bg-slate-900 dark:text-emerald-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {tab === 'Pending' ? (language === 'hi' ? 'लंबित (Pending)' : 'Pending') : tab}
              {tab === 'Pending' && pendingCount > 0 && (
                <span className="ml-1.5 rounded-full bg-amber-500 px-1.5 py-0.2 text-[9px] text-white">
                  {pendingCount}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isDoctorView ? 'Search patient name or symptom...' : 'Search doctor or specialty...'}
            className="w-full rounded-2xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((apt) => (
            <div
              key={apt.id}
              className={`rounded-3xl border p-5 shadow-sm transition-all ${
                apt.status === 'Pending'
                  ? 'border-amber-300 bg-amber-50/20 dark:border-amber-900/60 dark:bg-amber-950/10'
                  : apt.status === 'Accepted' || apt.status === 'Upcoming'
                  ? 'border-emerald-200 bg-white dark:border-emerald-900/40 dark:bg-slate-900'
                  : apt.status === 'Rejected'
                  ? 'border-rose-200 bg-rose-50/20 dark:border-rose-900/40 dark:bg-slate-900'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                {/* Doctor & Patient Details */}
                <div className="flex items-start gap-4">
                  <img
                    src={
                      apt.doctorAvatar ||
                      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=250&q=80'
                    }
                    alt={apt.doctorName}
                    className="h-14 w-14 rounded-2xl object-cover ring-2 ring-emerald-500/20 shrink-0"
                  />

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                        {apt.doctorName}
                      </h3>

                      {/* Status Badges */}
                      <span
                        className={`rounded-full px-3 py-0.5 text-[10px] font-bold border flex items-center gap-1 ${
                          apt.status === 'Pending'
                            ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800'
                            : apt.status === 'Accepted' || apt.status === 'Upcoming'
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
                            : apt.status === 'Rejected'
                            ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-800'
                            : 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950 dark:text-blue-300'
                        }`}
                      >
                        {apt.status === 'Pending' && <Clock className="h-3 w-3 text-amber-600" />}
                        {apt.status === 'Accepted' && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
                        {apt.status === 'Rejected' && <XCircle className="h-3 w-3 text-rose-600" />}
                        {apt.status === 'Pending'
                          ? language === 'hi' ? 'लंबित (Pending Doctor Approval)' : 'Pending Doctor Approval'
                          : apt.status === 'Accepted'
                          ? language === 'hi' ? 'स्वीकृत (Accepted)' : 'Accepted'
                          : apt.status === 'Rejected'
                          ? language === 'hi' ? 'अस्वीकृत (Rejected)' : 'Rejected'
                          : apt.status}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {apt.specialty}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" />
                      {apt.hospitalName}
                    </p>

                    {/* Patient Information Tag */}
                    <div className="pt-1 flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                      <User className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Patient: {apt.patientName}</span>
                      {apt.patientAge && <span className="text-slate-500 dark:text-slate-400 font-normal">({apt.patientAge} yrs, {apt.patientGender})</span>}
                      {apt.patientPhone && (
                        <a
                          href={`tel:${apt.patientPhone}`}
                          className="ml-2 text-[11px] text-emerald-600 hover:underline flex items-center gap-1"
                        >
                          <PhoneCall className="h-3 w-3" /> {apt.patientPhone}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Date, Time & Actions */}
                <div className="flex flex-col lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
                  <div className="text-left lg:text-right space-y-0.5">
                    <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center lg:justify-end gap-1.5">
                      <CalendarIcon className="h-3.5 w-3.5 text-emerald-600" />
                      {apt.date}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center lg:justify-end gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {apt.time} ({apt.type})
                    </p>
                  </div>

                  {/* DOCTOR ACTION BUTTONS (ACCEPT / REJECT / COMPLETE) */}
                  {isDoctorView ? (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {apt.status === 'Pending' && (
                        <>
                          <button
                            onClick={() => handleAcceptAppointment(apt.id)}
                            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
                          >
                            <Check className="h-4 w-4" />
                            {language === 'hi' ? 'स्वीकार करें (Accept)' : 'Accept Request'}
                          </button>

                          <button
                            onClick={() => handleOpenRejectModal(apt.id)}
                            className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 px-3.5 py-2 text-xs font-bold text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300 transition-all"
                          >
                            <X className="h-4 w-4" />
                            {language === 'hi' ? 'अस्वीकार करें (Reject)' : 'Reject'}
                          </button>
                        </>
                      )}

                      {(apt.status === 'Accepted' || apt.status === 'Upcoming') && (
                        <>
                          <button
                            onClick={() => handleMarkCompleted(apt.id)}
                            className="flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            {language === 'hi' ? 'पूर्ण करें (Complete)' : 'Mark Completed'}
                          </button>

                          <button
                            onClick={() => {
                              setNoteAptId(apt.id);
                              setDoctorNoteInput(apt.doctorNotes || '');
                            }}
                            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 px-3 py-2 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            <FileText className="h-3.5 w-3.5 text-emerald-600" />
                            {language === 'hi' ? 'नोट जोड़ें' : 'Add Doctor Note'}
                          </button>

                          <button
                            onClick={() => handleOpenRejectModal(apt.id)}
                            className="rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                            title="Cancel/Reject"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  ) : (
                    /* PATIENT ACTION BUTTONS */
                    apt.status === 'Pending' || apt.status === 'Upcoming' || apt.status === 'Accepted' ? (
                      <button
                        onClick={() => cancelAppointment(apt.id)}
                        className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
                      >
                        Cancel Booking
                      </button>
                    ) : null
                  )}
                </div>
              </div>

              {/* Patient Symptoms / Reason */}
              {apt.symptomsOrNotes && (
                <div className="mt-3 rounded-2xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                  <span className="font-bold text-slate-900 dark:text-slate-200">Patient Symptoms / Notes: </span>
                  {apt.symptomsOrNotes}
                </div>
              )}

              {/* Rejection Reason Box */}
              {apt.status === 'Rejected' && apt.rejectionReason && (
                <div className="mt-3 rounded-2xl bg-rose-50 p-3 text-xs text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-900/50 flex items-start gap-2">
                  <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Rejection Reason from Doctor: </span>
                    {apt.rejectionReason}
                  </div>
                </div>
              )}

              {/* Doctor Prescription / Advice Notes Box */}
              {apt.doctorNotes && (
                <div className="mt-3 rounded-2xl bg-emerald-50 p-3 text-xs text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900/50 flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Doctor Advice & Notes: </span>
                    {apt.doctorNotes}
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800 bg-white dark:bg-slate-900">
            <Stethoscope className="mx-auto h-10 w-10 text-slate-400" />
            <p className="mt-2 text-sm font-bold text-slate-700 dark:text-slate-300">
              No appointment records found.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isDoctorView
                ? 'No patient consultation requests match your filter.'
                : 'Book a consultation with top specialists directly in MediMind.'}
            </p>
          </div>
        )}
      </div>

      {/* REJECT REASON MODAL */}
      {rejectingAptId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-rose-200 bg-white p-6 shadow-2xl dark:border-rose-900 dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-black text-rose-700 dark:text-rose-400 flex items-center gap-2">
                <XCircle className="h-5 w-5" />
                Reject Appointment Request
              </h3>
              <button
                onClick={() => setRejectingAptId(null)}
                className="rounded-xl p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmRejection} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Reason for Rejection (Visible to Patient)
                </label>
                <textarea
                  rows={3}
                  required
                  value={rejectionReasonInput}
                  onChange={(e) => setRejectionReasonInput(e.target.value)}
                  placeholder="e.g. Schedule full, Doctor on emergency surgery, or outside OPD hours..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRejectingAptId(null)}
                  className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-2 font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-rose-600 hover:bg-rose-500 px-5 py-2 font-bold text-white shadow-md shadow-rose-600/20"
                >
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DOCTOR NOTES MODAL */}
      {noteAptId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-600" />
                Add Doctor Prescription / Advice Note
              </h3>
              <button
                onClick={() => setNoteAptId(null)}
                className="rounded-xl p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveDoctorNote} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Clinical Advice / Prescription Instructions
                </label>
                <textarea
                  rows={4}
                  required
                  value={doctorNoteInput}
                  onChange={(e) => setDoctorNoteInput(e.target.value)}
                  placeholder="e.g. Continue blood pressure meds, maintain low-sodium diet, recheck BP after 1 week..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNoteAptId(null)}
                  className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-2 font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2 font-bold text-white shadow-md shadow-emerald-600/20"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BOOK APPOINTMENT MODAL (PATIENT) */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-emerald-600" />
                Book Doctor Consultation
              </h3>
              <button
                onClick={() => setShowBookModal(false)}
                className="rounded-xl p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAppointment} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Select Specialist / Doctor Name
                </label>
                <select
                  value={newDoctor}
                  onChange={(e) => {
                    setNewDoctor(e.target.value);
                    if (e.target.value.includes('Sarah')) setNewSpecialty('Cardiology & Vascular Health');
                    else if (e.target.value.includes('Rajesh')) setNewSpecialty('Endocrinology & Diabetes');
                    else if (e.target.value.includes('Priya')) setNewSpecialty('General Medicine');
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="Dr. Sarah Jenkins, MD">Dr. Sarah Jenkins, MD (Cardiology)</option>
                  <option value="Dr. Rajesh Verma, DM">Dr. Rajesh Verma, DM (Endocrinology)</option>
                  <option value="Dr. Priya Nair, MD">Dr. Priya Nair, MD (General Medicine)</option>
                  <option value="Dr. Vikram Sen, MS">Dr. Vikram Sen, MS (Orthopedics)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Specialty
                  </label>
                  <input
                    type="text"
                    value={newSpecialty}
                    onChange={(e) => setNewSpecialty(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Consultation Type
                  </label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="In-person">In-person</option>
                    <option value="Video Consult">Video Consult</option>
                    <option value="Phone">Phone</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Hospital / Clinic Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Apollo Hospital / Max Healthcare"
                  value={newHospital}
                  onChange={(e) => setNewHospital(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Time Slot
                  </label>
                  <select
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Primary Symptoms / Reason for Visit
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your primary query or symptoms..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBookModal(false)}
                  className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-2 font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2 font-bold text-white shadow-md shadow-emerald-600/20"
                >
                  Send Booking Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
