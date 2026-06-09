import { useState, useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [feeds, setFeeds] = useState([]);
  const [logs, setLogs] = useState([]);
  const [analytics, setAnalytics] = useState({ totalPlays: 0, activeUsers: 0 });
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFeedUrl, setNewFeedUrl] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  const API_BASE = "http://localhost:5001/api/admin";

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const fetchData = async () => {
    try {
      const feedsRes = await fetch(`${API_BASE}/feeds`);
      const feedsData = await feedsRes.json();
      setFeeds(feedsData);

      const logsRes = await fetch(`${API_BASE}/logs`);
      const logsData = await logsRes.json();
      setLogs(logsData);

      const analyticsRes = await fetch(`${API_BASE}/analytics`);
      const analyticsData = await analyticsRes.json();
      setAnalytics(analyticsData);
    } catch (e) {
      console.error("Failed to fetch admin data:", e);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddFeed = async (e) => {
    e.preventDefault();
    if(!newFeedUrl) return;
    try {
      await fetch(`${API_BASE}/feeds`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: newFeedUrl })
      });
      setNewFeedUrl("");
      setShowAddModal(false);
      setToastMessage("Feed parsed and sent to Editor Queue!");
      setTimeout(() => setToastMessage(""), 3000);
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleRetryJob = async (id) => {
    try {
      await fetch(`${API_BASE}/retry/${id}`, { method: 'POST' });
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const failedFeeds = feeds.filter(f => f.status === 'Failed');

  return (
    <div className="public-layout">
      {/* Sidebar */}
      <aside className="public-sidebar">
        <div className="brand" style={{ cursor: 'pointer' }}>
          <div className="logo-icon">
            <div className="logo-bar"></div>
            <div className="logo-bar"></div>
            <div className="logo-bar"></div>
            <div className="logo-bar"></div>
            <div className="logo-bar"></div>
          </div>
          <div className="brand-text">
            <h2>PodSphere</h2>
            <p>Admin System</p>
          </div>
        </div>
        
        <nav className="public-nav">
          <ul>
            <li>
              <button className={activeTab === 'Dashboard' ? 'active' : ''} onClick={() => setActiveTab('Dashboard')}>
                <svg viewBox="0 0 24 24"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
                Dashboard
              </button>
            </li>
            <li>
              <button className={activeTab === 'RSS Feeds' ? 'active' : ''} onClick={() => setActiveTab('RSS Feeds')}>
                <svg viewBox="0 0 24 24"><path d="M4 11v2h16v-2H4zm0-6v2h16V5H4zm0 12h16v-2H4v2z"/></svg>
                RSS Feeds
              </button>
            </li>
            <li>
              <button className={activeTab === 'Ingestion Logs' ? 'active' : ''} onClick={() => setActiveTab('Ingestion Logs')}>
                <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"/></svg>
                Ingestion Logs
              </button>
            </li>
            <li>
              <button className={activeTab === 'Failed Jobs' ? 'active' : ''} onClick={() => setActiveTab('Failed Jobs')}>
                <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                Failed Jobs
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="public-main" style={{ padding: "40px 64px", position: 'relative' }}>
        <header className="main-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
          <h2>System Dashboard</h2>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <button className="btn-icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle Theme">
              {theme === 'light' ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" color="#eab308"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" color="#a78bfa"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              )}
            </button>
            <div className="profile-pill">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" alt="Admin" style={{ width: 36, height: 36, borderRadius: '50%' }} />
              <span style={{ fontWeight: 600 }}>System Admin</span>
            </div>
          </div>
        </header>

        {activeTab === 'Dashboard' && (
          <section className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            <div className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: 'var(--text-muted)', margin: '0 0 8px 0', fontSize: 14, textTransform: 'uppercase' }}>Total Active Listeners</h4>
              <p style={{ fontSize: 36, fontWeight: 800, margin: 0, color: '#10b981' }}>{analytics.activeUsers}</p>
            </div>
            <div className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: 'var(--text-muted)', margin: '0 0 8px 0', fontSize: 14, textTransform: 'uppercase' }}>Global Total Plays</h4>
              <p style={{ fontSize: 36, fontWeight: 800, margin: 0, color: '#3b82f6' }}>{analytics.totalPlays}</p>
            </div>
            <div className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: 'var(--text-muted)', margin: '0 0 8px 0', fontSize: 14, textTransform: 'uppercase' }}>Failed Jobs</h4>
              <p style={{ fontSize: 36, fontWeight: 800, margin: 0, color: '#ef4444' }}>{failedFeeds.length}</p>
            </div>
            <div className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: 'var(--text-muted)', margin: '0 0 8px 0', fontSize: 14, textTransform: 'uppercase' }}>Sync Status</h4>
              <p style={{ fontSize: 24, fontWeight: 800, margin: 0, color: '#10b981', display: 'flex', alignItems: 'center', height: 43 }}>Healthy</p>
            </div>
          </section>
        )}

        {activeTab === 'RSS Feeds' && (
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ margin: 0 }}>Manage RSS Feeds</h3>
              <button className="btn-primary" onClick={() => setShowAddModal(true)} style={{ padding: '12px 24px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>+ Add Feed</button>
            </div>
            
            {showAddModal && (
              <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                <div style={{ background: 'var(--card-bg)', padding: 32, borderRadius: 24, width: 400, border: '1px solid var(--border-color)' }}>
                  <h3 style={{ marginTop: 0 }}>Add New Feed</h3>
                  <form onSubmit={handleAddFeed} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <input type="url" placeholder="RSS URL" value={newFeedUrl} onChange={e => setNewFeedUrl(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }} />
                    <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 16 }}>
                      <button type="button" onClick={() => setShowAddModal(false)} style={{ padding: '8px 16px', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-color)', borderRadius: 8, cursor: 'pointer' }}>Cancel</button>
                      <button type="submit" style={{ padding: '8px 16px', background: 'var(--primary)', border: 'none', color: 'white', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}>Save Feed</button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <div style={{ background: 'var(--card-bg)', borderRadius: 24, border: '1px solid var(--border-color)', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.02)' }}>
                    <th style={{ padding: 16, fontWeight: 600 }}>Feed Name</th>
                    <th style={{ padding: 16, fontWeight: 600 }}>URL</th>
                    <th style={{ padding: 16, fontWeight: 600 }}>Status</th>
                    <th style={{ padding: 16, fontWeight: 600 }}>Last Sync</th>
                  </tr>
                </thead>
                <tbody>
                  {feeds.map(feed => (
                    <tr key={feed.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: 16 }}>{feed.name}</td>
                      <td style={{ padding: 16, color: 'var(--text-muted)' }}>{feed.url}</td>
                      <td style={{ padding: 16 }}>
                        <span style={{ 
                          padding: '4px 8px', 
                          background: feed.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : feed.status === 'Failed' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', 
                          color: feed.status === 'Active' ? '#10b981' : feed.status === 'Failed' ? '#ef4444' : '#f59e0b', 
                          borderRadius: 12, fontSize: 12, fontWeight: 600 
                        }}>{feed.status}</span>
                      </td>
                      <td style={{ padding: 16, color: 'var(--text-muted)' }}>{feed.lastSync}</td>
                    </tr>
                  ))}
                  {feeds.length === 0 && (
                    <tr><td colSpan="4" style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>No RSS Feeds found. Add one!</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'Ingestion Logs' && (
          <section>
            <h3 style={{ margin: '0 0 24px 0' }}>System Ingestion Logs</h3>
            <div style={{ background: '#0a0a0a', color: '#00ff00', fontFamily: 'monospace', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)', height: 400, overflowY: 'auto', fontSize: 13 }}>
              {logs.map(log => (
                <p key={log.id} style={{ color: log.level === 'ERROR' ? '#ff4444' : '#00ff00' }}>
                  [{log.timestamp}] [{log.level}] {log.message}
                </p>
              ))}
              {logs.length === 0 && <p style={{ color: '#888' }}>No logs available.</p>}
            </div>
          </section>
        )}

        {activeTab === 'Failed Jobs' && (
          <section>
            <h3 style={{ margin: '0 0 24px 0' }}>Failed Ingestion Jobs</h3>
            <div className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
              {failedFeeds.map(feed => (
                <div key={feed.id} className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
                  <h4 style={{ color: '#ef4444', margin: '0 0 8px 0', fontSize: 16 }}>{feed.name}</h4>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: '0 0 16px 0' }}>Error: Could not parse {feed.url}</p>
                  <button onClick={() => handleRetryJob(feed.id)} className="btn-primary" style={{ padding: '8px 16px', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-color)', borderRadius: 8, cursor: 'pointer' }}>Retry Job</button>
                </div>
              ))}
              {failedFeeds.length === 0 && (
                <div style={{ padding: 32, background: 'var(--card-bg)', borderRadius: 24, border: '1px dashed var(--border-color)', color: 'var(--text-muted)' }}>
                  No failed jobs! All systems go.
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {toastMessage && (
        <div style={{ position: 'fixed', bottom: 32, right: 32, background: 'var(--primary)', color: 'white', padding: '12px 24px', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', fontWeight: 600, zIndex: 1000, animation: 'slideUp 0.3s ease' }}>
          {toastMessage}
        </div>
      )}
      <style>{`
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
    </div>
  )
}

export default App
