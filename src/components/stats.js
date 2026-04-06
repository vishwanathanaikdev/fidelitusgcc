export function renderStats() {
  return `
  <section id="stats" class="st-section">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,700&family=Manrope:wght@400;500;600;700&display=swap');

      /* ══ SECTION ══ */
      .st-section {
        position: relative;
        padding: 5rem 0;
        background: linear-gradient(160deg, #f0f7ff 0%, #f8faff 50%, #eef4fb 100%);
        font-family: 'Manrope', sans-serif;
        overflow: hidden;
      }

      /* ══ BACKGROUND EFFECTS ══ */
      .st-bg {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 0;
      }

      .st-bg::before {
        content: '';
        position: absolute;
        width: 700px; height: 400px;
        background: radial-gradient(ellipse, rgba(30,80,200,0.07) 0%, transparent 70%);
        top: -100px; left: -150px;
        animation: stOrb1 18s ease-in-out infinite alternate;
      }

      .st-bg::after {
        content: '';
        position: absolute;
        width: 500px; height: 400px;
        background: radial-gradient(ellipse, rgba(0,160,220,0.06) 0%, transparent 70%);
        bottom: -80px; right: -100px;
        animation: stOrb2 22s ease-in-out infinite alternate;
      }

      @keyframes stOrb1 {
        from { transform: translate(0,0); }
        to   { transform: translate(80px, 30px); }
      }

      @keyframes stOrb2 {
        from { transform: translate(0,0); }
        to   { transform: translate(-60px, -40px); }
      }

      /* Subtle grid */
      .st-grid-bg {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(rgba(30,80,200,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(30,80,200,0.03) 1px, transparent 1px);
        background-size: 56px 56px;
        z-index: 0;
      }

      /* ══ HEADER ══ */
      .st-header {
        text-align: center;
        margin-bottom: 3.5rem;
        position: relative;
        z-index: 2;
      }

      .st-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.65rem;
        font-weight: 700;
        letter-spacing: 0.24em;
        text-transform: uppercase;
        color: #1e50c8;
        background: rgba(30,80,200,0.07);
        border: 1px solid rgba(30,80,200,0.15);
        padding: 5px 16px;
        border-radius: 100px;
        margin-bottom: 1rem;
      }

      .st-eyebrow-dot {
        width: 5px; height: 5px;
        background: #1e50c8;
        border-radius: 50%;
        animation: stPulse 2s ease-in-out infinite;
      }

      @keyframes stPulse {
        0%,100% { transform: scale(1); opacity: 1; }
        50%      { transform: scale(1.8); opacity: 0.4; }
      }

      .st-title {
        font-family: 'Fraunces', serif;
        font-size: clamp(1.8rem, 4vw, 2.6rem);
        font-weight: 700;
        color: #0c1a3a;
        margin: 0 0 0.6rem;
        line-height: 1.15;
      }

      .st-title em {
        font-style: italic;
        color: #1e50c8;
      }

      .st-subtitle {
        font-size: 0.88rem;
        color: #6a86a8;
        max-width: 480px;
        margin: 0 auto;
        line-height: 1.7;
      }

      /* ══ STATS GRID ══ */
      .st-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 0;
        position: relative;
        z-index: 2;
        background: #ffffff;
        border-radius: 24px;
        overflow: hidden;
        border: 1px solid rgba(30,80,200,0.1);
        box-shadow:
          0 0 0 1px rgba(255,255,255,0.9) inset,
          0 8px 32px rgba(30,80,200,0.08),
          0 32px 80px rgba(30,80,200,0.1),
          0 2px 4px rgba(0,0,0,0.03);
      }

      /* ══ STAT CARD ══ */
      .st-item {
        position: relative;
        padding: 2.8rem 1.6rem 2.4rem;
        text-align: center;
        cursor: default;
        transition: background 0.35s ease;
        overflow: hidden;
      }

      /* Vertical dividers between items */
      .st-item:not(:last-child)::after {
        content: '';
        position: absolute;
        right: 0; top: 18%; bottom: 18%;
        width: 1px;
        background: linear-gradient(to bottom, transparent, rgba(30,80,200,0.12), transparent);
      }

      /* Top accent bar — grows on hover */
      .st-item::before {
        content: '';
        position: absolute;
        top: 0; left: 50%;
        width: 0; height: 3px;
        background: linear-gradient(90deg, #1e50c8, #38a8f5);
        border-radius: 0 0 4px 4px;
        transform: translateX(-50%);
        transition: width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .st-item:hover::before { width: 60%; }

      .st-item:hover {
        background: linear-gradient(180deg, #f5f9ff 0%, #ffffff 100%);
      }

      /* ══ ICON ══ */
      .st-icon {
        font-size: 1.5rem;
        margin-bottom: 0.9rem;
        display: block;
        filter: grayscale(0.1);
        transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
      }

      .st-item:hover .st-icon {
        transform: scale(1.2) translateY(-3px);
      }

      /* ══ NUMBER ══ */
      .st-number {
        font-family: 'Fraunces', serif;
        font-size: clamp(2rem, 3vw, 2.8rem);
        font-weight: 700;
        line-height: 1;
        margin: 0 0 0.5rem;
        background: linear-gradient(135deg, #0c1a3a 0%, #1e50c8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        transition: all 0.3s ease;
        position: relative;
        z-index: 2;
      }

      .st-item:hover .st-number {
        background: linear-gradient(135deg, #1e50c8 0%, #38a8f5 100%);
        -webkit-background-clip: text;
        background-clip: text;
      }

      /* ══ LABEL ══ */
      .st-label {
        font-size: 0.78rem;
        font-weight: 600;
        color: #7a96b8;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        line-height: 1.4;
        transition: color 0.3s ease;
        position: relative;
        z-index: 2;
      }

      .st-item:hover .st-label { color: #3a5a8a; }

      /* ══ BOTTOM STRIP ══ */
      .st-strip {
        margin-top: 2rem;
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 2.5rem;
        flex-wrap: wrap;
      }

      .st-strip-item {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 0.78rem;
        font-weight: 600;
        color: #4a6a8a;
      }

      .st-strip-dot {
        width: 7px; height: 7px;
        border-radius: 50%;
        background: linear-gradient(135deg, #1e50c8, #38a8f5);
        flex-shrink: 0;
      }

      /* ══ SCROLL REVEAL ══ */
      .st-reveal {
        opacity: 1;
        transform: translateY(0);
        transition: opacity 0.6s ease, transform 0.6s ease;
      }

      .st-reveal.st-animate {
        opacity: 0;
        transform: translateY(24px);
      }

      .st-reveal.st-animate.st-in {
        opacity: 1;
        transform: translateY(0);
      }

      /* ══ COUNTER ANIMATION ══ */
      .st-number[data-counted="false"] {
        opacity: 0;
      }

      .st-number[data-counted="true"] {
        opacity: 1;
      }

      /* ══ MOBILE ══ */
      @media (max-width: 900px) {
        .st-grid {
          grid-template-columns: repeat(3, 1fr);
          border-radius: 18px;
        }

        .st-item:nth-child(3)::after { display: none; }
        .st-item:nth-child(3) { border-bottom: 1px solid rgba(30,80,200,0.07); }
        .st-item:nth-child(4) { border-bottom: 1px solid rgba(30,80,200,0.07); }
      }

      @media (max-width: 600px) {
        .st-section { padding: 4rem 0; }

        .st-grid {
          grid-template-columns: repeat(2, 1fr);
          border-radius: 16px;
        }

        .st-item { padding: 2rem 1rem; }

        .st-item:nth-child(2n)::after { display: none; }

        .st-item:not(:nth-last-child(-n+1)) {
          border-bottom: 1px solid rgba(30,80,200,0.07);
        }

        .st-number { font-size: 1.8rem; }
        .st-strip { gap: 1.2rem; }
      }
    </style>

    <div class="st-bg"></div>
    <div class="st-grid-bg"></div>

    <div class="container" style="position:relative;z-index:2;">

  

      <!-- Stats grid -->
      <div class="st-grid st-reveal">

       <div class="st-item">
  <span class="st-icon">
    <i data-lucide="zap"></i>
  </span>
  <div class="st-number" data-target="90" data-suffix=" Days" data-prefix="60–">60–90 Days</div>
  <div class="st-label">Go-Live Speed</div>
</div>

<div class="st-item">
  <span class="st-icon">
    <i data-lucide="dollar-sign"></i>
  </span>
  <div class="st-number" data-target="50" data-suffix="%" data-prefix="30–">30–50%</div>
  <div class="st-label">vs US / EU</div>
  <div class="st-label">TCO Savings</div>
</div>

<div class="st-item">
  <span class="st-icon">
    <i data-lucide="bar-chart-3"></i>
  </span>
  <div class="st-number" data-target="18" data-suffix="%">18%</div>
   <div class="st-label">(Transparant)</div>
  <div class="st-label">Management Fee</div>
</div>

<div class="st-item">
  <span class="st-icon">
    <i data-lucide="shield-check"></i>
  </span>
  <div class="st-number" data-target="100" data-suffix="%">100%</div>
  <div class="st-label">Compliance Shield</div>
</div>

<div class="st-item">
  <span class="st-icon">
    <i data-lucide="globe"></i>
  </span>
  <div class="st-number" data-target="6000" data-suffix="+">6000+</div>
  <div class="st-label">Group Clients</div>
</div>

      </div>

      <!-- Trust strip -->
      <div class="st-strip st-reveal">
        <div class="st-strip-item">
          <span class="st-strip-dot"></span>
          Verified across 11 Indian cities
        </div>
        <div class="st-strip-item">
          <span class="st-strip-dot"></span>
          USA presence in Santa Clara
        </div>
        <div class="st-strip-item">
          <span class="st-strip-dot"></span>
          700+ in-house professionals
        </div>
        <div class="st-strip-item">
          <span class="st-strip-dot"></span>
          99.5% SLA compliance
        </div>
      </div>

    </div>

    <script>
      (function() {
        function animateCount(el) {
          const target = parseInt(el.dataset.target);
          const suffix = el.dataset.suffix || '';
          const prefix = el.dataset.prefix || '';
          if (isNaN(target)) return;

          let start = 0;
          const duration = 1600;
          const startTime = performance.now();

          function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out expo
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.round(eased * target);
            el.textContent = prefix + (current >= 1000
              ? current.toLocaleString()
              : current) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
          }

          requestAnimationFrame(tick);
        }

        function initStats() {
          const section = document.querySelector('.st-section');
          const reveals = document.querySelectorAll('.st-reveal');
          const numbers = document.querySelectorAll('.st-number[data-target]');

          if (!section) return;

          // Scroll reveal
          if ('IntersectionObserver' in window) {
            reveals.forEach(el => el.classList.add('st-animate'));

            const revealObs = new IntersectionObserver((entries) => {
              entries.forEach((e, i) => {
                if (e.isIntersecting) {
                  setTimeout(() => e.target.classList.add('st-in'), i * 120);
                  revealObs.unobserve(e.target);
                }
              });
            }, { threshold: 0.1 });

            reveals.forEach(el => revealObs.observe(el));

            // Counter animation
            const countObs = new IntersectionObserver((entries) => {
              entries.forEach(e => {
                if (e.isIntersecting) {
                  setTimeout(() => animateCount(e.target), 400);
                  countObs.unobserve(e.target);
                }
              });
            }, { threshold: 0.5 });

            numbers.forEach(el => countObs.observe(el));
          }
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initStats);
        } else {
          setTimeout(initStats, 0);
        }
      })();
    </script>

  </section>
  `;
}










