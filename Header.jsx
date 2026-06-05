import React from 'react';
import { useApp } from '../../context/AppContext';
import { useLocation } from 'react-router-dom';
export default function Header() {
  const { currentSociety, currentUser, language, toggleLanguage, t } = useApp();
  const location = useLocation();
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return t('dashboard');
    if (path === '/members') return t('members');
    if (path === '/milk-collection') return t('milkCollection');
    if (path === '/coming-soon') {
      const searchParams = new URLSearchParams(location.search);
      const feature = searchParams.get('feature');
      if (feature) {
        // convert kebab-case to camelCase
        const camelCase = feature.replace(/-([a-z0-9])/g, (g) => g[1].toUpperCase());
        return t(camelCase) || t('comingSoon');
      }
      return t('comingSoon');
    }
    return '';
  };
  const getSocietyName = () => {
    if (!currentSociety) return '';
    return language === 'ta' ? currentSociety.name : currentSociety.nameEn;
  };
  const getUserName = () => {
    if (!currentUser) return '';
    return language === 'ta' ? currentUser.nameTa : currentUser.name;
  };
  return (
    <div className="header">
      <div className="header-left">
        <h2 className="page-title">{getPageTitle()}</h2>
      </div>
      <div className="header-right">
        {currentSociety && (
          <>
            <div className="society-badge">
              <span>🏛️ {currentSociety.id} - {getSocietyName()}</span>
            </div>
            <div className="member-count-badge">
              <span>👥 {t('totalMembers')}: {currentSociety.totalMembers}</span>
            </div>
          </>
        )}
        <div className="lang-toggle">
          <button
            className={`lang-btn ${language === 'en' ? 'active' : ''}`}
            onClick={toggleLanguage}
          >
            EN
          </button>
          <button
            className={`lang-btn ${language === 'ta' ? 'active' : ''}`}
            onClick={toggleLanguage}
          >
            தமிழ்
          </button>
        </div>
        <div className="user-menu">
          <div className="user-avatar">
            {currentUser ? currentUser.username[0].toUpperCase() : 'A'}
          </div>
          <span className="user-name">{getUserName()}</span>
        </div>
      </div>
    </div>
  );
}
