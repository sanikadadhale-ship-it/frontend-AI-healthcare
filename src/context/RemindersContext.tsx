import React, { createContext, useContext, useState, useEffect } from 'react';
import { Medication } from '../types';
import { mockMedications } from '../utils/mockData';

interface RemindersContextType {
  medications: Medication[];
  toggleDose: (medId: string, time: string) => void;
  addMedication: (med: Omit<Medication, 'id' | 'todaysLogs' | 'status'>) => void;
  deleteMedication: (id: string) => void;
  streakCount: number;
  todaysCompletedCount: number;
  todaysTotalCount: number;
}

const RemindersContext = createContext<RemindersContextType | undefined>(undefined);

export const RemindersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [medications, setMedications] = useState<Medication[]>(() => {
    const saved = localStorage.getItem('medimind_medications');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return mockMedications;
      }
    }
    return mockMedications;
  });

  useEffect(() => {
    localStorage.setItem('medimind_medications', JSON.stringify(medications));
  }, [medications]);

  const toggleDose = (medId: string, time: string) => {
    setMedications((prev) =>
      prev.map((med) => {
        if (med.id !== medId) return med;
        const updatedLogs = med.todaysLogs.map((log) => {
          if (log.time === time) {
            const nextState = !log.taken;
            return {
              ...log,
              taken: nextState,
              takenAt: nextState ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : undefined,
            };
          }
          return log;
        });
        return { ...med, todaysLogs: updatedLogs };
      })
    );
  };

  const addMedication = (medData: Omit<Medication, 'id' | 'todaysLogs' | 'status'>) => {
    const newMed: Medication = {
      ...medData,
      id: `med_${Date.now()}`,
      status: 'active',
      todaysLogs: medData.timesOfDay.map((t) => ({ time: t, taken: false })),
    };
    setMedications((prev) => [newMed, ...prev]);
  };

  const deleteMedication = (id: string) => {
    setMedications((prev) => prev.filter((m) => m.id !== id));
  };

  const todaysTotalCount = medications.reduce((sum, m) => sum + m.todaysLogs.length, 0);
  const todaysCompletedCount = medications.reduce(
    (sum, m) => sum + m.todaysLogs.filter((l) => l.taken).length,
    0
  );
  const streakCount = 12; // Example streak score

  return (
    <RemindersContext.Provider
      value={{
        medications,
        toggleDose,
        addMedication,
        deleteMedication,
        streakCount,
        todaysCompletedCount,
        todaysTotalCount,
      }}
    >
      {children}
    </RemindersContext.Provider>
  );
};

export const useReminders = (): RemindersContextType => {
  const context = useContext(RemindersContext);
  if (!context) {
    throw new Error('useReminders must be used within a RemindersProvider');
  }
  return context;
};
