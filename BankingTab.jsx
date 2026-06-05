import React from 'react';
import { useApp } from '../../../context/AppContext';
import { banks } from '../../../data/mockData';
export default function BankingTab({ member, onChange }) {
  const { t } = useApp();
  return (
    <div className="form-grid">
      <div className="form-group">
        <label className="form-label">
          <span>{t('bankName')}</span>
          <span className="label-ta">வங்கி பெயர்</span>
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
      <div className="form-group">
        <label className="form-label">
          <span>{t('branchName')}</span>
          <span className="label-ta">கிளை பெயர்</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.banking?.branchName || ''}
          onChange={(e) => onChange('branchName', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('accountType')}</span>
          <span className="label-ta">கணக்கு வகை</span>
        </label>
        <select
          className="form-select"
          value={member.banking?.accountType || 'savings'}
          onChange={(e) => onChange('accountType', e.target.value)}
        >
          <option value="savings">{t('savings')} / சேமிப்பு</option>
          <option value="current">{t('current')} / நடப்பு</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('accountNo')}</span>
          <span className="label-ta">கணக்கு எண்</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.banking?.accountNo || ''}
          onChange={(e) => onChange('accountNo', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('ifscCode')}</span>
          <span className="label-ta">IFSC குறியீடு</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.banking?.ifscCode || ''}
          onChange={(e) => onChange('ifscCode', e.target.value)}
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
    </div>
  );
}
