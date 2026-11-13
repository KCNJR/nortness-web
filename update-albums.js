const fs = require('fs');

// Read the current HTML
let html = fs.readFileSync('index.html', 'utf8');

// Inject the remaining specific album covers
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🎨</span></div>`,
  `<img src="photo-assets/rs.jpg" class="album-img" alt="Razor Stitch">`
);

html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🦅</span></div>`,
  `<img src="photo-assets/cuckoo.jpg" class="album-img" alt="Cuckoo Crow">`
);

html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🦁</span></div>`,
  `<img src="photo-assets/sld.jpg" class="album-img" alt="SCREAM! LionDogs">`
);

html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🏙️</span></div>`,
  `<img src="photo-assets/metro.jpg" class="album-img" alt="Metropolis">`
);

html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">⚡</span></div>`,
  `<img src="photo-assets/ks.jpg" class="album-img" alt="Fucc the I.N.S.">`
);

html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🎷</span></div>`,
  `<img src="photo-assets/plus.jpg" class="album-img" alt="West Seattle Soul / Soul Makossa">`
);

html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">📻</span></div>`,
  `<img src="photo-assets/kissy.jpg" class="album-img" alt="Live on Sonarchy Radio">`
);

html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🎺</span></div>`,
  `<img src="photo-assets/ota.jpg" class="album-img" alt="Ōta-prōta Vol. 2">`
);

// Write changes back to the file
fs.writeFileSync('index.html', html);
console.log('Successfully updated remaining album covers in index.html');
