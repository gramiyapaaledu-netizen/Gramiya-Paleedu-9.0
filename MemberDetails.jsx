import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import GeneralTab from './tabs/GeneralTab';
import MemberTab from './tabs/MemberTab';
import BankingTab from './tabs/BankingTab';
import ContactTab from './tabs/ContactTab';
import DeductionsTab from './tabs/DeductionsTab';
import AllTab from './tabs/AllTab';
import LoanSection from './LoanSection';
import { Save, Trash2, Printer, LogOut, Users } from 'lucide-react';
export default function MemberDetails() {
  const { selectedMember, updateMember, t, selectMember, language, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState('general'); // general, member, banking, contact, deductions, all
  const [primaryTab, setPrimaryTab] = useState('member'); // member, vendor
  
  // Local edit state
  const [editedMember, setEditedMember] = useState(null);
  useEffect(() => {
    if (selectedMember) {
      setEditedMember(JSON.parse(JSON.stringify(selectedMember)));
    } else {
      setEditedMember(null);
    }
  }, [selectedMember]);
  if (!editedMember) {
    return (
      <div className="member-details-panel">
        <div className="no-placeholder">
          <Users />
          <p>{t('searchMember')}</p>
        </div>
      </div>
    );
  }
  const handleFieldChange = (section, field, value) => {
    setEditedMember(prev => {
      const updated = { ...prev };
      if (section) {
        updated[section] = {
          ...updated[section],
          [field]: value
        };
      } else {
        updated[field] = value;
      }
      return updated;
    });
  };
  const handleSave = () => {
    updateMember(editedMember);
    alert(language === 'ta' ? 'உறுப்பினர் விவரங்கள் வெற்றிகரமாக சேமிக்கப்பட்டன!' : 'Member details saved successfully!');
  };
  const handleDelete = () => {
    if (window.confirm(language === 'ta' ? 'இந்த உறுப்பினரை நீக்க விரும்புகிறீர்களா?' : 'Are you sure you want to delete this member?')) {
      dispatch({ type: 'LOGOUT' }); // Simple clear selection in prototype
      alert(language === 'ta' ? 'உறுப்பினர் நீக்கப்பட்டார்!' : 'Member deleted!');
    }
  };
  const handlePrint = () => {
    window.print();
  };
  const handleExit = () => {
    selectMember(null);
  };
  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <GeneralTab
            member={editedMember}
            onChange={(field, val) => handleFieldChange('banking', field, val)}
          />
        );
      case 'member':
        return (
          <MemberTab
            member={editedMember}
            onChange={(field, val) => handleFieldChange(null, field, val)}
          />
        );
      case 'banking':
        return (
          <BankingTab
            member={editedMember}
            onChange={(field, val) => handleFieldChange('banking', field, val)}
          />
        );
      case 'contact':
        return (
          <ContactTab
            member={editedMember}
            onChange={(field, val) => handleFieldChange('contact', field, val)}
          />
        );
      case 'deductions':
        return (
          <DeductionsTab
            member={editedMember}
            onChange={(field, val) => handleFieldChange(null, field, val)}
          />
        );
      case 'all':
        return <AllTab member={editedMember} />;
      default:
        return null;
    }
  };
  return (
    <div className="member-details-panel">
      {/* Primary Tabs - Member / Vendor */}
      <div className="primary-tabs">
        <button
          className={`primary-tab ${primaryTab === 'member' ? 'active' : ''}`}
          onClick={() => setPrimaryTab('member')}
        >
          {t('memberTab')}
        </button>
        <button
          className={`primary-tab ${primaryTab === 'vendor' ? 'active' : ''}`}
          onClick={() => setPrimaryTab('vendor')}
        >
          {t('vendorTab')}
        </button>
      </div>
      {/* Sub Tabs */}
      <div className="sub-tabs-container">
        <div className="sub-tabs">
          <button
            className={`sub-tab ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            {t('general')}
          </button>
          <button
            className={`sub-tab ${activeTab === 'member' ? 'active' : ''}`}
            onClick={() => setActiveTab('member')}
          >
            {t('memberDetails')}
          </button>
          <button
            className={`sub-tab ${activeTab === 'banking' ? 'active' : ''}`}
            onClick={() => setActiveTab('banking')}
          >
            {t('banking')}
          </button>
          <button
            className={`sub-tab ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            {t('contact')}
          </button>
          <button
            className={`sub-tab ${activeTab === 'deductions' ? 'active' : ''}`}
            onClick={() => setActiveTab('deductions')}
          >
            {t('deductions')}
          </button>
          <button
            className={`sub-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            {t('allDetails')}
          </button>
        </div>
      </div>
      {/* Active Tab Form Content */}
      <div className="tab-content">
        {renderTabContent()}
      </div>
      {/* Loan Section at bottom */}
      <LoanSection
        member={editedMember}
        onLoanChange={(idx, field, value) => {
          setEditedMember(prev => {
            const updated = { ...prev };
            const newLoans = [...updated.loans];
            newLoans[idx] = { ...newLoans[idx], [field]: value };
            updated.loans = newLoans;
            return updated;
          });
        }}
      />
      {/* Action Bar */}
      <div className="action-bar">
        <button className="btn btn-save" onClick={handleSave}>
          <Save />
          {t('save')}
        </button>
        <button className="btn btn-delete" onClick={handleDelete}>
          <Trash2 />
          {t('delete')}
        </button>
        <button className="btn btn-print" onClick={handlePrint}>
          <Printer />
          {t('print')}
        </button>
        <button className="btn btn-exit" onClick={handleExit}>
          <LogOut />
          {t('exit')}
        </button>
      </div>
    </div>
  );
}
