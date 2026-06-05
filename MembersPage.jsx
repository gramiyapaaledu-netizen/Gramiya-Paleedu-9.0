import React from 'react';
import MemberList from './MemberList';
import MemberDetails from './MemberDetails';
import '../../styles/members.css';
export default function MembersPage() {
  return (
    <div className="members-page">
      <MemberList />
      <MemberDetails />
    </div>
  );
}