//==========+>> Old one plus text




// export function renderStats() {
//   return `
//   <section id="stats" class="st-section">
//     <style>
//       @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,700&family=Manrope:wght@400;500;600;700&display=swap');

//       /* ══ SECTION ══ */
//       .st-section {
//         position: relative;
//         padding: 5rem 0;
//         background: linear-gradient(160deg, #f0f7ff 0%, #f8faff 50%, #eef4fb 100%);
//         font-family: 'Manrope', sans-serif;
//         overflow: hidden;
//       }

//       /* ══ BACKGROUND EFFECTS ══ */
//       .st-bg {
//         position: absolute;
//         inset: 0;
//         pointer-events: none;
//         z-index: 0;
//       }

//       .st-bg::before {
//         content: '';
//         position: absolute;
//         width: 700px; height: 400px;
//         background: radial-gradient(ellipse, rgba(30,80,200,0.07) 0%, transparent 70%);
//         top: -100px; left: -150px;
//         animation: stOrb1 18s ease-in-out infinite alternate;
//       }

//       .st-bg::after {
//         content: '';
//         position: absolute;
//         width: 500px; height: 400px;
//         background: radial-gradient(ellipse, rgba(0,160,220,0.06) 0%, transparent 70%);
//         bottom: -80px; right: -100px;
//         animation: stOrb2 22s ease-in-out infinite alternate;
//       }

