const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const basePath = 'C:/Users/Acer/OneDrive/Desktop/FinalProject';
const destPath = path.join(basePath, 'figma_assets');

if (fs.existsSync(destPath)) {
  fs.rmSync(destPath, { recursive: true, force: true });
}
fs.mkdirSync(destPath, { recursive: true });

const systems = [
  { name: 'public', files: ['src/App.vue', 'src/style.css'] },
  { name: 'admin', files: ['src/App.jsx', 'src/index.css'] },
  { name: 'editor', files: ['src/App.svelte', 'src/App.css', 'src/index.css'] }
];

function extractSVGs(content, systemPath) {
  const svgRegex = /<svg[\s\S]*?<\/svg>/g;
  let match;
  let i = 1;
  const svgDir = path.join(systemPath, 'icons');
  if (!fs.existsSync(svgDir)) fs.mkdirSync(svgDir, { recursive: true });

  while ((match = svgRegex.exec(content)) !== null) {
    let svg = match[0];
    
    // Try to guess a name
    let name = `icon_${i}`;
    if (svg.includes('PodSphere')) name = 'logo';
    else if (svg.includes('aria-label="Play"')) name = 'play';
    else if (svg.includes('aria-label="Pause"')) name = 'pause';
    else if (svg.includes('aria-label="Search"')) name = 'search';
    else if (svg.includes('aria-label="Home"')) name = 'home';
    
    // Strip Vue/Svelte/React specific syntax to make standard SVGs
    svg = svg.replace(/:(class|fill|stroke)="(.*?)"/g, '$1="$2"');
    svg = svg.replace(/className=/g, 'class=');
    svg = svg.replace(/\{([^}]+)\}/g, '"$1"'); // simple strip of curly braces for React/Svelte
    
    // Some SVGs don't have xmlns
    if (!svg.includes('xmlns="http://www.w3.org/2000/svg"')) {
      svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }

    fs.writeFileSync(path.join(svgDir, `${name}.svg`), svg);
    i++;
  }
}

function extractColors(content, systemPath) {
  const rootRegex = /:root\s*\{([\s\S]*?)\}/g;
  let colors = '';
  let match;
  while ((match = rootRegex.exec(content)) !== null) {
    colors += `:root {\n${match[1]}\n}\n\n`;
  }
  
  if (colors.length > 0) {
    fs.appendFileSync(path.join(systemPath, 'colors.css'), colors);
  }
}

for (const sys of systems) {
  const sysDir = path.join(destPath, sys.name);
  fs.mkdirSync(sysDir, { recursive: true });
  fs.writeFileSync(path.join(sysDir, 'colors.css'), '/* Extracted Color Palette */\n');
  
  for (const file of sys.files) {
    const fullPath = path.join(basePath, sys.name, file);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      extractSVGs(content, sysDir);
      extractColors(content, sysDir);
    }
  }
}

console.log("Extraction complete. Zipping...");
try {
  // Zip the directory using powershell
  const zipPath = path.join(basePath, 'figma_assets.zip');
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  
  execSync(`powershell -Command "Compress-Archive -Path '${destPath}\\*' -DestinationPath '${zipPath}' -Force"`);
  console.log("Zip created at:", zipPath);
} catch (e) {
  console.error("Error zipping:", e.message);
}
