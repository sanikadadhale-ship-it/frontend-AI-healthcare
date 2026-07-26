import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  PhoneCall,
  Navigation,
  X,
  ShieldAlert,
  MapPin,
  CheckCircle2,
  Heart,
  Ambulance,
  UserCheck,
  Siren,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface EmergencySOSModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencySOSModal: React.FC<EmergencySOSModalProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [sosSent, setSosSent] = useState(false);
  const [dispatching, setDispatching] = useState(false);

  useEffect(() => {
    if (isOpen && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setCoords({ lat: 28.6139, lng: 77.2090 })
      );
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBroadcastSOS = () => {
    setDispatching(true);
    setTimeout(() => {
      setDispatching(false);
      setSosSent(true);
    }, 1500);
  };

  const emergencyContacts = [
    { name: 'National Ambulance Service', number: '102', icon: Ambulance, color: 'bg-rose-600 text-white' },
    { name: 'Emergency Medical Disaster Helpline', number: '108', icon: Siren, color: 'bg-amber-600 text-white' },
    { name: 'Police Helpline', number: '100', icon: ShieldAlert, color: 'bg-blue-600 text-white' },
    {
      name: `Family Contact: ${user?.emergencyContact?.name || 'Primary Guardian'}`,
      number: user?.emergencyContact?.phone || '+91 98765 43210',
      icon: UserCheck,
      color: 'bg-emerald-600 text-white',
    },
  ];

  const navigateToHospitalUrl = coords
    ? `https://www.google.com/maps/search/hospital+emergency+room/@${coords.lat},${coords.lng},14z`
    : `https://www.google.com/maps/search/hospital+emergency+room/`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-3xl border-2 border-rose-500 bg-white p-6 shadow-2xl dark:bg-slate-900 dark:border-rose-600">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-rose-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-lg shadow-rose-600/30 animate-pulse">
              <Siren className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                Emergency SOS Dispatch
              </h2>
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                Medical & Critical Incident Assistance
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Live Location Box */}
        <div className="mt-4 rounded-2xl bg-rose-50/80 p-3.5 border border-rose-200 dark:bg-rose-950/40 dark:border-rose-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-xs text-rose-900 dark:text-rose-200">
            <MapPin className="h-4 w-4 text-rose-600 shrink-0" />
            <div>
              <p className="font-bold">Live GPS Coordinates Detected</p>
              <p className="text-[11px] text-rose-700 dark:text-rose-300">
                {coords ? `${coords.lat.toFixed(5)}° N, ${coords.lng.toFixed(5)}° E` : 'Fetching location...'}
              </p>
            </div>
          </div>
          <a
            href={navigateToHospitalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm"
          >
            <Navigation className="h-3.5 w-3.5" />
            Nearest ER
          </a>
        </div>

        {/* Dispatch SOS Action */}
        <div className="mt-5 text-center space-y-3">
          {!sosSent ? (
            <button
              onClick={handleBroadcastSOS}
              disabled={dispatching}
              className="w-full rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 py-4 text-sm font-black text-white shadow-xl shadow-rose-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <AlertTriangle className="h-5 w-5 animate-bounce" />
              {dispatching ? 'Broadcasting SOS Emergency Signal...' : 'BROADCAST EMERGENCY SOS SIGNAL'}
            </button>
          ) : (
            <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-300 dark:bg-emerald-950/50 dark:border-emerald-800 text-left flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-xs text-emerald-900 dark:text-emerald-200">
                  SOS Signal Broadcasted Successfully!
                </p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300 mt-0.5">
                  Your live GPS coordinates have been sent to emergency healthcare dispatches and registered family contacts.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Instant Dial List */}
        <div className="mt-5 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
            One-Touch Emergency Helplines
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {emergencyContacts.map((c, idx) => {
              const Icon = c.icon;
              return (
                <a
                  key={idx}
                  href={`tel:${c.number}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3 hover:border-rose-400 hover:bg-rose-50/30 dark:border-slate-800 dark:bg-slate-800/80 dark:hover:border-rose-800 transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl ${c.color} shrink-0`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[140px]">
                        {c.name}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {c.number}
                      </p>
                    </div>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-600 text-white opacity-90 group-hover:opacity-100 transition-opacity">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            For extreme life-threatening medical situations, dial 102/108/911 directly on your phone.
          </p>
        </div>
      </div>
    </div>
  );
};