//       @keyframes stOrb1 {
//         from { transform: translate(0,0); }
//         to   { transform: translate(80px, 30px); }
//       }

//       @keyframes stOrb2 {
//         from { transform: translate(0,0); }
//         to   { transform: translate(-60px, -40px); }
//       }

//       /* Subtle grid */
//       .st-grid-bg {
//         position: absolute;
//         inset: 0;
//         background-image:
//           linear-gradient(rgba(30,80,200,0.03) 1px, transparent 1px),
//           linear-gradient(90deg, rgba(30,80,200,0.03) 1px, transparent 1px);
//         background-size: 56px 56px;
//         z-index: 0;
//       }

//       /* ══ HEADER ══ */
//       .st-header {
//         text-align: center;
//         margin-bottom: 3.5rem;
//         position: relative;
//         z-index: 2;
//       }

//       .st-eyebrow {
//         display: inline-flex;
//         align-items: center;
//         gap: 8px;
//         font-size: 0.65rem;
//         font-weight: 700;
//         letter-spacing: 0.24em;
//         text-transform: uppercase;
//         color: #1e50c8;
//         background: rgba(30,80,200,0.07);
//         border: 1px solid rgba(30,80,200,0.15);
//         padding: 5px 16px;
//         border-radius: 100px;
//         margin-bottom: 1rem;
//       }

