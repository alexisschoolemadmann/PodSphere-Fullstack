const fs = require('fs');
let code = fs.readFileSync('src/App.vue', 'utf8');

// Replace category HTML
const newCategories = `
          <div class="category-row">
            <button class="category-pill" :class="{ active: selectedCategory === 'All' }" @click="selectedCategory = 'All'">
              <div class="cat-icon all"></div>
              <span>All</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Business' }" @click="selectedCategory = 'Business'">
              <div class="cat-icon business"></div>
              <span>Business</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Health' }" @click="selectedCategory = 'Health'">
              <div class="cat-icon health"></div>
              <span>Health</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Technology' }" @click="selectedCategory = 'Technology'">
              <div class="cat-icon tech"></div>
              <span>Technology</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'True Crime' }" @click="selectedCategory = 'True Crime'">
              <div class="cat-icon crime"></div>
              <span>True Crime</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Comedy' }" @click="selectedCategory = 'Comedy'">
              <div class="cat-icon comedy"></div>
              <span>Comedy</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'News' }" @click="selectedCategory = 'News'">
              <div class="cat-icon news"></div>
              <span>News</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Lifestyle' }" @click="selectedCategory = 'Lifestyle'">
              <div class="cat-icon lifestyle"></div>
              <span>Lifestyle</span>
            </button>
          </div>
`;

code = code.replace(/<div class="category-row">[\s\S]*?<\/div>\s*<\/section>/, newCategories.trim() + '\n        </section>');

const newCSS = `
.cat-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}
.cat-icon::before { transition: all 0.2s; display: inline-block; }

.cat-icon.all { background: var(--primary-light); color: var(--primary); }
.cat-icon.all::before { content: '⌘'; }
.category-pill:hover .cat-icon.all::before { content: '✨'; animation: spinAnim 2s linear infinite; }

.cat-icon.business { background: #e0f0e8; }
.cat-icon.business::before { content: '💼'; }
.category-pill:hover .cat-icon.business::before { content: '💸'; animation: bounceAnim 1s infinite alternate; }

.cat-icon.health { background: #ffe0e8; }
.cat-icon.health::before { content: '❤️'; }
.category-pill:hover .cat-icon.health::before { content: '💓'; animation: heartbeatAnim 1s infinite; }

.cat-icon.tech { background: #e0e8ff; }
.cat-icon.tech::before { content: '💻'; }
.category-pill:hover .cat-icon.tech::before { content: '⚙️'; animation: spinAnim 3s linear infinite; }

.cat-icon.crime { background: #f0e0f0; }
.cat-icon.crime::before { content: '🔍'; }
.category-pill:hover .cat-icon.crime::before { content: '🕵️'; animation: pulseAnim 1.5s infinite; }

.cat-icon.comedy { background: #fff0e0; }
.cat-icon.comedy::before { content: '😄'; }
.category-pill:hover .cat-icon.comedy::before { content: '😂'; animation: shakeAnim 0.5s infinite; }

.cat-icon.news { background: #e0f0ff; }
.cat-icon.news::before { content: '📰'; }
.category-pill:hover .cat-icon.news::before { content: '📡'; animation: pulseAnim 1s infinite; }

.cat-icon.lifestyle { background: #f0f0e0; }
.cat-icon.lifestyle::before { content: '☕'; }
.category-pill:hover .cat-icon.lifestyle::before { content: '🥂'; animation: shakeAnim 1.5s infinite; }

@keyframes spinAnim { 100% { transform: rotate(360deg); } }
@keyframes bounceAnim { 0% { transform: translateY(0); } 100% { transform: translateY(-4px); } }
@keyframes heartbeatAnim { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }
@keyframes shakeAnim { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-10deg); } 75% { transform: rotate(10deg); } }
@keyframes pulseAnim { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(0.9); } }
`;

code = code.replace(/\.cat-icon {[\s\S]*?\.cat-icon\.tech { background: #e0e8ff; }/, newCSS.trim());

fs.writeFileSync('src/App.vue', code);
