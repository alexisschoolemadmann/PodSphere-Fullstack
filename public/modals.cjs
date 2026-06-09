const fs = require('fs');
let code = fs.readFileSync('src/App.vue', 'utf8');

// 1. Replace Profile Pill with Icon Button
code = code.replace(
  /<button class="profile-pill" aria-label="User Profile, Alex Morgan">[\s\S]*?<\/button>/,
  `<button class="btn-icon" @click="showAuthModal = true" aria-label="Sign In / Sign Up">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="var(--text-color)"/></svg>
            </button>`
);

// 2. Wire up Notifications button
code = code.replace(
  '<button class="btn-icon" aria-label="Notifications">',
  '<button class="btn-icon" @click="showNotifications = true" aria-label="Notifications">'
);

// 3. Add modal HTML right before </template>
const modalsHTML = `
    <!-- Modals -->
    <div class="modal-overlay" v-if="showAuthModal" @click.self="showAuthModal = false">
      <div class="modal-content auth-modal">
        <h2>Welcome to PodSphere</h2>
        <p>Sign in to save favorites, create playlists, and upload your own podcasts.</p>
        <button class="btn-primary" style="width: 100%; margin-top: 24px; justify-content: center;">Continue with Google</button>
        <button class="btn-primary" style="width: 100%; margin-top: 12px; justify-content: center; background: var(--text-color); color: var(--bg-color);">Continue with Email</button>
      </div>
    </div>

    <div class="modal-overlay" v-if="showNotifications" @click.self="showNotifications = false" style="align-items: flex-start; justify-content: flex-end;">
      <div class="modal-content notif-modal">
        <div class="notif-header">
          <h3>Notifications</h3>
          <button @click="showNotifications = false" class="btn-icon" style="width:32px;height:32px;border:none;box-shadow:none;">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--text-color)" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="notif-list">
          <div class="notif-item">
            <div class="notif-icon">🔥</div>
            <div class="notif-text">
              <p><strong>New Episode</strong> from Lex Fridman</p>
              <span>2 hours ago</span>
            </div>
          </div>
          <div class="notif-item">
            <div class="notif-icon">👑</div>
            <div class="notif-text">
              <p>Your Premium trial expires in 3 days.</p>
              <span>1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`;
code = code.replace(/<\/div>\s*<\/template>/, modalsHTML + '</template>');

// 4. Add state to script setup
code = code.replace(
  /const loading = ref\(true\);/,
  "const loading = ref(true);\nconst showAuthModal = ref(false);\nconst showNotifications = ref(false);"
);

// 5. Add CSS
const modalCSS = `
/* Modals */
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex; align-items: center; justify-content: center;
}
.modal-content {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 24px;
  padding: 40px;
  width: 100%; max-width: 400px;
  box-shadow: 0 24px 48px rgba(0,0,0,0.1);
  animation: modalFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-content h2, .modal-content h3 { color: var(--text-color); margin-bottom: 12px; }
.modal-content p { color: var(--text-muted); line-height: 1.5; font-size: 15px; }
@keyframes modalFadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

.notif-modal { padding: 24px; max-width: 360px; margin-top: 80px; margin-right: 64px; }
.notif-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.notif-header h3 { margin-bottom: 0; font-size: 18px; }
.notif-item { display: flex; gap: 16px; margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid var(--border-color); }
.notif-item:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
.notif-icon { font-size: 24px; }
.notif-text p { color: var(--text-color); margin-bottom: 4px; font-size: 14px; }
.notif-text span { color: var(--text-muted); font-size: 12px; }

</style>
`;
code = code.replace(/<\/style>/, modalCSS);

fs.writeFileSync('src/App.vue', code);
