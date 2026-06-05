import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Construction } from 'lucide-react';
export default function ComingSoon() {
  const { t } = useApp();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:4000/api/coming-soon');
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to load data');
        setItems(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      gap: '20px',
      color: 'var(--text-muted)',
      textAlign: 'center',
      padding: '40px'
    }}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); opacity: 0.8; }
        }
        .coming-soon-icon {
          animation: pulse 2s infinite ease-in-out;
          color: var(--accent-green);
        }
      `}</style>
      <div
        style={{
          textAlign: 'center',
          padding: '80px 20px',
          color: 'rgba(255, 255, 255, 0.5)',
        }}
      >
        <Construction
          size={64}
          style={{ animation: 'pulse 2s infinite', marginBottom: '24px' }}
        />
        <h2 style={{ fontSize: '28px', marginBottom: '12px', color: 'rgba(255, 255, 255, 0.7)' }}>
          {t('comingSoon')}
        </h2>
        <p style={{ fontSize: '16px' }}>This feature is under development</p>
      </div>
      <div style={{ width: '100%', maxWidth: 700, textAlign: 'left', marginTop: 20 }}>
        {loading && <p style={{ color: 'white' }}>Loading MySQL data...</p>}
        {error && <p style={{ color: '#ffb3b3' }}>Error: {error}</p>}
        {!loading && !error && (
          <div style={{ marginTop: 16 }}>
            <h3 style={{ color: '#fff', marginBottom: 12 }}>Data from MySQL</h3>
            {items.length === 0 ? (
              <p style={{ color: 'rgba(255,255,255,0.7)' }}>No records found.</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {items.map((item) => (
                  <li key={item.id} style={{ marginBottom: 12, padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.08)' }}>
                    <strong style={{ display: 'block', color: 'white' }}>{item.title}</strong>
                    <span style={{ color: 'rgba(255,255,255,0.75)' }}>{item.description}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    <div
      style={{
        textAlign: 'center',
        padding: '40px',
        color: 'rgba(255, 255, 255, 0.7)',
      }}
    >
      <Construction size={64} className="coming-soon-icon" />
      <h2 style={{ color: 'white', margin: 0, fontSize: '24px', fontWeight: '700' }}>
        {t('comingSoon')} / விரைவில் வரும்
      </h2>
      <p style={{ margin: 0, fontSize: '15px', maxWidth: '400px', lineHeight: '1.6' }}>
        This module is currently under active development. It will be available in the next release of the cooperative society database.
      </p>
    </div>
    </div>
    </>
  );
}
