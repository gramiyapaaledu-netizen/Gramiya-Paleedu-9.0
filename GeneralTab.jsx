import React from 'react';
import { useApp } from '../../../context/AppContext';
import { banks } from '../../../data/mockData';
import { Check } from 'lucide-react';
export default function GeneralTab({ member, onChange }) {
  const { t } = useApp();
  return (
    <div className="form-grid">
      <div className="form-group">
        <label className="form-label">
          <span>{t('accountNo')}</span>
          <span className="label-ta">கணக்கு எண்</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.banking?.accountNo || ''}
          disabled
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('accountHolderName')}</span>
          <span className="label-ta">கணக்கு வைத்திருப்பவர் பெயர்</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.banking?.accountHolderName || ''}
          onChange={(e) => onChange('accountHolderName', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('bank')}</span>
          <span className="label-ta">வங்கி</span>
        </label>
        <select
          className="form-select"
          value={member.banking?.bankName || ''}
          onChange={(e) => onChange('bankName', e.target.value)}
        >
          <option value="">Select Bank</option>
          {banks.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group" style={{ justifyContent: 'center' }}>
        <label className="form-label">
          <span>{t('hasAccountInBank')}</span>
          <span className="label-ta">இவருக்கு வங்கி பட்டுவாடாவா ?</span>
        </label>
        <div className="has-account-toggle">
          <button
            type="button"
            className="yes-btn"
            style={{
              opacity: member.banking?.hasAccount ? 1 : 0.5,
              background: member.banking?.hasAccount ? 'linear-gradient(135deg, #10b981, #059669)' : '#374151'
            }}
            onClick={() => onChange('hasAccount', !member.banking?.hasAccount)}
          >
            <Check size={16} />
            {t('yes')}
          </button>
        </div>
      </div>
      <div className="form-group full-width" style={{ marginTop: '10px' }}>
        <button type="button" className="btn-secondary-action">
          {t('createNewAccount')}
        </button>
      </div>
    </div>
  );
}