//       .st-eyebrow-dot {
//         width: 5px; height: 5px;
//         background: #1e50c8;
//         border-radius: 50%;
//         animation: stPulse 2s ease-in-out infinite;
//       }

//       @keyframes stPulse {
//         0%,100% { transform: scale(1); opacity: 1; }
//         50%      { transform: scale(1.8); opacity: 0.4; }
//       }

//       .st-title {
//         font-family: 'Fraunces', serif;
//         font-size: clamp(1.8rem, 4vw, 2.6rem);
//         font-weight: 700;
//         color: #0c1a3a;
//         margin: 0 0 0.6rem;
//         line-height: 1.15;
//       }

//       .st-title em {
//         font-style: italic;
//         color: #1e50c8;
//       }

//       .st-subtitle {
//         font-size: 0.88rem;
//         color: #6a86a8;
//         max-width: 480px;
//         margin: 0 auto;
//         line-height: 1.7;
//       }

//       /* ══ STATS GRID ══ */
//       .st-grid {
//         display: grid;
//         grid-template-columns: repeat(5, 1fr);
//         gap: 0;
//         position: relative;
//         z-index: 2;
//         background: #ffffff;
//         border-radius: 24px;
//         overflow: hidden;
//         border: 1px solid rgba(30,80,200,0.1);
//         box-shadow:
//           0 0 0 1px rgba(255,255,255,0.9) inset,
//           0 8px 32px rgba(30,80,200,0.08),
//           0 32px 80px rgba(30,80,200,0.1),
//           0 2px 4px rgba(0,0,0,0.03);
//       }

//       /* ══ STAT CARD ══ */
//       .st-item {
//         position: relative;
//         padding: 2.8rem 1.6rem 2.4rem;
//         text-align: center;
//         cursor: default;
//         transition: background 0.35s ease;
//         overflow: hidden;
//       }

//       /* Vertical dividers between items */
//       .st-item:not(:last-child)::after {
//         content: '';
//         position: absolute;
//         right: 0; top: 18%; bottom: 18%;
//         width: 1px;
//         background: linear-gradient(to bottom, transparent, rgba(30,80,200,0.12), transparent);
//       }

