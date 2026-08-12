// Build:  node build.js
// Watch:  node build.js --watch  (auto-rebuilds on any change in html/, css/, js/)

const fs   = require('node:fs');
const path = require('node:path');

const partials = [
  'html/header.html',
  'html/hero.html',
  'html/trust.html',
  'html/about.html',
  'html/products.html',
  'html/process.html',
  'html/compliance.html',
  'html/gallery.html',
  'html/contact.html',
  'html/footer.html',
];

function build() {
  const body = partials
    .map(p => fs.readFileSync(path.join(__dirname, p), 'utf8').trim())
    .join('\n\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Viraj Keshav International — Moringa Powder Exporters</title>
  <meta name="description" content="Viraj Keshav International exports export-grade moringa leaf powder from India — sourced, dried, milled and packed to specification for food, nutraceutical and cosmetic buyers.">
  <link rel="icon" type="image/png" href="assets/VKLogo-Transparent.png">
  <link rel="shortcut icon" href="assets/VKLogo-Transparent.png">
  <link rel="apple-touch-icon" href="assets/VKLogo-Transparent.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

${body}

  <script src="js/nav.js"></script>
  <script src="js/reveal.js"></script>
  <script src="js/form.js"></script>
  <script src="js/main.js"></script>
</body>
</html>`;

  fs.writeFileSync(path.join(__dirname, 'index.html'), html, 'utf8');
  console.log(`[${new Date().toLocaleTimeString()}] Built index.html`);
}

build();

if (process.argv.includes('--watch')) {
  const watchDirs = ['html', 'css', 'js'];
  watchDirs.forEach(dir => {
    fs.watch(path.join(__dirname, dir), () => build());
  });
  console.log('Watching html/, css/, js/ for changes... (Ctrl+C to stop)');
}
