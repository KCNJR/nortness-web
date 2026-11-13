const fs = require('fs');

// Read the current HTML
let html = fs.readFileSync('index.html', 'utf8');

// The CSS to inject
const newCSS = `
    /* Testimonials */
    .testimonials-wrap {
      overflow-x: auto;
      display: flex;
      gap: 24px;
      padding-bottom: 24px;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
    }
    
    .testimonials-wrap::-webkit-scrollbar {
      display: none;
    }
    
    .review-card {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px;
      min-width: 380px;
      max-width: 380px;
      scroll-snap-align: start;
      display: flex;
      flex-direction: column;
    }
    
    .review-text {
      color: var(--text-muted);
      font-size: 0.95rem;
      line-height: 1.6;
      font-style: italic;
      margin-bottom: 24px;
      flex-grow: 1;
    }
    
    .review-author {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--brass-bright);
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    
    .stars {
      color: var(--brass);
      font-size: 0.9rem;
      margin-bottom: 12px;
      letter-spacing: 2px;
    }
`;

// The HTML section to inject
const newSection = `
  <!-- Testimonials -->
  <section class="container" id="reviews">
    <div class="section-header">
      <div>
        <div class="eyebrow">Student & Parent Feedback</div>
        <h2 class="section-title">Community Reviews</h2>
      </div>
    </div>
    
    <div class="testimonials-wrap">
      <!-- Card 1 -->
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">"Kevin was a fantastic clarinet teacher for our beginner 5th grader, setting her up for success in band by building her confidence and teaching her a strong foundation."</p>
        <span class="review-author">— Chelsea C.</span>
      </div>

      <!-- Card 2 -->
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">"He always finds piano music for songs my son wants to learn and is very positive and encouraging. He's helped him progress while following his lead on interests."</p>
        <span class="review-author">— Nina C.</span>
      </div>

      <!-- Card 3 -->
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">"Very reliable and skilled. He really helped her improve her playing for the marching band last year and she asked to continue lessons again this year."</p>
        <span class="review-author">— Jennifer L.</span>
      </div>

      <!-- Card 4 -->
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">"It is a pleasure having Kevin in our home - my husband and I enjoy listening to their jam sessions and our daughter looks forward to her lessons! Highly recommend!!"</p>
        <span class="review-author">— Mary C.</span>
      </div>
      
      <!-- Card 5 -->
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">"His calm voice and demeanor has been perfect for my son who had NEVER cared for music and struggled with music class in school! Son has made amazing progress within a short time."</p>
        <span class="review-author">— Mia K.</span>
      </div>

      <!-- Card 6 -->
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">"Kevin teaches two different horns to my two kids, and is part of why they love playing music! He is a skilled teacher, always meeting them where they're at on a given day."</p>
        <span class="review-author">— Nick W.</span>
      </div>

      <!-- Card 7 -->
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p class="review-text">"Kevin is a terrific music teacher! Easy-going and patient, he also introduces jazz and improvisation into lessons, which is something new to me in music lessons."</p>
        <span class="review-author">— Grete P.</span>
      </div>
    </div>
  </section>
`;

// Insert CSS right before </style>
html = html.replace('</style>', newCSS + '\n  </style>');

// Insert Section right before <!-- Intake Form -->
html = html.replace('<!-- Intake Form -->', newSection + '\n  <!-- Intake Form -->');

// Write back to file
fs.writeFileSync('index.html', html);
console.log('Successfully injected testimonials into index.html');
