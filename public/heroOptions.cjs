const fs = require('fs');
let code = fs.readFileSync('src/App.vue', 'utf8');

// 1. Add states
code = code.replace(
  /const showNotifications = ref\(false\);/,
  "const showNotifications = ref(false);\nconst showHeroOptions = ref(false);\nconst isMiniPlayerVisible = ref(false);"
);

// 2. Replace Hero Actions with wrapper and dropdown
const heroActionsReplacement = `
            <div class="hero-actions" style="position: relative;">
              <button class="btn-primary" @click="startListening" aria-label="Start Listening to Trending Podcasts">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Start Listening
              </button>
              
              <div style="position: relative;">
                <button class="btn-circle wave-btn" aria-label="More Options" @click="showHeroOptions = !showHeroOptions">
                  <div class="hero-wave">
                    <div class="hero-wave-bar"></div>
                    <div class="hero-wave-bar"></div>
                    <div class="hero-wave-bar"></div>
                    <div class="hero-wave-bar"></div>
                  </div>
                </button>
                
                <div v-if="showHeroOptions" class="hero-dropdown">
                  <div class="hero-dropdown-overlay" @click="showHeroOptions = false"></div>
                  <div class="hero-dropdown-menu">
                    <button @click="isMiniPlayerVisible = true; showHeroOptions = false">
                      <span style="font-size:16px;">🔊</span> Quick Preview
                    </button>
                    <button @click="activeTab = 'Player'; showHeroOptions = false">
                      <span style="font-size:16px;">🎧</span> Go to Now Playing
                    </button>
                    <button @click="showHeroOptions = false">
                      <span style="font-size:16px;">➕</span> Add to Queue
                    </button>
                    <button @click="showHeroOptions = false">
                      <span style="font-size:16px;">↗️</span> Share Episode
                    </button>
                  </div>
                </div>
              </div>
            </div>
`;
code = code.replace(/<div class="hero-actions">[\s\S]*?<\/div>\s*<\/div>\s*<div class="hero-image"/, heroActionsReplacement.trim() + '\n          </div>\n          <div class="hero-image"');

// 3. Add Player View Tab inside main
const playerViewHTML = `
      <div v-else-if="activeTab === 'Player'" class="player-view">
        <header class="main-header" style="justify-content: flex-start; gap: 24px;">
          <button class="btn-icon" @click="activeTab = 'Home'" aria-label="Go Back">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <h2>Now Playing</h2>
        </header>
        <div class="now-playing-container">
          <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop" class="np-art" alt="" />
          <div class="np-info">
            <div class="tag-new" style="margin-bottom: 16px;">Episode 42</div>
            <h1>The Future of Artificial Intelligence</h1>
            <p>Trending Tech Podcast</p>
          </div>
          <div class="np-controls">
            <div class="np-progress">
              <span>12:34</span>
              <div class="np-bar"><div class="np-fill"></div></div>
              <span>45:00</span>
            </div>
            <div class="np-buttons">
              <button class="btn-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"/></svg></button>
              <button class="btn-primary" style="width:64px;height:64px;border-radius:50%;justify-content:center;padding:0;">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              </button>
              <button class="btn-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z"/></svg></button>
            </div>
          </div>
        </div>
      </div>
`;
code = code.replace(/<div v-else-if="activeTab === 'Explore'">/, playerViewHTML.trim() + '\n      <div v-else-if="activeTab === \'Explore\'">');

// 4. Add Mini Player and CSS
const miniPlayerHTML = `
    <!-- Mini Player -->
    <div class="mini-player-overlay" v-if="isMiniPlayerVisible">
      <div class="mini-player-card">
        <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=100&auto=format&fit=crop" alt="" />
        <div class="mp-info">
          <h4>The Future of Artificial Intelligence</h4>
          <p>Trending Tech Podcast</p>
        </div>
        <div class="hero-wave" style="margin-right: 16px;">
          <div class="hero-wave-bar"></div>
          <div class="hero-wave-bar"></div>
          <div class="hero-wave-bar"></div>
          <div class="hero-wave-bar"></div>
        </div>
        <button class="btn-icon" @click="isMiniPlayerVisible = false" style="background:var(--border-color);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
    
    <!-- Modals -->
`;
code = code.replace(/<!-- Modals -->/, miniPlayerHTML);

const miniPlayerCSS = `
/* Dropdown */
.hero-dropdown { position: absolute; top: 60px; left: 0; z-index: 100; }
.hero-dropdown-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 99; }
.hero-dropdown-menu {
  position: relative; z-index: 100;
  background: var(--card-bg); border: 1px solid var(--border-color);
  border-radius: 16px; padding: 8px; width: 220px;
  box-shadow: 0 12px 32px rgba(0,0,0,0.1);
  animation: dropdownAnim 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes dropdownAnim { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
.hero-dropdown-menu button {
  width: 100%; text-align: left; background: none; border: none;
  padding: 12px 16px; color: var(--text-color); font-size: 14px; font-weight: 500;
  border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 12px;
  transition: background 0.2s;
}
.hero-dropdown-menu button:hover { background: var(--border-color); }

/* Mini Player */
.mini-player-overlay {
  position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%); z-index: 900;
  animation: slideUpPlayer 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes slideUpPlayer { from { opacity: 0; transform: translate(-50%, 40px); } to { opacity: 1; transform: translate(-50%, 0); } }
.mini-player-card {
  background: var(--card-bg); border: 1px solid var(--border-color);
  border-radius: 100px; padding: 8px 16px 8px 8px;
  display: flex; align-items: center; gap: 16px;
  box-shadow: 0 24px 48px rgba(0,0,0,0.15); width: 480px;
}
.mini-player-card img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; animation: spinAnim 10s linear infinite; }
.mp-info { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mp-info h4 { font-size: 14px; margin-bottom: 2px; color: var(--text-color); text-overflow: ellipsis; overflow: hidden; }
.mp-info p { font-size: 12px; color: var(--primary); font-weight: 600; }

/* Now Playing */
.player-view { padding: 0 64px 64px; }
.now-playing-container { max-width: 600px; margin: 40px auto; text-align: center; }
.np-art { width: 400px; height: 400px; border-radius: 32px; object-fit: cover; margin-bottom: 40px; box-shadow: 0 32px 64px rgba(139,92,246,0.15); }
.np-info h1 { font-size: 32px; margin-bottom: 12px; color: var(--text-color); }
.np-info p { font-size: 18px; color: var(--primary); font-weight: 600; margin-bottom: 40px; }
.np-progress { display: flex; align-items: center; gap: 16px; margin-bottom: 32px; }
.np-progress span { font-size: 12px; color: var(--text-muted); font-weight: 600; font-variant-numeric: tabular-nums; }
.np-bar { flex: 1; height: 6px; background: var(--border-color); border-radius: 3px; overflow: hidden; }
.np-fill { width: 30%; height: 100%; background: var(--primary); border-radius: 3px; }
.np-buttons { display: flex; align-items: center; justify-content: center; gap: 32px; }
.np-buttons .btn-icon { width: 48px; height: 48px; }
.np-buttons .btn-icon svg { width: 24px; height: 24px; }
</style>
`;
code = code.replace(/<\/style>/, miniPlayerCSS);

fs.writeFileSync('src/App.vue', code);
