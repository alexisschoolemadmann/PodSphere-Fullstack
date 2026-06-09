const fs = require('fs');
let code = fs.readFileSync('src/App.vue', 'utf8');

// Fix audio player logic
code = code.replace(/if \(window\.audioPlayer\)/g, "const player = document.getElementById('global-audio-player');\n  if (player)");
code = code.replace(/window\.audioPlayer/g, "player");

// Add Library View
const libraryHTML = `
      <div v-else-if="activeTab === 'Library'" class="library-view" style="padding: 0 64px 64px;">
        <header class="main-header" style="flex-direction: column; align-items: flex-start; gap: 24px;">
          <div style="display: flex; align-items: center; gap: 24px;">
            <div style="width: 80px; height: 80px; border-radius: 50%; background: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 32px; color: white;">👤</div>
            <div>
              <h2 style="margin: 0 0 8px 0;">My Library</h2>
              <p style="margin: 0; color: var(--text-muted);">test@example.com</p>
            </div>
          </div>
        </header>

        <section style="margin-top: 48px;">
          <h3 style="margin-bottom: 24px; font-size: 24px;">Saved Podcasts</h3>
          <div class="featured-grid">
            <article class="podcast-card">
              <div class="card-image">
                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200&auto=format&fit=crop" alt="" />
                <button class="btn-circle play-overlay"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
              </div>
              <div class="card-info">
                <h4>Syntax</h4>
                <p>Wes Bos & Scott Tolinski</p>
              </div>
            </article>
          </div>
        </section>

        <section style="margin-top: 48px;">
          <h3 style="margin-bottom: 24px; font-size: 24px;">Listening History</h3>
          <div style="background: var(--card-bg); border-radius: 16px; padding: 24px; border: 1px solid var(--border-color);">
             <p style="color: var(--text-muted); margin: 0;">You haven't listened to any episodes recently.</p>
          </div>
        </section>
      </div>
`;
code = code.replace(/<div v-else-if="activeTab === 'Explore'">/, libraryHTML.trim() + '\n\n      <div v-else-if="activeTab === \'Explore\'">');

fs.writeFileSync('src/App.vue', code);
