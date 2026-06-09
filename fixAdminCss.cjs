const fs = require('fs');
const path = require('path');

let appJsx = fs.readFileSync(path.join(__dirname, 'admin/src/App.jsx'), 'utf8');

// Fix Layout classes
appJsx = appJsx.replace(/className="admin-layout"/, 'className="public-layout"');
appJsx = appJsx.replace(/className="sidebar"/, 'className="public-sidebar"');
appJsx = appJsx.replace(/className="nav-menu"/, 'className="public-nav"');
appJsx = appJsx.replace(/className="main-content"/, 'className="public-main" style={{ padding: "40px 64px" }}"');

// Fix nav items to match public structure
const navReplacement = `<nav className="public-nav">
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
        </nav>`;

appJsx = appJsx.replace(/<nav className="public-nav">[\s\S]*?<\/nav>/, navReplacement);

fs.writeFileSync(path.join(__dirname, 'admin/src/App.jsx'), appJsx);
console.log('App.jsx layout classes updated.');