//       /* Top accent bar — grows on hover */
//       .st-item::before {
//         content: '';
//         position: absolute;
//         top: 0; left: 50%;
//         width: 0; height: 3px;
//         background: linear-gradient(90deg, #1e50c8, #38a8f5);
//         border-radius: 0 0 4px 4px;
//         transform: translateX(-50%);
//         transition: width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
//       }

//       .st-item:hover::before { width: 60%; }

//       .st-item:hover {
//         background: linear-gradient(180deg, #f5f9ff 0%, #ffffff 100%);
//       }

//       /* ══ ICON ══ */
//       .st-icon {
//         font-size: 1.5rem;
//         margin-bottom: 0.9rem;
//         display: block;
//         filter: grayscale(0.1);
//         transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
//       }

//       .st-item:hover .st-icon {
//         transform: scale(1.2) translateY(-3px);
//       }

//       /* ══ NUMBER ══ */
//       .st-number {
//         font-family: 'Fraunces', serif;
//         font-size: clamp(2rem, 3vw, 2.8rem);
//         font-weight: 700;
//         line-height: 1;
//         margin: 0 0 0.5rem;
//         background: linear-gradient(135deg, #0c1a3a 0%, #1e50c8 100%);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//         background-clip: text;
//         transition: all 0.3s ease;
//         position: relative;
//         z-index: 2;
//       }

//       .st-item:hover .st-number {
//         background: linear-gradient(135deg, #1e50c8 0%, #38a8f5 100%);
//         -webkit-background-clip: text;
//         background-clip: text;
//       }

//       /* ══ LABEL ══ */
//       .st-label {
//         font-size: 0.78rem;
//         font-weight: 600;
//         color: #7a96b8;
//         letter-spacing: 0.06em;
//         text-transform: uppercase;
//         line-height: 1.4;
//         transition: color 0.3s ease;
//         position: relative;
//         z-index: 2;
//       }

//       .st-item:hover .st-label { color: #3a5a8a; }

//       /* ══ BOTTOM STRIP ══ */
//       .st-strip {
//         margin-top: 2rem;
//         position: relative;
//         z-index: 2;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         gap: 2.5rem;
//         flex-wrap: wrap;
//       }

//       .st-strip-item {
//         display: flex;
//         align-items: center;
//         gap: 7px;
//         font-size: 0.78rem;
//         font-weight: 600;
//         color: #4a6a8a;
//       }

//       .st-strip-dot {
//         width: 7px; height: 7px;
//         border-radius: 50%;
//         background: linear-gradient(135deg, #1e50c8, #38a8f5);
//         flex-shrink: 0;
//       }

//       /* ══ SCROLL REVEAL ══ */
//       .st-reveal {
//         opacity: 1;
//         transform: translateY(0);
//         transition: opacity 0.6s ease, transform 0.6s ease;
//       }

//       .st-reveal.st-animate {
//         opacity: 0;
//         transform: translateY(24px);
//       }

//       .st-reveal.st-animate.st-in {
//         opacity: 1;
//         transform: translateY(0);
//       }

//       /* ══ COUNTER ANIMATION ══ */
//       .st-number[data-counted="false"] {
//         opacity: 0;
//       }

//       .st-number[data-counted="true"] {
//         opacity: 1;
//       }

//       /* ══ MOBILE ══ */
//       @media (max-width: 900px) {
//         .st-grid {
//           grid-template-columns: repeat(3, 1fr);
//           border-radius: 18px;
//         }

//         .st-item:nth-child(3)::after { display: none; }
//         .st-item:nth-child(3) { border-bottom: 1px solid rgba(30,80,200,0.07); }
//         .st-item:nth-child(4) { border-bottom: 1px solid rgba(30,80,200,0.07); }
//       }

//       @media (max-width: 600px) {
//         .st-section { padding: 4rem 0; }

//         .st-grid {
//           grid-template-columns: repeat(2, 1fr);
//           border-radius: 16px;
//         }

//         .st-item { padding: 2rem 1rem; }

//         .st-item:nth-child(2n)::after { display: none; }

