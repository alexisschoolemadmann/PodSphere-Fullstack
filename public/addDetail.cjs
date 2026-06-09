const fs = require('fs');
let code = fs.readFileSync('src/App.vue', 'utf8');

// Add PodcastDetail view
const detailHTML = `
      <div v-else-if="activeTab === 'PodcastDetail'" class="podcast-detail-view" style="padding: 0 64px 64px;">
        <header class="detail-header" style="display: flex; gap: 40px; margin-bottom: 40px; align-items: flex-end;">
          <img :src="selectedPodcast.coverUrl" alt="" style="width: 240px; height: 240px; border-radius: 24px; box-shadow: 0 20px 40px rgba(0,0,0,0.1);" />
          <div class="detail-info">
            <h2 style="font-size: 48px; font-weight: 800; margin: 0 0 12px 0;">{{ selectedPodcast.title }}</h2>
            <p style="font-size: 20px; color: var(--text-muted); margin: 0 0 24px 0;">{{ selectedPodcast.author }}</p>
            <div style="display: flex; gap: 16px;">
              <button class="btn-primary" @click="playEpisode(selectedPodcast.episodes[0])" style="padding: 16px 32px; font-size: 16px;">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" style="margin-right: 8px;"><path d="M8 5v14l11-7z"/></svg>
                Play Latest
              </button>
              <button class="btn-circle" aria-label="Follow" style="width: 56px; height: 56px; background: transparent; border: 2px solid var(--border-color);">
                <span style="font-size: 24px;">➕</span>
              </button>
            </div>
          </div>
        </header>

        <section class="episodes-list">
          <h3 style="font-size: 24px; margin-bottom: 24px;">Episodes</h3>
          <div class="episode-row" v-for="ep in selectedPodcast.episodes" :key="ep.originalEditorId" style="display: flex; align-items: center; padding: 16px; border-bottom: 1px solid var(--border-color); gap: 20px; transition: background 0.2s; cursor: pointer; border-radius: 12px;">
            <button class="btn-circle" style="width: 40px; height: 40px; flex-shrink: 0;" @click.stop="playEpisode(ep)">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <div style="flex-grow: 1;">
              <h4 style="margin: 0 0 4px 0; font-size: 16px;">{{ ep.title }}</h4>
              <p style="margin: 0; color: var(--text-muted); font-size: 14px;">{{ new Date(ep.publishedDate).toLocaleDateString() }} • {{ ep.duration || '45:00' }}</p>
            </div>
          </div>
        </section>
      </div>
`;
code = code.replace(/<div v-else-if="activeTab === 'Explore'">/, detailHTML.trim() + '\n\n      <div v-else-if="activeTab === \'Explore\'">');

const detailLogic = `
const selectedPodcast = ref(null);

const openPodcast = async (podcast) => {
  // If we had a real backend running reliably, we would fetch details:
  // const res = await fetch('/api/public/podcasts/' + podcast.id);
  // selectedPodcast.value = await res.json();
  
  // For now, inject dummy data structure to avoid crashes
  selectedPodcast.value = {
    ...podcast,
    episodes: [
      { originalEditorId: 'e1', title: 'Episode 1: The Beginning', duration: '45:12', publishedDate: new Date(), audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
      { originalEditorId: 'e2', title: 'Episode 2: Deep Dive', duration: '32:05', publishedDate: new Date(), audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' }
    ]
  };
  activeTab.value = 'PodcastDetail';
};

const playEpisode = (ep) => {
  // Trigger audio playback
  if (window.audioPlayer) {
    window.audioPlayer.src = ep.audioUrl;
    window.audioPlayer.play();
    isPlaying.value = true;
  }
  isMiniPlayerVisible.value = true;
};
`;
code = code.replace(/const searchResults = ref\(\[\]\);/, "const searchResults = ref([]);\n" + detailLogic.trim());

// Add <audio> element to bottom
const audioHTML = `
    <!-- Functional Audio Player -->
    <audio id="global-audio-player" style="display: none;"></audio>
  </div>
</template>
`;
code = code.replace(/<\/div>\n<\/template>/, audioHTML.trim());

fs.writeFileSync('src/App.vue', code);
