'use client';

import React, { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [feeds, setFeeds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newFeedUrl, setNewFeedUrl] = useState('');
  const [syncingUrl, setSyncingUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchFeeds();
  }, []);

  const fetchFeeds = async () => {
    try {
      const res = await fetch('/api/admin/feeds');
      const data = await res.json();
      if (data.feeds) setFeeds(data.feeds);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFeed = async () => {
    if (!newFeedUrl) return;
    setSyncingUrl(newFeedUrl);
    try {
      await fetch('/api/admin/feeds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: newFeedUrl })
      });
      setNewFeedUrl('');
      fetchFeeds();
    } catch (e) {
      console.error(e);
    } finally {
      setSyncingUrl(null);
    }
  };

  const handleSync = async (url: string) => {
    setSyncingUrl(url);
    try {
      await fetch('/api/admin/feeds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      fetchFeeds();
    } catch (e) {
      console.error(e);
    } finally {
      setSyncingUrl(null);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>PodSphere Admin Center</h1>
        <div className="stats-cards">
          <div className="card stat-card">
            <h3>Total Podcasts</h3>
            <p className="stat-number">{feeds.reduce((acc, f) => acc + (f._count?.podcasts || 0), 0)}</p>
          </div>
          <div className="card stat-card">
            <h3>Total Episodes</h3>
            <p className="stat-number">-</p>
          </div>
          <div className="card stat-card">
            <h3>Tracked Feeds</h3>
            <p className="stat-number">{feeds.length}</p>
          </div>
        </div>
      </header>
      
      <section className="dashboard-content">
        <div className="section-header" style={{ display: 'flex', gap: '10px' }}>
          <h2>RSS Feeds Manager</h2>
          <div style={{ display: 'flex', gap: '10px', marginLeft: 'auto' }}>
            <input 
              type="text" 
              placeholder="https://.../feed.xml" 
              value={newFeedUrl} 
              onChange={e => setNewFeedUrl(e.target.value)} 
              style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', minWidth: '300px' }}
            />
            <button className="btn-primary" onClick={handleAddFeed} disabled={!!syncingUrl}>
              {syncingUrl === newFeedUrl ? 'Syncing...' : '+ Add & Sync'}
            </button>
          </div>
        </div>
        <div className="card table-container">
          {loading ? (
            <p style={{ padding: '24px' }}>Loading feeds...</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Feed URL</th>
                  <th>Status</th>
                  <th>Podcasts</th>
                  <th>Last Synced</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {feeds.length === 0 ? (
                  <tr><td colSpan={5} style={{ textAlign: 'center' }}>No feeds found. Add one above.</td></tr>
                ) : feeds.map(feed => (
                  <tr key={feed.id}>
                    <td>{feed.url}</td>
                    <td>
                      <span className={`badge ${feed.status === 'active' ? 'active' : 'pending'}`}>
                        {feed.status}
                      </span>
                    </td>
                    <td>{feed._count?.podcasts || 0}</td>
                    <td>{feed.lastSynced ? new Date(feed.lastSynced).toLocaleString() : 'Never'}</td>
                    <td>
                      <button 
                        className="btn-secondary" 
                        onClick={() => handleSync(feed.url)}
                        disabled={syncingUrl === feed.url}
                      >
                        {syncingUrl === feed.url ? 'Syncing...' : 'Sync Now'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
