import React from 'react';
import { useApp } from '../../../context/AppContext';
export default function ContactTab({ member, onChange }) {
  const { t } = useApp();
  return (
    <div className="form-grid">
      <div className="form-group">
        <label className="form-label">
          <span>{t('mobileNumber')}</span>
          <span className="label-ta">கைபேசி எண்</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.contact?.mobile || ''}
          onChange={(e) => onChange('mobile', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('altMobileNumber')}</span>
          <span className="label-ta">மாற்று கைபேசி எண்</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.contact?.altMobile || ''}
          onChange={(e) => onChange('altMobile', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('email')}</span>
          <span className="label-ta">மின்னஞ்சல்</span>
        </label>
        <input
          type="email"
          className="form-input"
          value={member.contact?.email || ''}
          onChange={(e) => onChange('email', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('pincode')}</span>
          <span className="label-ta">அஞ்சல் குறியீடு</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.contact?.pincode || ''}
          onChange={(e) => onChange('pincode', e.target.value)}
        />
      </div>
      <div className="form-group full-width">
        <label className="form-label">
          <span>{t('address')}</span>
          <span className="label-ta">முகவரி</span>
        </label>
        <textarea
          className="form-textarea"
          value={member.contact?.address || ''}
          onChange={(e) => onChange('address', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('village')}</span>
          <span className="label-ta">கிராமம்</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.contact?.village || ''}
          onChange={(e) => onChange('village', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label className="form-label">
          <span>{t('district')}</span>
          <span className="label-ta">மாவட்டம்</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={member.contact?.district || ''}
          onChange={(e) => onChange('district', e.target.value)}
        />
      </div>
    </div>
  );
}
