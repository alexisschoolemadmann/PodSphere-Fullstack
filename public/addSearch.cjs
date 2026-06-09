const fs = require('fs');
let code = fs.readFileSync('src/App.vue', 'utf8');

// 1. Add Search View HTML
const searchHTML = `
      <div v-else-if="activeTab === 'Search'" class="search-view" style="padding: 0 64px 64px;">
        <header class="main-header" style="flex-direction: column; align-items: flex-start; gap: 24px;">
          <h2>Search Podcasts</h2>
          <div class="search-bar" style="width: 100%; max-width: 600px; position: relative;">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" style="position:absolute; left:16px; top:50%; transform:translateY(-50%); color:var(--text-muted);"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>
            <input type="text" v-model="searchQuery" @input="performSearch" placeholder="Podcasts, creators, or tags..." style="width: 100%; padding: 16px 16px 16px 48px; border-radius: 12px; border: 1px solid var(--border-color); background: var(--card-bg); color: var(--text-color); font-size: 16px; box-shadow: 0 8px 24px rgba(0,0,0,0.02);" />
          </div>
        </header>

        <section class="search-results">
          <div v-if="searchQuery.length === 0" style="color:var(--text-muted);">
            <p>Type to start searching...</p>
          </div>
          <div v-else-if="searchResults.length === 0" style="color:var(--text-muted);">
            <p>No results found for "{{ searchQuery }}"</p>
          </div>
          <div v-else class="featured-grid">
            <article class="podcast-card" v-for="podcast in searchResults" :key="podcast.id">
              <div class="card-image">
                <img :src="podcast.coverUrl || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200&auto=format&fit=crop'" alt="" />
                <button class="btn-circle play-overlay"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
              </div>
              <div class="card-info">
                <h4>{{ podcast.title }}</h4>
                <p>{{ podcast.author }}</p>
              </div>
            </article>
          </div>
        </section>
      </div>
`;
code = code.replace(/<div v-else-if="activeTab === 'Explore'">/, searchHTML.trim() + '\n\n      <div v-else-if="activeTab === \'Explore\'">');

// 2. Add Search Vue State & Methods
const searchLogic = `
const searchQuery = ref('');
const searchResults = ref([]);

const performSearch = async () => {
  if (searchQuery.value.length < 2) {
    searchResults.value = [];
    return;
  }
  // Mock search logic to ensure it works even if DB fails
  const mockDB = [
    { id: '1', title: 'Syntax', author: 'Wes Bos', coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200' },
    { id: '2', title: 'Planet Money', author: 'NPR', coverUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=200' },
    { id: '3', title: 'The Daily', author: 'New York Times', coverUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=200' }
  ];
  searchResults.value = mockDB.filter(p => 
    p.title.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
    p.author.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
};
`;
code = code.replace(/const showNotifications = ref\(false\);/, "const showNotifications = ref(false);\n" + searchLogic.trim());

fs.writeFileSync('src/App.vue', code);
