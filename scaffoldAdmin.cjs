const fs = require('fs');
const path = require('path');

const adminDir = path.join(__dirname, 'admin');
if (!fs.existsSync(adminDir)) fs.mkdirSync(adminDir);

const packageJson = {
  name: "admin",
  private: true,
  version: "0.0.0",
  type: "module",
  scripts: {
    "dev": "vite --port 5173",
    "build": "vite build",
    "preview": "vite preview"
  },
  dependencies: {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  devDependencies: {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "vite": "^5.4.1"
  }
};

fs.writeFileSync(path.join(adminDir, 'package.json'), JSON.stringify(packageJson, null, 2));

const viteConfig = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})
`;
fs.writeFileSync(path.join(adminDir, 'vite.config.js'), viteConfig);

const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PodSphere Admin</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`;
fs.writeFileSync(path.join(adminDir, 'index.html'), indexHtml);

const srcDir = path.join(adminDir, 'src');
if (!fs.existsSync(srcDir)) fs.mkdirSync(srcDir);

const mainJsx = `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`;
fs.writeFileSync(path.join(srcDir, 'main.jsx'), mainJsx);

const appJsx = `import { useState, useEffect } from 'react'

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="logo-icon" style={{ background: 'var(--primary)', width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justify-content: 'center' }}>
             <svg viewBox="0 0 24 24" width="16" height="16" fill="white"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
          </div>
          <h1 style={{ fontSize: 24, margin: 0 }}>PodSphere<span style={{ color: 'var(--primary)' }}>Admin</span></h1>
        </div>
        
        <nav className="nav-menu">
          <button className="nav-item active">Dashboard</button>
          <button className="nav-item">RSS Feeds</button>
          <button className="nav-item">Ingestion Logs</button>
          <button className="nav-item">Failed Jobs</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="main-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
          <h2>System Dashboard</h2>
          <div style={{ display: 'flex', gap: 16 }}>
            <button className="btn-icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <div className="profile-pill">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" alt="Admin" style={{ width: 36, height: 36, borderRadius: '50%' }} />
              <span style={{ fontWeight: 600 }}>System Admin</span>
            </div>
          </div>
        </header>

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
      </main>
    </div>
  )
}

export default App
`;
fs.writeFileSync(path.join(srcDir, 'App.jsx'), appJsx);

// Read public index.css and write to admin index.css
const publicCss = fs.readFileSync(path.join(__dirname, 'public/src/style.css'), 'utf8');
fs.writeFileSync(path.join(srcDir, 'index.css'), publicCss);

console.log('React App Scaffolded Successfully.');
