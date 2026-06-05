import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { banks } from '../../data/mockData';
import { Landmark } from 'lucide-react';
export default function LoanSection({ member, onLoanChange }) {
  const { t } = useApp();
  const [activeLoanIdx, setActiveLoanIdx] = useState(0);
  const activeLoan = member.loans[activeLoanIdx] || { loanNo: '', holderName: '', amount: 0, bank: '', status: '' };
  const handleFieldChange = (field, value) => {
    onLoanChange(activeLoanIdx, field, value);
  };
  return (
    <div className="loan-section">
      <div className="loan-tabs">
        <button
          type="button"
          className={`loan-tab ${activeLoanIdx === 0 ? 'active' : ''}`}
          onClick={() => setActiveLoanIdx(0)}
        >
          {t('loan')} 1 / கடன் 1
        </button>
        <button
          type="button"
          className={`loan-tab ${activeLoanIdx === 1 ? 'active' : ''}`}
          onClick={() => setActiveLoanIdx(1)}
        >
          {t('loan')} 2 / கடன் 2
        </button>
        <button
          type="button"
          className={`loan-tab ${activeLoanIdx === 2 ? 'active' : ''}`}
          onClick={() => setActiveLoanIdx(2)}
        >
          {t('loan')} 3 / கடன் 3
        </button>
      </div>
      <div className="loan-content">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">
              <span>{t('loanAccountNo')}</span>
              <span className="label-ta">கடன் கணக்கு எண்</span>
            </label>
            <input
              type="text"
              className="form-input"
              value={activeLoan.loanNo || ''}
              onChange={(e) => {
                handleFieldChange('loanNo', e.target.value);
                if (!activeLoan.status) {
                  handleFieldChange('status', 'active');
                }
              }}
            />
          </div>
          <div className="form-group">
            <label className="form-label">
              <span>{t('loanAccountHolder')}</span>
              <span className="label-ta">கடன் கணக்கின் பெயர்</span>
            </label>
            <input
              type="text"
              className="form-input"
              value={activeLoan.holderName || ''}
              onChange={(e) => handleFieldChange('holderName', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">
              <span>{t('loanAmount')}</span>
              <span className="label-ta">கடன் தொகை</span>
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-green)', fontWeight: '600' }}>₹</span>
              <input
                type="number"
                className="form-input"
                style={{ paddingLeft: '32px' }}
                value={activeLoan.amount || ''}
                onChange={(e) => handleFieldChange('amount', parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">
              <span>{t('loanBank')}</span>
              <span className="label-ta">வங்கி</span>
            </label>
            <select
              className="form-select"
              value={activeLoan.bank || ''}
              onChange={(e) => handleFieldChange('bank', e.target.value)}
            >
              <option value="">Select Bank</option>
              {banks.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
