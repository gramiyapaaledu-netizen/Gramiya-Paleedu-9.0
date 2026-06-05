import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, UserPlus } from 'lucide-react';
export default function MemberList() {
  const { members, selectedMember, selectMember, language, t, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const getMemberName = (m) => {
    return language === 'ta' ? m.nameTa : m.nameEn;
  };
  const filteredMembers = members.filter(m => {
    const query = search.toLowerCase();
    const noMatch = m.memberNo.toLowerCase().includes(query);
    const nameEnMatch = m.nameEn.toLowerCase().includes(query);
    const nameTaMatch = m.nameTa.toLowerCase().includes(query);
    return noMatch || nameEnMatch || nameTaMatch;
  });
  const handleAddNew = () => {
    // Generate new member number
    const maxNo = members.reduce((max, m) => {
      const num = parseInt(m.memberNo);
      return num > max ? num : max;
    }, 0);
    const newNo = String(maxNo + 1).padStart(4, '0');
    const newMember = {
      id: Date.now(),
      memberNo: newNo,
      nameEn: 'New Member',
      nameTa: 'புதிய உறுப்பினர்',
      fatherNameEn: '',
      fatherNameTa: '',
      birthDate: '1990-01-01',
      joinDate: new Date().toISOString().split('T')[0],
      gender: 'male',
      category: 'BC',
      occupation: 'Agriculture',
      milkCollectionPlace: '1 - Main',
      milkCollectionPlaceTa: '1 - முதன்மை',
      wardName: '',
      wardRelation: 'Father',
      shareCount: 1,
      shareAmount: 100,
      isMilkPourer: true,
      dpuMember: false,
      dpuNumber: '',
      photo: null,
      banking: {
        accountNo: '',
        accountHolderName: '',
        bankName: 'Indian Bank',
        branchName: '',
        accountType: 'savings',
        ifscCode: '',
        hasAccount: false
      },
      contact: {
        mobile: '',
        altMobile: '',
        email: '',
        address: '',
        village: '',
        district: '',
        state: 'Tamil Nadu',
        pincode: ''
      },
      loans: [
        { loanNo: '', holderName: '', amount: 0, bank: '', status: '' },
        { loanNo: '', holderName: '', amount: 0, bank: '', status: '' },
        { loanNo: '', holderName: '', amount: 0, bank: '', status: '' }
      ]
    };
    dispatch({ type: 'ADD_MEMBER', payload: newMember });
    selectMember(newMember);
  };
  return (
    <div className="member-list-panel">
      <div className="member-search-bar">
        <input
          type="text"
          placeholder={t('searchMember')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Search className="search-icon" />
      </div>
      <div style={{ padding: '8px 16px', display: 'flex', justifyContent: 'flex-end' }}>
        <button 
          onClick={handleAddNew}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            color: 'var(--accent-green)',
            padding: '6px 12px',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          <UserPlus size={14} />
          {t('addNewMember')}
        </button>
      </div>
      <div className="member-list">
        {filteredMembers.map((m) => {
          const isActive = selectedMember && selectedMember.id === m.id;
          return (
            <div
              key={m.id}
              className={`member-list-item ${isActive ? 'active' : ''}`}
              onClick={() => selectMember(m)}
            >
              <div className="member-no">{m.memberNo}</div>
              <div className="member-info">
                <span className="name">{getMemberName(m)}</span>
                <span className="name-ta">{m.nameTa}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="member-list-footer">
        {t('totalMembers')}: {filteredMembers.length}
      </div>
    </div>
  );
}