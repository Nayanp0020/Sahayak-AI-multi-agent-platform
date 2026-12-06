import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { StudentPage } from './pages/StudentPage';
import { FarmerPage } from './pages/FarmerPage';
import { KnowledgePage } from './pages/KnowledgePage';
import { CareerPage } from './pages/CareerPage';
import { AboutPage } from './pages/AboutPage';

function AppContent() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage setActivePage={setActivePage} />;
      case 'student':
        return <StudentPage />;
      case 'farmer':
        return <FarmerPage />;
      case 'knowledge':
        return <KnowledgePage />;
      case 'career':
        return <CareerPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main style={{ flex: 1 }}>
        {renderPage()}
      </main>
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
