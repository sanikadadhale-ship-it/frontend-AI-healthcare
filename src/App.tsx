import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { RemindersProvider } from './context/RemindersContext';
import { LanguageProvider } from './context/LanguageContext';
import { MainLayout } from './layouts/MainLayout';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RemindersProvider>
          <LanguageProvider>
            <Router>
              <MainLayout />
            </Router>
          </LanguageProvider>
        </RemindersProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
