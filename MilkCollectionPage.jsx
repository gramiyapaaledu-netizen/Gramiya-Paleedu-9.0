import React, { useState, useMemo } from 'react';
import { Droplets, Sun, Moon, Plus, Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import '../../styles/milk-collection.css';

export default function MilkCollectionPage() {
  const { members = [], milkRecords = [], addMilkRecord, t } = useApp();

  const today = new Date().toISOString().split('T')[0];

  const [session, setSession] = useState('morning');
  const [formDate, setFormDate] = useState(today);
  const [filterDate, setFilterDate] = useState(today);

  const [memberId, setMemberId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [fat, setFat] = useState('');
  const [snf, setSnf] = useState('8.5');

  const selectedMember = useMemo(() => {
    return members.find(
      (m) =>
        String(m.id) === String(memberId) ||
        String(m.memberNo) === String(memberId)
    );
  }, [members, memberId]);

  const rate = useMemo(() => {
    const fatValue = parseFloat(fat);

    if (isNaN(fatValue) || fatValue <= 0) return 0;

    return Number((fatValue * 8.5 + 2).toFixed(2));
  }, [fat]);

  const amount = useMemo(() => {
    const qty = parseFloat(quantity);

    if (isNaN(qty) || qty <= 0 || rate <= 0) return 0;

    return Number((qty * rate).toFixed(2));
  }, [quantity, rate]);

  const filteredRecords = useMemo(() => {
    return milkRecords.filter((r) => r.date === filterDate);
  }, [milkRecords, filterDate]);

  const sessionRecords = useMemo(() => {
    return filteredRecords.filter((r) => r.session === session);
  }, [filteredRecords, session]);

  const totalLiters = useMemo(() => {
    return sessionRecords.reduce(
      (sum, r) => sum + Number(r.quantity || 0),
      0
    );
  }, [sessionRecords]);

  const avgFat = useMemo(() => {
    if (!sessionRecords.length) return 0;

    const total = sessionRecords.reduce(
      (sum, r) => sum + Number(r.fat || 0),
      0
    );

    return Number((total / sessionRecords.length).toFixed(1));
  }, [sessionRecords]);

  const totalAmount = useMemo(() => {
    return sessionRecords.reduce(
      (sum, r) => sum + Number(r.amount || 0),
      0
    );
  }, [sessionRecords]);

  const tableTotalQty = useMemo(() => {
    return filteredRecords.reduce(
      (sum, r) => sum + Number(r.quantity || 0),
      0
    );
  }, [filteredRecords]);

  const tableTotalAmount = useMemo(() => {
    return filteredRecords.reduce(
      (sum, r) => sum + Number(r.amount || 0),
      0
    );
  }, [filteredRecords]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!memberId || !quantity || !fat || !snf) return;

    addMilkRecord({
      id: Date.now(),
      date: formDate,
      session,
      memberNo: selectedMember?.memberNo || memberId,
      memberName: selectedMember?.name || '',
      quantity: Number(quantity),
      fat: Number(fat),
      snf: Number(snf),
      rate,
      amount
    });

    setMemberId('');
    setQuantity('');
    setFat('');
    setSnf('8.5');
  };

  return (
    <div className="collection-page">

      <div className="collection-header">
        <h2>
          <Droplets size={22} />
          {t('milkCollection')}
        </h2>

        <div className="session-toggle">
          <button
            type="button"
            className={`session-btn ${session === 'morning' ? 'active' : ''}`}
            onClick={() => setSession('morning')}
          >
            <Sun size={16} />
            Morning
          </button>

          <button
            type="button"
            className={`session-btn ${session === 'evening' ? 'active' : ''}`}
            onClick={() => setSession('evening')}
          >
            <Moon size={16} />
            Evening
          </button>
        </div>
      </div>

      <div className="collection-summary">
        <div className="summary-card">
          <div className="summary-value">
            {totalLiters.toFixed(1)}
          </div>
          <div className="summary-label">
            Total Liters
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-value">
            {avgFat}%
          </div>
          <div className="summary-label">
            Avg Fat
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-value">
            ₹{totalAmount.toFixed(2)}
          </div>
          <div className="summary-label">
            Total Amount
          </div>
        </div>
      </div>

      <div className="collection-form-card">
        <h3>Add Collection</h3>

        <form className="collection-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={formDate}
              onChange={(e) => setFormDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Member</label>

            <select
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
            >
              <option value="">Select Member</option>

              {members.map((m) => (
                <option
                  key={m.id || m.memberNo}
                  value={m.id || m.memberNo}
                >
                  {m.memberNo} - {m.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Fat %</label>
            <input
              type="number"
              value={fat}
              onChange={(e) => setFat(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>SNF %</label>
            <input
              type="number"
              value={snf}
              onChange={(e) => setSnf(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Rate</label>
            <input
              value={`₹ ${rate.toFixed(2)}`}
              disabled
            />
          </div>

          <div className="form-group">
            <label>Amount</label>
            <input
              value={`₹ ${amount.toFixed(2)}`}
              disabled
            />
          </div>

          <button type="submit" className="btn-add-entry">
            <Plus size={18} />
            Add Entry
          </button>
        </form>
      </div>

      <div className="records-card">
        <div className="records-header">
          <h3>Collection Records</h3>

          <div className="date-filter">
            <Calendar size={16} />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />
          </div>
        </div>

        <div className="records-table-container">
          <table className="records-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Member No</th>
                <th>Name</th>
                <th>Qty</th>
                <th>Fat</th>
                <th>SNF</th>
                <th>Rate</th>
                <th>Amount</th>
                <th>Session</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan="9" className="empty-row">
                    No Records Found
                  </td>
                </tr>
              ) : (
                filteredRecords.map((r, index) => (
                  <tr key={r.id || index}>
                    <td>{index + 1}</td>
                    <td>{r.memberNo}</td>
                    <td>{r.memberName}</td>
                    <td>{Number(r.quantity).toFixed(1)}</td>
                    <td>{Number(r.fat).toFixed(1)}</td>
                    <td>{Number(r.snf).toFixed(1)}</td>
                    <td>₹{Number(r.rate).toFixed(2)}</td>
                    <td>₹{Number(r.amount).toFixed(2)}</td>
                    <td>{r.session}</td>
                  </tr>
                ))
              )}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan="3">
                  <strong>Total</strong>
                </td>

                <td>
                  <strong>{tableTotalQty.toFixed(1)}</strong>
                </td>

                <td colSpan="3"></td>

                <td>
                  <strong>
                    ₹{tableTotalAmount.toFixed(2)}
                  </strong>
                </td>

                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}