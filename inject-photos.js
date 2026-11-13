const fs = require('fs');

// Read the current HTML
let html = fs.readFileSync('index.html', 'utf8');

// 1. Inject new CSS rules for the images
const imgCSS = `
    /* Image Injections */
    .portrait-img {
      width: 100%;
      height: 480px;
      object-fit: cover;
      display: block;
    }
    .pillar-img {
      width: 100%;
      height: 220px;
      object-fit: cover;
      border-radius: 10px;
      margin-bottom: 24px;
      border: 1px solid var(--border);
    }
    .album-img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      border-bottom: 1px solid var(--border);
    }
`;
html = html.replace('</style>', imgCSS + '\n  </style>');

// 2. Replace Hero Portrait Placeholder
const heroPlaceholder = `<div class="portrait-placeholder">
        <div class="icon">🎷</div>
        <div style="font-family: var(--font-serif); font-size: 1.4rem;">Kevin Nortness</div>
        <div style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--brass); margin-top: 6px;">
          Tenor Saxophone • Trumpet • Bass Clarinet • Piano • Bass
        </div>
      </div>`;
html = html.replace(heroPlaceholder, `<img src="photo-assets/headshot.jpg" class="portrait-img" alt="Kevin Nortness">`);

// 3. Inject Pillar Images
html = html.replace(
  `<h3 class="pillar-heading">Stage, Studio &amp; Community</h3>`,
  `<h3 class="pillar-heading">Stage, Studio &amp; Community</h3>\n        <img src="photo-assets/Image.jpg" class="pillar-img" alt="Kevin performing on upright bass">`
);
html = html.replace(
  `<h3 class="pillar-heading">Collaborative In-Home Mentorship</h3>`,
  `<h3 class="pillar-heading">Collaborative In-Home Mentorship</h3>\n        <img src="photo-assets/IMG_4057.jpg" class="pillar-img" alt="Kevin teaching piano and saxophone">`
);

// 4. Inject Album Covers & Live Shots into Discography
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🎈</span></div>`,
  `<img src="photo-assets/bshnork.jpg" class="album-img" alt="B'shnorkestra">`
);
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🌾</span></div>`,
  `<img src="photo-assets/gg.jpg" class="album-img" alt="The Gadgie Gambit">`
);
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🚗</span></div>`,
  `<img src="photo-assets/jz.jpg" class="album-img" alt="Jamczar">`
);
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🌸</span></div>`,
  `<img src="photo-assets/71032676_10157998052927137_8132136982856859648_o.jpg" class="album-img" alt="Degenerate Art Ensemble Performance">`
);
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">〰️</span></div>`,
  `<img src="photo-assets/66583875_2293649734037267_3991470591738642432_n.jpg" class="album-img" alt="Live Horn Section">`
);
html = html.replace(
  `<div class="album-cover-placeholder"><span style="font-size:2rem">🎭</span></div>`,
  `<img src="photo-assets/71032676_10157998052927137_8132136982856859648_o 2.jpg" class="album-img" alt="Kevin playing bass clarinet">`
);

fs.writeFileSync('index.html', html);
console.log('Successfully injected photos into index.html');
