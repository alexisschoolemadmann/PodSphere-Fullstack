const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'admin/src');
let code = fs.readFileSync(path.join(srcDir, 'App.jsx'), 'utf8');

code = code.replace(/const \[theme, setTheme\] = useState\('dark'\)/, "const [theme, setTheme] = useState('dark');\n  const [activeTab, setActiveTab] = useState('Dashboard');");

code = code.replace(
  /<button className="nav-item active">Dashboard<\/button>/,
  `<button className={\`nav-item \${activeTab === 'Dashboard' ? 'active' : ''}\`} onClick={() => setActiveTab('Dashboard')}>Dashboard</button>`
);
code = code.replace(
  /<button className="nav-item">RSS Feeds<\/button>/,
  `<button className={\`nav-item \${activeTab === 'RSS Feeds' ? 'active' : ''}\`} onClick={() => setActiveTab('RSS Feeds')}>RSS Feeds</button>`
);
code = code.replace(
  /<button className="nav-item">Ingestion Logs<\/button>/,
  `<button className={\`nav-item \${activeTab === 'Ingestion Logs' ? 'active' : ''}\`} onClick={() => setActiveTab('Ingestion Logs')}>Ingestion Logs</button>`
);
code = code.replace(
  /<button className="nav-item">Failed Jobs<\/button>/,
  `<button className={\`nav-item \${activeTab === 'Failed Jobs' ? 'active' : ''}\`} onClick={() => setActiveTab('Failed Jobs')}>Failed Jobs</button>`
);

// Conditionally render main content
const dashboardJSX = `
        {activeTab === 'Dashboard' && (
          <section className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            <div className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: 'var(--text-muted)', margin: '0 0 8px 0', fontSize: 14, textTransform: 'uppercase' }}>Total Podcasts</h4>
              <p style={{ fontSize: 36, fontWeight: 800, margin: 0 }}>2,405</p>
            </div>
            <div className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: 'var(--text-muted)', margin: '0 0 8px 0', fontSize: 14, textTransform: 'uppercase' }}>Total Episodes</h4>
              <p style={{ fontSize: 36, fontWeight: 800, margin: 0 }}>142,890</p>
            </div>
            <div className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: 'var(--text-muted)', margin: '0 0 8px 0', fontSize: 14, textTransform: 'uppercase' }}>Failed Jobs</h4>
              <p style={{ fontSize: 36, fontWeight: 800, margin: 0, color: '#ef4444' }}>12</p>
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
              <button className="btn-primary" style={{ padding: '12px 24px' }}>+ Add Feed</button>
            </div>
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
                  <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: 16 }}>Syntax</td>
                    <td style={{ padding: 16, color: 'var(--text-muted)' }}>https://feed.syntax.fm/rss</td>
                    <td style={{ padding: 16 }}><span style={{ padding: '4px 8px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>Active</span></td>
                    <td style={{ padding: 16, color: 'var(--text-muted)' }}>10 mins ago</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: 16 }}>Planet Money</td>
                    <td style={{ padding: 16, color: 'var(--text-muted)' }}>https://feeds.npr.org/510289/podcast.xml</td>
                    <td style={{ padding: 16 }}><span style={{ padding: '4px 8px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>Active</span></td>
                    <td style={{ padding: 16, color: 'var(--text-muted)' }}>1 hour ago</td>
                  </tr>
                  <tr>
                    <td style={{ padding: 16 }}>Broken Feed Example</td>
                    <td style={{ padding: 16, color: 'var(--text-muted)' }}>https://example.com/dead-feed.xml</td>
                    <td style={{ padding: 16 }}><span style={{ padding: '4px 8px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>Failed</span></td>
                    <td style={{ padding: 16, color: 'var(--text-muted)' }}>2 days ago</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'Ingestion Logs' && (
          <section>
            <h3 style={{ margin: '0 0 24px 0' }}>System Ingestion Logs</h3>
            <div style={{ background: '#0a0a0a', color: '#00ff00', fontFamily: 'monospace', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)', height: 400, overflowY: 'auto', fontSize: 13 }}>
              <p>[2026-06-08 10:15:22] [INFO] Starting scheduled feed sync...</p>
              <p>[2026-06-08 10:15:23] [INFO] Successfully parsed Syntax (feed.syntax.fm/rss) - 1 new episode found.</p>
              <p>[2026-06-08 10:15:24] [INFO] Inserted 'React Server Components' into Editor Database.</p>
              <p>[2026-06-08 10:15:25] [INFO] Successfully parsed Planet Money.</p>
              <p style={{ color: '#ff4444' }}>[2026-06-08 10:15:26] [ERROR] Failed to fetch Broken Feed Example (ETIMEDOUT).</p>
              <p>[2026-06-08 10:15:27] [INFO] Sync cycle complete. 2/3 successful.</p>
            </div>
          </section>
        )}

        {activeTab === 'Failed Jobs' && (
          <section>
            <h3 style={{ margin: '0 0 24px 0' }}>Failed Ingestion Jobs</h3>
            <div className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
              <div className="metric-card" style={{ background: 'var(--card-bg)', padding: 24, borderRadius: 24, border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: '#ef4444', margin: '0 0 8px 0', fontSize: 16 }}>Broken Feed Example</h4>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: '0 0 16px 0' }}>Error: ETIMEDOUT</p>
                <button className="btn-primary" style={{ padding: '8px 16px', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-color)' }}>Retry Job</button>
              </div>
            </div>
          </section>
        )}
`;

code = code.replace(/<section className="metrics-grid"[\s\S]*<\/section>/, dashboardJSX.trim());

fs.writeFileSync(path.join(srcDir, 'App.jsx'), code);
console.log('App.jsx updated with all Admin views!');
