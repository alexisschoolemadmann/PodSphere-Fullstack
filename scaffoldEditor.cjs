const fs = require('fs');
const path = require('path');

const editorDir = path.join(__dirname, 'editor');
if (!fs.existsSync(editorDir)) fs.mkdirSync(editorDir);

const packageJson = {
  name: "editor",
  private: true,
  version: "0.0.0",
  type: "module",
  scripts: {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  dependencies: {
    "cors": "^2.8.5",
    "express": "^4.19.2"
  },
  devDependencies: {
    "@sveltejs/vite-plugin-svelte": "^3.1.0",
    "svelte": "^4.2.15",
    "vite": "^5.2.0"
  }
};

fs.writeFileSync(path.join(editorDir, 'package.json'), JSON.stringify(packageJson, null, 2));

const viteConfig = `import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()],
  server: {
    port: 5174
  }
})
`;
fs.writeFileSync(path.join(editorDir, 'vite.config.js'), viteConfig);

const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PodSphere Editor</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`;
fs.writeFileSync(path.join(editorDir, 'index.html'), indexHtml);

const srcDir = path.join(editorDir, 'src');
if (!fs.existsSync(srcDir)) fs.mkdirSync(srcDir);

const mainJs = `import './app.css'
import App from './App.svelte'

const app = new App({
  target: document.getElementById('app'),
})

export default app
`;
fs.writeFileSync(path.join(srcDir, 'main.js'), mainJs);

const appSvelte = `<script>
  let name = 'Svelte';
</script>

<main>
  <h1>Hello {name}</h1>
</main>
`;
fs.writeFileSync(path.join(srcDir, 'App.svelte'), appSvelte);

const appCss = `
`;
fs.writeFileSync(path.join(srcDir, 'app.css'), appCss);

console.log('Svelte app scaffolded successfully.');
