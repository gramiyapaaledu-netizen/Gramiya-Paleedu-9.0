import React from 'react';
import { useApp } from '../../../context/AppContext';
import { categories, occupations } from '../../../data/mockData';
import { Check } from 'lucide-react';
export default function DeductionsTab({ member, onChange }) {
  const { t } = useApp();
  return (
    <div className="form-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
      <div className="form-grid" style={{ gridColumn: 'span 1' }}>
        <div className="form-group">
          <label className="form-label">
            <span>{t('birthDate')}</span>
            <span className="label-ta">பிறந்த தேதி</span>
          </label>
          <input
            type="date"
            className="form-input"
            value={member.birthDate || ''}
            onChange={(e) => onChange('birthDate', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('societyJoinDate')}</span>
            <span className="label-ta">சங்கத்தில் சேர்ந்த தேதி</span>
          </label>
          <input
            type="date"
            className="form-input"
            value={member.joinDate || ''}
            onChange={(e) => onChange('joinDate', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('gender')}</span>
            <span className="label-ta">பாலினம்</span>
          </label>
          <select
            className="form-select"
            value={member.gender || ''}
            onChange={(e) => onChange('gender', e.target.value)}
          >
            <option value="male">{t('male')} / ஆண்</option>
            <option value="female">{t('female')} / பெண்</option>
            <option value="other">{t('other')} / மற்றவை</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('category')}</span>
            <span className="label-ta">வகுப்பு</span>
          </label>
          <select
            className="form-select"
            value={member.category || ''}
            onChange={(e) => onChange('category', e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('occupation')}</span>
            <span className="label-ta">தொழில்</span>
          </label>
          <select
            className="form-select"
            value={member.occupation || ''}
            onChange={(e) => onChange('occupation', e.target.value)}
          >
            {occupations.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('wardName')}</span>
            <span className="label-ta">வாரிசு பெயர்</span>
          </label>
          <input
            type="text"
            className="form-input"
            value={member.wardName || ''}
            onChange={(e) => onChange('wardName', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('wardRelation')}</span>
            <span className="label-ta">வாரிசு உறவுமுறை</span>
          </label>
          <select
            className="form-select"
            value={member.wardRelation || 'Father'}
            onChange={(e) => onChange('wardRelation', e.target.value)}
          >
            <option value="Father">Father / தந்தை</option>
            <option value="Mother">Mother / தாய்</option>
            <option value="Husband">Husband / கணவர்</option>
            <option value="Wife">Wife / மனைவி</option>
            <option value="Son">Son / மகன்</option>
            <option value="Daughter">Daughter / மகள்</option>
          </select>
        </div>
        <div className="form-group" style={{ justifyContent: 'center' }}>
          <label className="form-label">
            <span>{t('isMilkPourer')}</span>
            <span className="label-ta">இவர் பால் ஊற்றுவரா ?</span>
          </label>
          <div className="has-account-toggle">
            <button
              type="button"
              className="yes-btn"
              style={{
                opacity: member.isMilkPourer ? 1 : 0.5,
                background: member.isMilkPourer ? 'linear-gradient(135deg, #10b981, #059669)' : '#374151'
              }}
              onClick={() => onChange('isMilkPourer', !member.isMilkPourer)}
            >
              <Check size={16} />
              {t('yes')}
            </button>
          </div>
        </div>
      </div>
      <div className="member-photo-section" style={{ borderStyle: 'solid', gap: '16px', background: 'rgba(16, 185, 129, 0.03)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
          <div className="form-group">
            <label className="form-label">
              <span>{t('shareCount')}</span>
              <span className="label-ta">பங்குகளின் எண்ணிக்கை</span>
            </label>
            <input
              type="number"
              className="form-input"
              value={member.shareCount || 0}
              onChange={(e) => {
                const count = parseInt(e.target.value) || 0;
                onChange('shareCount', count);
                onChange('shareAmount', count * 100); // assume 100 per share
              }}
            />
          </div>
          <div className="form-group">
            <label className="form-label">
              <span>{t('shareAmount')}</span>
              <span className="label-ta">பங்குத்தொகை</span>
            </label>
            <input
              type="text"
              className="form-input calculated-field"
              value={`₹ ${member.shareAmount || 0}`}
              disabled
            />
          </div>
        </div>
        <button type="button" className="yes-btn" style={{ width: '100%', fontSize: '12px', padding: '10px' }}>
          {t('registerAsMember')}
        </button>
      </div>
    </div>
  );
}
