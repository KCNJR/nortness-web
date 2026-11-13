const fs = require('fs');

// Read the current HTML
let html = fs.readFileSync('index.html', 'utf8');

// 1. Fix the West Seattle Soul cover (replaces both the placeholder and the 'plus.jpg' typo from the last script)
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🎷</span></div>`,
  `<img src="photo-assets/puls.jpg" class="album-img" alt="West Seattle Soul / Soul Makossa">`
);
html = html.replace(`photo-assets/plus.jpg`, `photo-assets/puls.jpg`);

// 2. Inject the 'Live at the Skylark' cover
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🐙</span></div>`,
  `<img src="photo-assets/bk.jpg" class="album-img" alt="Live at the Skylark">`
);

// Write changes back
fs.writeFileSync('index.html', html);
console.log('Successfully added missing album covers!');
