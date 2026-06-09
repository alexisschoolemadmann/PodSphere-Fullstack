const fs = require('fs');
let code = fs.readFileSync('src/App.vue', 'utf8');

// 1. Fix HTML: wrapper for hero image
code = code.replace(
  /<div class="hero-image" aria-hidden="true">/,
  '<div class="hero-image-clipper">\n            <div class="hero-image" aria-hidden="true">'
);
code = code.replace(
  /<\/div>\s*<\/section>\s*<section class="categories-section">/,
  '  </div>\n          </div>\n        </section>\n\n        <section class="categories-section">'
);

// 2. Fix CSS: hero banner overflow, dark mode opacity for waves, and white glow for image
const cssPatches = `
.hero-banner {
  background: var(--hero-gradient);
  border-radius: 32px;
  padding: 56px 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 56px;
  position: relative;
  overflow: visible; /* FIXED overflow to allow dropdown */
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
  border: 1px solid rgba(255,255,255,0.6);
  box-shadow: 0 20px 40px rgba(139,92,246,0.05);
}

.hero-image-clipper {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  border-radius: 32px;
  overflow: hidden;
  z-index: 1;
  pointer-events: none;
}

[data-theme='dark'] .hero-bg-waves {
  opacity: 0.1 !important;
}

[data-theme='dark'] .hero-image::before {
  content: '';
  position: absolute;
  top: -10%; left: -10%; right: -10%; bottom: -10%;
  background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 60%);
  z-index: -1;
  pointer-events: none;
}
`;

code = code.replace(/\.hero-banner\s*{[^}]*}/, cssPatches.trim());
code = code.replace(/z-index: 1;\s*border-radius: 32px;\s*}/, "z-index: 1;\n  border-radius: 32px;\n  transition: opacity 0.3s;\n}");

fs.writeFileSync('src/App.vue', code);
