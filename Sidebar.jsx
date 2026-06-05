import React from 'react';
import { useApp } from '../../context/AppContext';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Droplets,
  ShoppingCart,
  Calculator,
  Settings,
  FileText,
  DollarSign,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Landmark
} from 'lucide-react';
import rimsLogo from '../../assets/rims_logo.png';
import gramiyaLogo from '../../assets/gramiya_logo.png';
export default function Sidebar() {
  const { sidebarCollapsed, t, logout, dispatch } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const toggleSidebar = () => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  };
  const navSections = [
    {
      title: t('records'),
      items: [
        { path: '/dashboard', label: t('dashboard'), icon: LayoutDashboard },
        { path: '/members', label: t('members'), icon: Users },
        { path: '/milk-collection', label: t('milkCollection'), icon: Droplets },
      ]
    },
    {
      title: t('transactions'),
      items: [
        { path: '/coming-soon?feature=purchase-records', label: t('purchaseRecords'), icon: ShoppingCart },
        { path: '/coming-soon?feature=sales-page', label: t('salesPage'), icon: FileText },
        { path: '/coming-soon?feature=cash-distribution', label: t('cashDistribution'), icon: DollarSign },
      ]
    },
    {
      title: t('registers'),
      items: [
        { path: '/coming-soon?feature=accounting-records-1', label: t('accountingRecords1'), icon: Calculator },
        { path: '/coming-soon?feature=accounting-records-2', label: t('accountingRecords2'), icon: Calculator },
        { path: '/coming-soon?feature=purchase-registers', label: t('purchaseRegisters'), icon: ClipboardList },
        { path: '/coming-soon?feature=accounting-registers', label: t('accountingRegisters'), icon: ClipboardList },
      ]
    },
    {
      title: t('settings'),
      items: [
        { path: '/coming-soon?feature=general-settings', label: t('generalSettings'), icon: Settings },
        { path: '/coming-soon?feature=purchase-settings', label: t('purchaseSettings'), icon: Settings },
        { path: '/coming-soon?feature=accounting-settings', label: t('accountingSettings'), icon: Settings },
        { path: '/coming-soon?feature=create-deductions', label: t('createDeductions'), icon: ClipboardList },
        { path: '/coming-soon?feature=sales-price', label: t('salesPrice'), icon: DollarSign },
        { path: '/coming-soon?feature=price-list', label: t('priceList'), icon: ClipboardList },
      ]
    }
  ];
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header" style={{ padding: sidebarCollapsed ? '15px' : '12px 20px', minHeight: '70px', display: 'flex', alignItems: 'center' }}>
        {sidebarCollapsed ? (
          <div className="logo-icon" style={{ fontSize: '20px', margin: '0 auto' }}>🐄</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '4px' }}>
            <img src={gramiyaLogo} alt="Gramiya Paaledu" style={{ maxHeight: '42px', width: '100%', objectFit: 'contain' }} />
            <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.6)', fontWeight: '600', textAlign: 'right' }}>{t('version')}</span>
          </div>
        )}
      </div>
      <div className="sidebar-nav">
        {navSections.map((section, idx) => (
          <div key={idx} className="nav-section">
            <div className="nav-section-title">{section.title}</div>
            {section.items.map((item, itemIdx) => {
              const isActive = location.pathname === item.path || 
                (item.path.includes('coming-soon') && location.pathname + location.search === item.path);
              const Icon = item.icon;
              return (
                <Link
                  key={itemIdx}
                  to={item.path}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
      <div className="sidebar-footer" style={{ padding: sidebarCollapsed ? '10px 0' : '15px' }}>
        <button className="btn-collapse" onClick={toggleSidebar}>
          {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
        <button className="nav-item" onClick={handleLogout} style={{ border: 'none', background: 'transparent', width: '100%', padding: '10px 24px' }}>
          <LogOut className="nav-icon" style={{ color: '#ff4d4d' }} />
          <span className="nav-label" style={{ color: '#ff4d4d', fontWeight: '700' }}>{t('logout')}</span>
        </button>
        {!sidebarCollapsed && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '12px', marginTop: '4px' }}>
            <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontWeight: '600', textTransform: 'uppercase' }}>Powered By</span>
            <img src={rimsLogo} alt="RIMS Softwares" style={{ height: '24px', width: 'auto', objectFit: 'contain' }} />
          </div>
        )}
      </div>
    </div>
  );
}
