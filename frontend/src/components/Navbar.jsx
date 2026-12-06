import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { 
  GraduationCap, 
  Sprout, 
  BookOpen, 
  Briefcase, 
  Home, 
  Info, 
  Globe, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  Sparkles 
} from 'lucide-react';

export const Navbar = ({ activePage, setActivePage }) => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'student', label: t('student'), icon: GraduationCap },
    { id: 'farmer', label: t('farmer'), icon: Sprout },
    { id: 'knowledge', label: t('knowledge'), icon: BookOpen },
    { id: 'career', label: t('career'), icon: Briefcase },
    { id: 'about', label: t('about'), icon: Info }
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="glass-panel" style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      borderBottom: '1px solid var(--border-color)',
      backgroundColor: 'var(--glass-bg)'
    }}>
      <div className="app-container" style={{ padding: '12px 24px' }}>
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', userSelect: 'none' }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '9px',
              background: 'var(--primary-saffron)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}>
              <Sparkles size={19} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="font-heading" style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                  {t('appName')}
                </span>
                <span className="badge badge-saffron" style={{ fontSize: '0.62rem', padding: '1px 5px' }}>
                  AI
                </span>
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1 }}>
                Multi-Agent Assistant
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav style={{ display: 'none' }} className="desktop-nav">
            <style>{`
              @media (min-width: 900px) {
                .desktop-nav { display: flex !important; align-items: center; gap: 2px; }
                .mobile-toggle { display: none !important; }
              }
            `}</style>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: isActive ? 'var(--bg-card-subtle)' : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: isActive ? '600' : '500',
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  <Icon size={16} style={{ color: isActive ? 'var(--primary-saffron)' : 'currentColor', strokeWidth: isActive ? 2.2 : 1.8 }} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            
            {/* Language Selector */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '4px', 
              background: 'var(--bg-card-subtle)', 
              padding: '4px 8px', 
              borderRadius: '8px', 
              border: '1px solid var(--border-color)' 
            }}>
              <Globe size={14} style={{ color: 'var(--text-muted)' }} />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-primary)',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: '500',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  outline: 'none'
                }}
              >
                <option value="en" style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}>English</option>
                <option value="hi" style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}>हिन्दी</option>
                <option value="mr" style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}>मराठी</option>
              </select>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-card-subtle)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={15} style={{ color: '#FBBF24' }} /> : <Moon size={15} style={{ color: '#6366F1' }} />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-card-subtle)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div style={{
            marginTop: '12px',
            paddingTop: '10px',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: isActive ? 'var(--bg-card-subtle)' : 'transparent',
                    color: isActive ? 'var(--primary-saffron)' : 'var(--text-primary)',
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: isActive ? '600' : '500',
                    fontSize: '0.92rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