//         .st-item:not(:nth-last-child(-n+1)) {
//           border-bottom: 1px solid rgba(30,80,200,0.07);
//         }

//         .st-number { font-size: 1.8rem; }
//         .st-strip { gap: 1.2rem; }
//       }
//     </style>

//     <div class="st-bg"></div>
//     <div class="st-grid-bg"></div>

//     <div class="container" style="position:relative;z-index:2;">

//       <!-- Header -->
//       <div class="st-header st-reveal">
//         <div class="st-eyebrow">
//           <span class="st-eyebrow-dot"></span>
//           By The Numbers
//         </div>
//         <h2 class="st-title">Performance That <em>Speaks for Itself</em></h2>
//         <p class="st-subtitle">Real metrics from real delivery — benchmarked against global GCC standards.</p>
//       </div>

//       <!-- Stats grid -->
//       <div class="st-grid st-reveal">

//        <div class="st-item">
//   <span class="st-icon">
//     <i data-lucide="zap"></i>
//   </span>
//   <div class="st-number" data-target="90" data-suffix=" Days" data-prefix="60–">60–90 Days</div>
//   <div class="st-label">Go-Live Speed</div>
// </div>

// <div class="st-item">
//   <span class="st-icon">
//     <i data-lucide="dollar-sign"></i>
//   </span>
//   <div class="st-number" data-target="50" data-suffix="%" data-prefix="30–">30–50%</div>
//   <div class="st-label">vs US / EU Cost</div>
// </div>

// <div class="st-item">
//   <span class="st-icon">
//     <i data-lucide="bar-chart-3"></i>
//   </span>
//   <div class="st-number" data-target="18" data-suffix="%">18%</div>
//   <div class="st-label">Transparent Fee</div>
// </div>

// <div class="st-item">
//   <span class="st-icon">
//     <i data-lucide="shield-check"></i>
//   </span>
//   <div class="st-number" data-target="100" data-suffix="%">100%</div>
//   <div class="st-label">Compliance Shield</div>
// </div>

// <div class="st-item">
//   <span class="st-icon">
//     <i data-lucide="globe"></i>
//   </span>
//   <div class="st-number" data-target="6000" data-suffix="+">6000+</div>
//   <div class="st-label">Group Clients</div>
// </div>

//       </div>

//       <!-- Trust strip -->
//       <div class="st-strip st-reveal">
//         <div class="st-strip-item">
//           <span class="st-strip-dot"></span>
//           Verified across 11 Indian cities
//         </div>
//         <div class="st-strip-item">
//           <span class="st-strip-dot"></span>
//           USA presence in Santa Clara
//         </div>
//         <div class="st-strip-item">
//           <span class="st-strip-dot"></span>
//           700+ in-house professionals
//         </div>
//         <div class="st-strip-item">
//           <span class="st-strip-dot"></span>
//           99.5% SLA compliance
//         </div>
//       </div>

//     </div>

//     <script>
//       (function() {
//         function animateCount(el) {
//           const target = parseInt(el.dataset.target);
//           const suffix = el.dataset.suffix || '';
//           const prefix = el.dataset.prefix || '';
//           if (isNaN(target)) return;

//           let start = 0;
//           const duration = 1600;
//           const startTime = performance.now();

//           function tick(now) {
//             const elapsed = now - startTime;
//             const progress = Math.min(elapsed / duration, 1);
//             // Ease out expo
//             const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
//             const current = Math.round(eased * target);
//             el.textContent = prefix + (current >= 1000
//               ? current.toLocaleString()
//               : current) + suffix;
//             if (progress < 1) requestAnimationFrame(tick);
//           }

//           requestAnimationFrame(tick);
//         }

//         function initStats() {
//           const section = document.querySelector('.st-section');
//           const reveals = document.querySelectorAll('.st-reveal');
//           const numbers = document.querySelectorAll('.st-number[data-target]');

//           if (!section) return;

//           // Scroll reveal
//           if ('IntersectionObserver' in window) {
//             reveals.forEach(el => el.classList.add('st-animate'));

//             const revealObs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('st-in'), i * 120);
//                   revealObs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.1 });

//             reveals.forEach(el => revealObs.observe(el));

