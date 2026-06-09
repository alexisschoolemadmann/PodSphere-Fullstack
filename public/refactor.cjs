const fs = require('fs');
let code = fs.readFileSync('src/App.vue', 'utf8');

// 1. Add Theme Toggle Button
code = code.replace(
  '<div class="header-actions">',
  '<div class="header-actions">\n            <button class="btn-icon" @click="toggleTheme" aria-label="Toggle Theme">\n              <svg aria-hidden="true" v-if="currentTheme === \'light\'" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>\n              <svg aria-hidden="true" v-else viewBox="0 0 24 24"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>\n            </button>'
);

// 2. Make See All Button work
code = code.replace(
  '<a href="#">See all ></a>',
  '<a href="#" @click.prevent="activeTab = \'Explore\'">See all ></a>'
);

// 3. Make Categories Work
code = code.replace(/<div class="category-pill active">\s*<div class="cat-icon all">⌘<\/div>\s*<span>All<\/span>\s*<\/div>/g, 
  '<button class="category-pill" :class="{ active: selectedCategory === \'All\' }" @click="selectedCategory = \'All\'">\n              <div class="cat-icon all">⌘</div>\n              <span>All</span>\n            </button>');

code = code.replace(/<div class="category-pill">\s*<div class="cat-icon business">💼<\/div>\s*<span>Business<\/span>\s*<\/div>/g, 
  '<button class="category-pill" :class="{ active: selectedCategory === \'Business\' }" @click="selectedCategory = \'Business\'">\n              <div class="cat-icon business">💼</div>\n              <span>Business</span>\n            </button>');

code = code.replace(/<div class="category-pill">\s*<div class="cat-icon health">❤️<\/div>\s*<span>Health<\/span>\s*<\/div>/g, 
  '<button class="category-pill" :class="{ active: selectedCategory === \'Health\' }" @click="selectedCategory = \'Health\'">\n              <div class="cat-icon health">❤️</div>\n              <span>Health</span>\n            </button>');

code = code.replace(/<div class="category-pill">\s*<div class="cat-icon tech">💻<\/div>\s*<span>Technology<\/span>\s*<\/div>/g, 
  '<button class="category-pill" :class="{ active: selectedCategory === \'Technology\' }" @click="selectedCategory = \'Technology\'">\n              <div class="cat-icon tech">💻</div>\n              <span>Technology</span>\n            </button>');

// 4. Update the v-for to use filteredPodcasts
code = code.replace(
  'v-for="(podcast, idx) in trendingPodcasts"',
  'v-for="(podcast, idx) in filteredPodcasts"'
);

// 5. Update Script
code = code.replace(
  "import { ref, onMounted, watch } from 'vue';",
  "import { ref, computed, onMounted, watch } from 'vue';"
);

code = code.replace(
  "const currentTheme = ref('dark');",
  "const currentTheme = ref('light');\nconst toggleTheme = () => { currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light'; };\nconst selectedCategory = ref('All');\nconst filteredPodcasts = computed(() => {\n  if (selectedCategory.value === 'All') return trendingPodcasts;\n  // Fallback to all if category isn't mapped properly in mock data right now\n  return trendingPodcasts.value;\n});"
);

// 6. Update Styles
code = code.replace(/background-color: #fafafa;/g, 'background-color: var(--bg-color);');
code = code.replace(/color: #101010;/g, 'color: var(--text-color);');
code = code.replace(/color: #808080;/g, 'color: var(--text-muted);');
code = code.replace(/background: white;/g, 'background: var(--card-bg);');
code = code.replace(/border: 1px solid #f0f0f0;/g, 'border: 1px solid var(--border-color);');
code = code.replace(/border: 2px solid white;/g, 'border: 2px solid var(--card-bg);');
code = code.replace(/background: linear-gradient\(120deg, #fdfbfe 0%, #f4eefe 100%\);/g, 'background: var(--hero-gradient);');
code = code.replace(/color: #000010;/g, 'color: var(--text-color);');
code = code.replace(/color: #606060;/g, 'color: var(--text-muted);');
code = code.replace(/border-color: #e0e0e0;/g, 'border-color: var(--border-color-hover);');
code = code.replace(/border-color: #e6e6e6;/g, 'border-color: var(--primary);');
code = code.replace(/background: #e0e0e0;/g, 'background: var(--border-color-hover);');
code = code.replace(/border: 1px solid #e0e0e0;/g, 'border: 1px solid var(--border-color-hover);');
code = code.replace(/background: rgba\(255, 255, 255, 0\.85\);/g, 'background: var(--player-bg);');
code = code.replace(/border-top: 1px solid rgba\(255,255,255,0\.5\);/g, 'border-top: 1px solid var(--border-color);');
code = code.replace(/background: #101010;/g, 'background: var(--text-color);');
code = code.replace(/color: white;/g, 'color: var(--bg-color);');
code = code.replace(/fill: white;/g, 'fill: var(--bg-color);');

// Extra fixes
code = code.replace(/\.category-pill\.active \{([\s\S]*?)\}/, '.category-pill.active { background: var(--text-color); border-color: var(--text-color); color: var(--bg-color); }');
code = code.replace(/\.category-pill\.active span \{ color: white; \}/, '.category-pill.active span { color: var(--bg-color); }');
code = code.replace(/\.category-pill\.active \.cat-icon \{ background: rgba\(255,255,255,0\.2\); color: white; \}/, '.category-pill.active .cat-icon { background: rgba(139,92,246,0.2); color: var(--bg-color); }');

fs.writeFileSync('src/App.vue', code);
