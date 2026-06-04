import React from 'react';

const HistoryTable = ({ loading, error, historyData, onUpdate, onDelete }) => {
  if (loading) return <p style={{ textAlign: 'center', padding: '20px', color: '#666' }}>Loading history...</p>;
  if (error) return <p className="error-text" style={{ color: '#e74c3c', textAlign: 'center', fontWeight: 'bold' }}>{error}</p>;
  if (!historyData || historyData.length === 0) {
    return <p style={{ textAlign: 'center', padding: '40px', color: '#888', fontSize: '16px' }}>No history items found yet.</p>;
  }

  return (
    <div className="history-table-wrapper" style={{ overflowX: 'auto', marginTop: '10px' }}>
      <table className="history-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '3px solid #2ecc71' }}>
            <th style={{ padding: '12px 15px', color: '#27ae60', fontWeight: '700' }}>SI.No</th>
            <th style={{ padding: '12px 15px', color: '#27ae60', fontWeight: '700', width: '50%' }}>Links (Short & Original)</th>
            <th style={{ padding: '12px 15px', color: '#27ae60', fontWeight: '700', textAlign: 'center' }}>Clicks</th>
            <th style={{ padding: '12px 15px', color: '#27ae60', fontWeight: '700', textAlign: 'center' }}>Modify</th>
            <th style={{ padding: '12px 15px', color: '#27ae60', fontWeight: '700', textAlign: 'center' }}>Remove</th>
          </tr>
        </thead>
        <tbody>
          {historyData.map((item, index) => (
            <tr key={item.id || item.shortUrl || item.originalUrl} style={{ borderBottom: '1px solid #eef2f5', transition: 'background 0.2s' }}>
              <td style={{ padding: '15px', fontWeight: 'bold', color: '#555' }}>{index + 1}</td>
              <td style={{ padding: '15px' }}>
                <div style={{ marginBottom: '4px' }}>
                  <a
                    className="history-short"
                    href={item.shortUrl || item.url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#2ecc71', fontWeight: '600', textDecoration: 'none', fontSize: '15px' }}
                  >
                    {item.shortUrl || item.url || '—'}
                  </a>
                </div>
                <div style={{ color: '#7f8c8d', fontSize: '12px', wordBreak: 'break-all', maxWidth: '500px' }}>
                  {item.originalUrl}
                </div>
              </td>
              <td style={{ padding: '15px', textAlign: 'center', fontWeight: 'bold', color: '#2c3e50' }}>
                <span style={{ background: '#e8f8f0', color: '#27ae60', padding: '4px 10px', borderRadius: '12px', fontSize: '13px' }}>
                  {item.clickCount ?? item.clicks ?? item.hits ?? 0}
                </span>
              </td>
              <td style={{ padding: '15px', textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => onUpdate(item)}
                  style={{ background: '#3498db', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}
                >
                  Update
                </button>
              </td>
              <td style={{ padding: '15px', textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => onDelete(item)}
                  style={{ background: '#e74c3c', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HistoryTable;