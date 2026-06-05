import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { societies } from '../../data/mockData';
import { Lock, User, Building2, Eye, EyeOff } from 'lucide-react';
import '../../styles/login.css';
import rimsLogo from '../../assets/rims_logo.png';
import gramiyaLogo from '../../assets/gramiya_logo.png';
export default function LoginPage() {
  const { login, language, toggleLanguage, t } = useApp();
  const navigate = useNavigate();
  const [societyCode, setSocietyCode] = useState(societies[0].id);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const success = login(username, password, societyCode);
    if (success) {
      navigate('/dashboard');
    } else {
      setError(language === 'ta' ? 'தவறான பயனர் பெயர் அல்லது கடவுச்சொல்!' : 'Invalid username or password!');
    }
  };
  return (
    <div className="login-page">
      {/* Language Toggle in top-right */}
      <div className="login-lang-container">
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
      </div>
      {/* Floating particles background decoration */}
      <div className="bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <div className="login-card">
        <div className="login-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src={gramiyaLogo} alt="Gramiya Paaledu" style={{ maxHeight: '80px', maxWidth: '100%', objectFit: 'contain', marginBottom: '14px' }} />
          <p style={{ margin: 0, fontWeight: '600', color: 'var(--text-muted)' }}>{t('appSubtitle')}</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="login-error">{error}</div>}
          <div className="form-group">
            <label className="form-label">
              <span>{t('societyCode')}</span>
              <Building2 size={16} className="input-icon" />
            </label>
            <select
              className="form-input"
              value={societyCode}
              onChange={(e) => setSocietyCode(e.target.value)}
              required
            >
              {societies.map((soc) => (
                <option key={soc.id} value={soc.id}>
                  {soc.id} - {language === 'ta' ? soc.name : soc.nameEn}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">
              <span>{t('username')}</span>
              <User size={16} className="input-icon" />
            </label>
            <input
              type="text"
              className="form-input"
              placeholder={t('username')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">
              <span>{t('password')}</span>
              <Lock size={16} className="input-icon" />
            </label>
            <div className="password-input-wrapper" style={{ position: 'relative' }}>
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                placeholder={t('password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ width: '100%' }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255, 255, 255, 0.4)',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="form-actions" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', margin: '8px 0 16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255, 255, 255, 0.6)', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked />
              <span>{t('rememberMe')}</span>
            </label>
            <a href="#" style={{ color: 'var(--accent-green)', textDecoration: 'none', fontWeight: '500' }}>
              {t('forgotPassword')}
            </a>
          </div>
          <button type="submit" className="login-btn">
            {t('login')}
          </button>
        </form>
        <div className="login-footer-hint" style={{ marginTop: '24px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
          <span>Demo Acc: admin / admin123</span>
        </div>
        <div className="branding-logo" style={{ textAlign: 'center', marginTop: '24px', borderTop: '2px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <p style={{ fontSize: '11px', fontWeight: '700', color: 'var(--primary-blue-dark)', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Developed & Maintained By</p>
          <img src={rimsLogo} alt="Rohan Info Mediaa Softwares" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
        </div>
      </div>
    </div>
  );
}
