import React from 'react';
import { useApp } from '../../../context/AppContext';
import { User } from 'lucide-react';
export default function MemberTab({ member, onChange }) {
  const { t } = useApp();
  return (
    <div className="form-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
      <div className="form-grid" style={{ gridColumn: 'span 1' }}>
        <div className="form-group">
          <label className="form-label">
            <span>{t('memberNameEn')}</span>
            <span className="label-ta">உறுப்பினர் பெயர் (English)</span>
          </label>
          <input
            type="text"
            className="form-input"
            value={member.nameEn || ''}
            onChange={(e) => onChange('nameEn', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('memberNameTa')}</span>
            <span className="label-ta">உறுப்பினர் பெயர் (தமிழ்)</span>
          </label>
          <input
            type="text"
            className="form-input"
            value={member.nameTa || ''}
            onChange={(e) => onChange('nameTa', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('milkCollectionPlace')}</span>
            <span className="label-ta">பால் சேகரிக்கும் இடம்</span>
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <select
              className="form-select"
              value={member.milkCollectionPlace || ''}
              onChange={(e) => {
                onChange('milkCollectionPlace', e.target.value);
                onChange('milkCollectionPlaceTa', e.target.value === '1 - Main' ? '1 - முதன்மை' : '2 - துணை மையம்');
              }}
              style={{ flex: 1 }}
            >
              <option value="1 - Main">1 - Main</option>
              <option value="2 - Sub Center">2 - Sub Center</option>
              <option value="3 - Branch">3 - Branch Center</option>
            </select>
          </div>
        </div>
        <div className="form-group" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn-secondary-action" style={{ margin: 0, height: '41px' }}>
            {t('changeMilkPlace')}
          </button>
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('fatherHusbandName')}</span>
            <span className="label-ta">தந்தை, கணவர் பெயர் (English)</span>
          </label>
          <input
            type="text"
            className="form-input"
            value={member.fatherNameEn || ''}
            onChange={(e) => onChange('fatherNameEn', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">
            <span>{t('fatherHusbandNameTa')}</span>
            <span className="label-ta">தந்தை, கணவர் பெயர் (தமிழ்)</span>
          </label>
          <input
            type="text"
            className="form-input"
            value={member.fatherNameTa || ''}
            onChange={(e) => onChange('fatherNameTa', e.target.value)}
          />
        </div>
        <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '10px', marginTop: '14px' }}>
          <input
            type="checkbox"
            id="dpuMember"
            checked={member.dpuMember || false}
            onChange={(e) => onChange('dpuMember', e.target.checked)}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          <label htmlFor="dpuMember" className="form-label" style={{ cursor: 'pointer', display: 'inline' }}>
            <span>{t('dpuMember')}</span> / <span className="label-ta">டி.பி.யூ உறுப்பினர்</span>
          </label>
        </div>
        {member.dpuMember && (
          <div className="form-group">
            <label className="form-label">
              <span>{t('dpuNumber')}</span>
              <span className="label-ta">டி.பி.யூ எண்</span>
            </label>
            <input
              type="text"
              className="form-input"
              value={member.dpuNumber || ''}
              onChange={(e) => onChange('dpuNumber', e.target.value)}
            />
          </div>
        )}
      </div>
      <div className="member-photo-section">
        <div className="member-photo">
          {member.photo ? (
            <img src={member.photo} alt="Member" />
          ) : (
            <User />
          )}
        </div>
        <button type="button" className="photo-btn">
          {t('changeMilkPlace')}
        </button>
      </div>
    </div>
  );
}
 