//             // Counter animation
//             const countObs = new IntersectionObserver((entries) => {
//               entries.forEach(e => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => animateCount(e.target), 400);
//                   countObs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.5 });

//             numbers.forEach(el => countObs.observe(el));
//           }
//         }

//         if (document.readyState === 'loading') {
//           document.addEventListener('DOMContentLoaded', initStats);
//         } else {
//           setTimeout(initStats, 0);
//         }
//       })();
//     </script>

//   </section>
//   `;
// }








//=====>> Old one


// export function renderStats() {
//   return `
//   <section id="stats" class="stats-section">

//     <style>
//       .stats-section{
//         padding:4rem 0;
//         background:#ffffff;
//         border-top:1px solid var(--color-glass-border);
//         border-bottom:1px solid var(--color-glass-border);
//       }

//       .stats-grid{
//         display:grid;
//         grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
//         gap:2rem;
//         text-align:center;
//       }

//       .stat-item{
//         padding:1rem;
//         transition:all 0.25s ease;
//       }

//       .stat-item:hover{
//         transform:translateY(-4px);
//       }

//       .stat-number{
//         font-size:2.5rem;
//         font-weight:700;
//         margin-bottom:0.4rem;
//       }

//       .stat-label{
//         color:var(--color-text-muted);
//         font-size:0.95rem;
//       }

//       /* Mobile Optimization */

//       @media(max-width:768px){

//         .stats-section{
//           padding:3rem 0;
//         }

//         .stat-number{
//           font-size:2rem;
//         }

//         .stat-label{
//           font-size:0.9rem;
//         }

//       }

//     </style>

//     <div class="container">

//       <div class="stats-grid">

//         <div class="stat-item reveal">
//           <h3 class="stat-number text-gradient">60–90 Days</h3>
//           <p class="stat-label">Go-Live Speed</p>
//         </div>

//         <div class="stat-item reveal">
//           <h3 class="stat-number text-gradient">30-50%</h3>
//           <p class="stat-label">vs US / EU Cost</p>
//         </div>

//         <div class="stat-item reveal">
//           <h3 class="stat-number text-gradient">18%</h3>
//           <p class="stat-label">Transparent Fee</p>
//         </div>

//         <div class="stat-item reveal">
//           <h3 class="stat-number text-gradient">100%</h3>
//           <p class="stat-label">Compliance Shield</p>
//         </div>

//         <div class="stat-item reveal">
//           <h3 class="stat-number text-gradient">6000+</h3>
//           <p class="stat-label">Group Clients</p>
//         </div>

//       </div>

//     </div>

//   </section>
//   `;
// }





//======>> Old1

// export function renderStats() {
//     return `
//     <section id="stats" style="padding: 4rem 0; background: rgba(255,255,255,0.02); border-bottom: 1px solid var(--color-glass-border);">
//       <div class="container">
//         <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; text-align: center;">
          
//           <div class="stat-item reveal">
//             <h3 class="text-gradient" style="font-size: 2.5rem; font-weight: 700;">60-90 Days</h3>
//             <p style="color: var(--color-text-muted);">Go-Live Speed</p>
//           </div>

//           <div class="stat-item reveal">
//             <h3 class="text-gradient" style="font-size: 2.5rem; font-weight: 700;">30-50%</h3>
//             <p style="color: var(--color-text-muted);">vs US/EU</p>
//           </div>

//           <div class="stat-item reveal">
//             <h3 class="text-gradient" style="font-size: 2.5rem; font-weight: 700;">18%</h3>
//             <p style="color: var(--color-text-muted);">Transparent Fee</p>
//           </div>

//           <div class="stat-item reveal">
//             <h3 class="text-gradient" style="font-size: 2.5rem; font-weight: 700;">100%</h3>
//             <p style="color: var(--color-text-muted);">Compliance Shield</p>
//           </div>
//            <div class="stat-item reveal">
//             <h3 class="text-gradient" style="font-size: 2.5rem; font-weight: 700;">6000+</h3>
//             <p style="color: var(--color-text-muted);">Group Clients</p>
//           </div>

//         </div>
//       </div>
//     </section>
//   `;
// }
