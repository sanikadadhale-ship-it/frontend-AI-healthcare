import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
  };
}

export const translations: Translations = {
  dashboard: { en: 'Dashboard', hi: 'डैशबोर्ड' },
  nearbyHospitals: { en: 'Nearby Hospitals & Pharmacies', hi: 'निकटतम अस्पताल और स्टोर' },
  aiChat: { en: 'AI Health Chat', hi: 'एआई स्वास्थ्य चैट' },
  medicineReminders: { en: 'Medicine Reminders', hi: 'दवा अनुस्मारक' },
  doctorAppointments: { en: 'Doctor Appointments', hi: 'डॉक्टर अपॉइंटमेंट' },
  uploadReport: { en: 'Upload Report', hi: 'रिपोर्ट अपलोड' },
  chatHistory: { en: 'Chat History', hi: 'चैट इतिहास' },
  userProfile: { en: 'User Profile', hi: 'उपयोगकर्ता प्रोफ़ाइल' },
  emergencySos: { en: 'Emergency SOS', hi: 'आपातकालीन SOS' },
  settings: { en: 'Settings', hi: 'सेटिंग्स' },
  askAi: { en: 'Ask MediMind AI', hi: 'मेडीमाइंड एआई से पूछें' },
  getDirections: { en: 'Get Directions', hi: 'दिशा-निर्देश प्राप्त करें' },
  callEmergency: { en: 'Call Emergency', hi: 'आपातकालीन कॉल करें' },
  bookAppointment: { en: 'Book Appointment', hi: 'अपॉइंटमेंट बुक करें' },
  language: { en: 'Language', hi: 'भाषा' },
  darkMode: { en: 'Dark Mode', hi: 'डार्क मोड' },
  lightMode: { en: 'Light Mode', hi: 'लाइट मोड' },
  disclaimer: {
    en: 'Medical Disclaimer: MediMind AI provides information for educational and wellness guidance only. Always seek advice from a qualified doctor for clinical decisions.',
    hi: 'चिकित्सा अस्वीकरण: मेडीमाइंड एआई केवल शैक्षिक और स्वास्थ्य मार्गदर्शन प्रदान करता है। नैदानिक निर्णयों के लिए हमेशा योग्य डॉक्टर से परामर्श लें।',
  },
  goodDay: { en: 'Good day', hi: 'नमस्ते' },
  vitalStatus: { en: 'Live Health Telemetry', hi: 'लाइव स्वास्थ्य टेलीमेट्री' },
  bloodGroup: { en: 'Blood Group', hi: 'रक्त समूह' },
  openMaps: { en: 'Open in Google Maps', hi: 'गूगल मैप्स में खोलें' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('medimind_language');
    return (saved === 'hi' ? 'hi' : 'en') as Language;
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('medimind_language', lang);
  };

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language] || translations[key]['en'];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
