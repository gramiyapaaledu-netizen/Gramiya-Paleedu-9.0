import React from 'react';
import { useApp } from '../../../context/AppContext';
import { Landmark, User, ShieldAlert, Phone } from 'lucide-react';
export default function AllTab({ member }) {
  const { t } = useApp();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="info-section">
        <h3 className="info-section-title">
          <User size={16} />
          {t('memberTab')} / உறுப்பினர் விவரங்கள்
        </h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">{t('memberNameEn')}</span>
            <span className="info-value">{member.nameEn}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('memberNameTa')}</span>
            <span className="info-value">{member.nameTa}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('milkCollectionPlace')}</span>
            <span className="info-value">{member.milkCollectionPlace}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('fatherHusbandName')}</span>
            <span className="info-value">{member.fatherNameEn}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('gender')}</span>
            <span className="info-value">{member.gender}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('category')}</span>
            <span className="info-value">{member.category}</span>
          </div>
        </div>
      </div>
      <div className="info-section">
        <h3 className="info-section-title">
          <Landmark size={16} />
          {t('banking')} / வங்கி விவரங்கள்
        </h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">{t('bankName')}</span>
            <span className="info-value">{member.banking?.bankName || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('branchName')}</span>
            <span className="info-value">{member.banking?.branchName || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('accountNo')}</span>
            <span className="info-value">{member.banking?.accountNo || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('accountHolderName')}</span>
            <span className="info-value">{member.banking?.accountHolderName || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('ifscCode')}</span>
            <span className="info-value">{member.banking?.ifscCode || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('hasAccountInBank')}</span>
            <span className="info-value">{member.banking?.hasAccount ? t('yes') : t('no')}</span>
          </div>
        </div>
      </div>
      <div className="info-section">
        <h3 className="info-section-title">
          <Phone size={16} />
          {t('contact')} / தொடர்பு விவரங்கள்
        </h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">{t('mobileNumber')}</span>
            <span className="info-value">{member.contact?.mobile || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('email')}</span>
            <span className="info-value">{member.contact?.email || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('village')}</span>
            <span className="info-value">{member.contact?.village || 'N/A'}</span>
          </div>
          <div className="info-item" style={{ gridColumn: 'span 3' }}>
            <span className="info-label">{t('address')}</span>
            <span className="info-value">{member.contact?.address || 'N/A'}</span>
          </div>
        </div>
      </div>
      <div className="info-section">
        <h3 className="info-section-title">
          <ShieldAlert size={16} />
          Shares & Other Info / பங்கு மற்றும் இதர விவரங்கள்
        </h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">{t('shareCount')}</span>
            <span className="info-value">{member.shareCount}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('shareAmount')}</span>
            <span className="info-value">₹ {member.shareAmount}</span>
          </div>
          <div className="info-item">
            <span className="info-label">{t('dpuMember')}</span>
            <span className="info-value">{member.dpuMember ? `Yes (${member.dpuNumber})` : 'No'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
