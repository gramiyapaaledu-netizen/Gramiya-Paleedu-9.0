import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Droplets, 
  IndianRupee, 
  Landmark, 
  Plus, 
  FileText, 
  Clock, 
  TrendingUp, 
  UserPlus 
} from 'lucide-react';
import '../../styles/dashboard.css';
export default function Dashboard() {
  const { currentSociety, members, milkRecords, language, t } = useApp();
  const navigate = useNavigate();
  const getSocietyName = () => {
    if (!currentSociety) return '';
    return language === 'ta' ? currentSociety.name : currentSociety.nameEn;
  };
  // Calculations
  const totalMembersCount = members.length;
  
  const activeLoansCount = members.reduce((acc, m) => {
    const active = m.loans.filter(l => l.status === 'active').length;
    return acc + active;
  }, 0);
  // Today is 2026-06-03 in the app metadata
  const todayStr = "2026-06-03";
  const todaysRecords = milkRecords.filter(r => r.date === todayStr);
  
  const todaysLiters = todaysRecords.reduce((acc, r) => acc + r.quantity, 0);
  const avgFat = todaysRecords.length > 0 
    ? (todaysRecords.reduce((acc, r) => acc + r.fat, 0) / todaysRecords.length).toFixed(1) 
    : "0.0";
  const todaysAmount = todaysRecords.reduce((acc, r) => acc + r.amount, 0);
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };
  // Recent milk collections
  const recentActivities = milkRecords.slice(0, 5).map(record => {
    const time = "10 mins ago"; // mock time
    const textTa = `உறுப்பினர் ${record.memberNo} (${record.memberName}) பால் அளவீடு: ${record.quantity} லிட், கொழுப்பு: ${record.fat}%`;
    const textEn = `Member ${record.memberNo} (${record.memberName}) poured ${record.quantity} Ltrs of Milk (Fat: ${record.fat}%)`;
    
    return {
      id: record.id,
      dotColor: record.session === 'morning' ? 'amber' : 'blue',
      text: language === 'ta' ? textTa : textEn,
      time: time
    };
  });
  return (
    <div className="dashboard">
      <div className="welcome-banner">
        <h1>{t('welcomeMessage')}, {getSocietyName()}!</h1>
        <p>{t('appSubtitle')} - {t('version')} • {new Date().toLocaleDateString(language === 'ta' ? 'ta-IN' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card green" onClick={() => navigate('/members')}>
          <div className="stat-header">
            <div className="stat-icon">
              <Users size={22} />
            </div>
            <div className="stat-trend">
              <TrendingUp size={12} /> +12%
            </div>
          </div>
          <div className="stat-value">{totalMembersCount}</div>
          <div className="stat-label">{t('totalMembersCount')}</div>
        </div>
        <div className="stat-card blue" onClick={() => navigate('/members')}>
          <div className="stat-header">
            <div className="stat-icon">
              <Landmark size={22} />
            </div>
            <div className="stat-trend">
              <span>Active</span>
            </div>
          </div>
          <div className="stat-value">{activeLoansCount}</div>
          <div className="stat-label">{t('activeLoans')}</div>
        </div>
        <div className="stat-card amber" onClick={() => navigate('/milk-collection')}>
          <div className="stat-header">
            <div className="stat-icon">
              <Droplets size={22} />
            </div>
            <div className="stat-trend">
              <span>{t('todaysSummary')}</span>
            </div>
          </div>
          <div className="stat-value">{todaysLiters.toFixed(1)} L</div>
          <div className="stat-label">{t('totalMilk')} (Fat: {avgFat}%)</div>
        </div>
        <div className="stat-card purple" onClick={() => navigate('/milk-collection')}>
          <div className="stat-header">
            <div className="stat-icon">
              <IndianRupee size={22} />
            </div>
            <div className="stat-trend">
              <span>Today</span>
            </div>
          </div>
          <div className="stat-value">{formatCurrency(todaysAmount)}</div>
          <div className="stat-label">{t('totalAmount')}</div>
        </div>
      </div>
      <div className="dashboard-grid">
        <div className="card">
          <h3 className="card-title">
            <Clock size={18} />
            {t('recentActivity')}
          </h3>
          <div className="activity-list">
            {recentActivities.map(act => (
              <div key={act.id} className="activity-item">
                <div className="activity-left">
                  <div className={`activity-dot ${act.dotColor}`}></div>
                  <span className="activity-text">{act.text}</span>
                </div>
                <span className="activity-time">{act.time}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="card-title">
            <TrendingUp size={18} />
            {t('quickActions')}
          </h3>
          <div className="quick-actions-grid">
            <div className="quick-action" onClick={() => navigate('/members')}>
              <div className="quick-action-icon">
                <UserPlus />
              </div>
              <span className="quick-action-label">{t('addNewMember')}</span>
            </div>
            <div className="quick-action" onClick={() => navigate('/milk-collection')}>
              <div className="quick-action-icon">
                <Droplets />
              </div>
              <span className="quick-action-label">{t('enterCollection')}</span>
            </div>
            <div className="quick-action" onClick={() => navigate('/coming-soon?feature=purchase-registers')}>
              <div className="quick-action-icon">
                <FileText />
              </div>
              <span className="quick-action-label">{t('viewReports')}</span>
            </div>
            <div className="quick-action" onClick={() => navigate('/members')}>
              <div className="quick-action-icon">
                <Landmark />
              </div>
              <span className="quick-action-label">{t('manageLoan')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
