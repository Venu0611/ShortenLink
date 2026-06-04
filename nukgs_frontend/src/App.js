import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import HistoryTable from './components/History';
import {
  createShortUrl,
  fetchHistory,
  updateShortUrl,
  deleteShortUrl,
} from './components/Api';

function MainApp() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleShorten = async () => {
    if (!url.trim()) {
      setError('Please enter a valid URL before shortening.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await createShortUrl(url.trim());
      setResult(data);
      setHistory((prev) => [data, ...prev]);
      setUrl('');
    } catch (err) {
      setError(err.message || 'Failed to shorten the URL.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateLink = async (item) => {
    const newUrl = window.prompt('Enter the updated URL', item.originalUrl);
    if (!newUrl || newUrl.trim() === item.originalUrl) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const updated = await updateShortUrl(item.id, { originalUrl: newUrl.trim() });
      setHistory((prev) => prev.map((row) => (row.id === item.id ? updated : row)));
    } catch (err) {
      setError(err.message || 'Failed to update the link.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLink = async (item) => {
    if (!window.confirm('Delete this link from history?')) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await deleteShortUrl(item.id);
      setHistory((prev) => prev.filter((row) => row.id !== item.id));
    } catch (err) {
      setError(err.message || 'Failed to delete the link.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    setError('');
    fetchHistory()
      .then((data) => setHistory(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || 'Failed to load history.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Routes>
      {/* 1. MAIN DASHBOARD ROUTE (Only shows character & input form) */}
      <Route path="/" element={
        <div className="home-page">
          <div className="hero-card">
            <div className="hero-visual">
              <div className="man-wrapper">
                <div className="man">
                  <div className="head" />
                  <div className="neck" />
                  <div className="body" />
                  <div className="arm left" />
                  <div className="arm right" />
                  <div className="leg left" />
                  <div className="leg right" />
                </div>
                <div className="speech-bubble">
                  <p>How May Can I Help U?</p>
                </div>
              </div>
            </div>

            <div className="hero-copy">
              <span className="eyebrow">We Understand "Business Value"...</span>
              <h1>Welcome to NUKG Business Solutions!</h1>
              <p>Pick one of the options below to continue.</p>

              <div className="option-buttons">
                <button className="option-button active">Shorten Link</button>
                <button className="option-button" onClick={() => navigate('/history')}>
                  See History
                </button>
              </div>

              <div className="choice-result">
                <strong>Shorten Link</strong>
                <input
                  className="url-input"
                  type="text"
                  value={url}
                  placeholder="Enter your long URL here"
                  onChange={(e) => setUrl(e.target.value)}
                />
                <button className="option-button submit-button" onClick={handleShorten} disabled={loading}>
                  {loading ? 'Sending...' : 'Shorten'}
                </button>

                {error && <p className="error-text">{error}</p>}

                {result && (
                  <div className="result-card">
                    <p className="result-label">Shortened URL</p>
                    <a
                      className="result-link"
                      href={result.shortUrl || result.url || '#'}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {result.shortUrl || result.url || JSON.stringify(result)}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      } />

      {/* 2. ISOLATED HISTORY PAGE ROUTE (Completely separate styling view layout) */}
      <Route path="/history" element={
        <div className="history-page-container" style={{ padding: '40px', minHeight: '100vh', background: '#f4f6f9' }}>
          <div className="history-card-isolated" style={{ background: '#ffffff', borderRadius: '12px', padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <div className="history-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '2px solid #f0f0f0', paddingBottom: '15px' }}>
              <h1 style={{ margin: 0, color: '#333', fontSize: '28px' }}>URL History Logs</h1>
              <button 
                className="option-button back-btn" 
                onClick={() => navigate('/')} 
                style={{ padding: '10px 20px', fontSize: '14px', cursor: 'pointer' }}
              >
                ← Back to Dashboard
              </button>
            </div>
            
            <HistoryTable
              loading={loading}
              error={error}
              historyData={history}
              onUpdate={handleUpdateLink}
              onDelete={handleDeleteLink}
            />
          </div>
        </div>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <MainApp />
    </Router>
  );
}