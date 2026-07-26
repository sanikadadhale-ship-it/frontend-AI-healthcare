import React, { useState } from 'react';
import { Pill, Clock, CheckCircle2, Circle, AlertCircle, Plus, Trash2, Calendar, ShieldCheck, Heart } from 'lucide-react';
import { useReminders } from '../context/RemindersContext';

export const MedicineReminderCard: React.FC = () => {
  const {
    medications,
    toggleDose,
    addMedication,
    deleteMedication,
    streakCount,
    todaysCompletedCount,
    todaysTotalCount,
  } = useReminders();

  const [showAddModal, setShowAddModal] = useState(false);
  const [newMedName, setNewMedName] = useState('');
  const [newDosage, setNewDosage] = useState('');
  const [newFrequency, setNewFrequency] = useState('Once daily in the morning');
  const [newTime, setNewTime] = useState('08:00');
  const [newPurpose, setNewPurpose] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedName || !newDosage) return;

    addMedication({
      name: newMedName,
      dosage: newDosage,
      frequency: newFrequency,
      timesOfDay: [newTime],
      purpose: newPurpose || 'Health Maintenance',
      doctor: 'Dr. Primary Care',
      refillCount: 3,
      startDate: new Date().toISOString().split('T')[0],
      instructions: 'Take as directed by your healthcare provider.',
    });

    setNewMedName('');
    setNewDosage('');
    setNewPurpose('');
    setShowAddModal(false);
  };

  const progressPercent = todaysTotalCount > 0 ? Math.round((todaysCompletedCount / todaysTotalCount) * 100) : 0;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      {/* Top Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400">
              <Heart className="h-5 w-5 text-emerald-500 fill-emerald-500" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              Daily Medication Tracker
              <span className="text-xs text-emerald-500">💚</span>
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {todaysCompletedCount} of {todaysTotalCount} doses completed today
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Streak Badge */}
          <div className="flex items-center gap-1.5 rounded-2xl bg-amber-50 px-3 py-1.5 dark:bg-amber-950/40 border border-amber-200/50 dark:border-amber-900/30">
            <span className="text-sm">🔥</span>
            <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
              {streakCount} Day Streak
            </span>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-500 transition-all"
          >
            <Plus className="h-4 w-4" />
            Add Medication
          </button>
        </div>
      </div>

      {/* Daily Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-semibold">
          <span className="text-slate-700 dark:text-slate-300 flex items-center gap-1">
            <Heart className="h-3 w-3 text-emerald-500 fill-emerald-500" />
            Today's Adherence Score
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">{progressPercent}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-blue-600 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Medication List */}
      <div className="space-y-3">
        {medications.map((med) => {
          const isBloodMed = med.purpose.toLowerCase().includes('lipid') || med.purpose.toLowerCase().includes('cardio') || med.purpose.toLowerCase().includes('pressure');
          return (
            <div
              key={med.id}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40 transition-colors hover:border-slate-300 dark:hover:border-slate-700"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1">
                      {isBloodMed && <span title="Blood / Cardiovascular Medicine">🩸</span>}
                      {med.name}
                    </h4>
                    <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                      {med.dosage}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {med.purpose} • <span className="italic">{med.frequency}</span>
                  </p>
                </div>

                <button
                  onClick={() => deleteMedication(med.id)}
                  className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                  title="Remove Medication"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              {/* Dose Checkboxes */}
              <div className="mt-3 flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/50 dark:border-slate-700/50">
                {med.todaysLogs.map((log, idx) => (
                  <button
                    key={idx}
                    onClick={() => toggleDose(med.id, log.time)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                      log.taken
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {log.taken ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Clock className="h-4 w-4 text-slate-400" />
                    )}
                    <span>{log.time}</span>
                    {log.taken && log.takenAt && (
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-normal">
                        ({log.takenAt})
                      </span>
                    )}
                  </button>
                ))}

                {med.refillCount <= 2 && (
                  <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-1 rounded-lg">
                    <AlertCircle className="h-3 w-3" />
                    Refill Soon ({med.refillCount} left)
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Medication Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Heart className="h-5 w-5 text-emerald-500 fill-emerald-500" />
              Add New Medication Reminder
            </h3>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Medication Name
                </label>
                <input
                  type="text"
                  required
                  value={newMedName}
                  onChange={(e) => setNewMedName(e.target.value)}
                  placeholder="e.g. Lisinopril (Blood Pressure), Metformin, Omega-3"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Dosage
                  </label>
                  <input
                    type="text"
                    required
                    value={newDosage}
                    onChange={(e) => setNewDosage(e.target.value)}
                    placeholder="e.g. 10 mg, 2 puffs"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Dose Time
                  </label>
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Purpose / Condition
                </label>
                <input
                  type="text"
                  value={newPurpose}
                  onChange={(e) => setNewPurpose(e.target.value)}
                  placeholder="e.g. Blood pressure regulation 🩸, lipid balance"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-500 transition-all"
                >
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

