export function renderAboutGCC() {
  return `
    <section class="gcc-section">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600;700&display=swap');

        /* ══ SECTION ══ */
        .gcc-section {
          position: relative;
          padding: 9rem 0 8rem;
          background: #f7f9ff;
          font-family: 'Manrope', sans-serif;
          overflow: hidden;
        }

        /* ══ BACKGROUND ══ */
        .gcc-bg-orb-1 {
          position: absolute;
          width: 700px; height: 600px;
          background: radial-gradient(ellipse, rgba(30,80,220,0.07) 0%, transparent 70%);
          top: -200px; right: -150px;
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
          animation: gccOrb1 20s ease-in-out infinite alternate;
        }

        .gcc-bg-orb-2 {
          position: absolute;
          width: 500px; height: 500px;
          background: radial-gradient(ellipse, rgba(0,160,220,0.06) 0%, transparent 70%);
          bottom: -100px; left: -100px;
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
          animation: gccOrb2 26s ease-in-out infinite alternate;
        }

        @keyframes gccOrb1 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-60px, 50px) scale(1.1); }
        }

        @keyframes gccOrb2 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(50px, -40px) scale(1.08); }
        }

        .gcc-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(30,80,220,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,80,220,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        /* ══ CONTAINER ══ */
        .gcc-container {
          position: relative;
          z-index: 2;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ══ HERO — FULL WIDTH ══ */
        .gcc-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
          margin-bottom: 6rem;
        }

        /* ══ LEFT — EYEBROW + TITLE ══ */
        .gcc-hero-left {}

        .gcc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #1e50dc;
          background: rgba(30,80,220,0.07);
          border: 1px solid rgba(30,80,220,0.15);
          padding: 5px 16px;
          border-radius: 100px;
          margin-bottom: 1.6rem;
        }

        .gcc-eyebrow-dot {
          width: 5px; height: 5px;
          background: #1e50dc;
          border-radius: 50%;
          animation: gccPulse 2s ease-in-out infinite;
        }

        @keyframes gccPulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.8); opacity: 0.35; }
        }

        .gcc-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(2.4rem, 4vw, 3.6rem);
          font-weight: 700;
          color: #0b1838;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .gcc-title em {
          font-style: italic;
          font-weight: 400;
          color: #1e50dc;
          display: block;
          margin-top: 0.2rem;
        }

        /* ══ RIGHT — BODY TEXT ══ */
        .gcc-hero-right {}

        .gcc-body-text {
          font-size: 0.95rem;
          color: #5a7090;
          line-height: 1.9;
          margin-bottom: 1.2rem;
        }

        .gcc-body-text strong {
          color: #0b1838;
          font-weight: 600;
        }

        .gcc-text-divider {
          width: 40px; height: 2px;
          background: linear-gradient(90deg, #1e50dc, #38a8f5);
          border-radius: 2px;
          margin: 1.6rem 0;
        }

        /* ══ CARDS SECTION ══ */
        .gcc-cards-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .gcc-cards-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          font-weight: 700;
          color: #0b1838;
          margin-bottom: 0.4rem;
        }

        .gcc-cards-title em {
          font-style: italic;
          color: #1e50dc;
        }

        .gcc-cards-sub {
          font-size: 0.85rem;
          color: #7a90b0;
        }

        /* ══ CARDS GRID ══ */
        .gcc-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.4rem;
          margin-bottom: 5rem;
        }

        .gcc-card {
          position: relative;
          background: #ffffff;
          border-radius: 18px;
          padding: 2rem 1.8rem;
          border: 1px solid rgba(30,80,220,0.09);
          box-shadow:
            0 2px 8px rgba(30,80,220,0.05),
            0 10px 30px rgba(30,80,220,0.07);
          transition: all 0.4s cubic-bezier(0.23,1,0.32,1);
          overflow: hidden;
          cursor: default;
        }

        .gcc-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(30,80,220,0.04), rgba(56,168,245,0.04));
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .gcc-card:hover::before { opacity: 1; }

        .gcc-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #1e50dc, #38a8f5);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.34,1.2,0.64,1);
        }

        .gcc-card:hover::after { transform: scaleX(1); }

        .gcc-card:hover {
          transform: translateY(-8px);
          border-color: rgba(30,80,220,0.18);
          box-shadow:
            0 4px 16px rgba(30,80,220,0.08),
            0 20px 50px rgba(30,80,220,0.12),
            0 50px 80px rgba(30,80,220,0.07);
        }

        .gcc-card-num {
          font-family: 'Fraunces', serif;
          font-size: 2.8rem;
          font-weight: 700;
          color: rgba(30,80,220,0.07);
          line-height: 1;
          margin-bottom: 0.8rem;
          transition: color 0.4s ease;
          user-select: none;
        }

        .gcc-card:hover .gcc-card-num {
          color: rgba(30,80,220,0.12);
        }

        .gcc-card-icon {
          font-size: 1.6rem;
          margin-bottom: 0.9rem;
          display: block;
          transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
          position: relative;
          z-index: 2;
        }

        .gcc-card:hover .gcc-card-icon {
          transform: scale(1.2) rotate(-6deg);
        }

        .gcc-card-title {
          font-family: 'Fraunces', serif;
          font-size: 1.05rem;
          font-weight: 600;
          color: #0b1838;
          margin-bottom: 0.7rem;
          line-height: 1.3;
          position: relative;
          z-index: 2;
          transition: color 0.3s ease;
        }

        .gcc-card:hover .gcc-card-title { color: #1e50dc; }

        .gcc-card-text {
          font-size: 0.82rem;
          color: #6a84a8;
          line-height: 1.7;
          position: relative;
          z-index: 2;
          transition: color 0.3s ease;
        }

        .gcc-card:hover .gcc-card-text { color: #3a5a80; }

        /* ══ CLOSING BANNER ══ */
        .gcc-closing {
          position: relative;
          background: linear-gradient(135deg, #0b1838 0%, #1a3a7a 60%, #1e50dc 100%);
          border-radius: 24px;
          padding: 4rem;
          overflow: hidden;
          text-align: center;
          box-shadow:
            0 20px 60px rgba(11,24,56,0.25),
            0 60px 100px rgba(30,80,220,0.15);
        }

        .gcc-closing::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
          animation: gccSweep 6s ease-in-out infinite;
        }

        @keyframes gccSweep {
          0%   { left: -100%; }
          60%  { left: 160%; }
          100% { left: 160%; }
        }

        .gcc-closing::after {
          content: '';
          position: absolute;
          width: 400px; height: 400px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.05);
          top: -150px; right: -100px;
          animation: gccRotate 30s linear infinite;
        }

        @keyframes gccRotate {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .gcc-closing-inner {
          position: relative;
          z-index: 2;
        }

        .gcc-closing-sub {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(150,190,255,0.7);
          margin-bottom: 1rem;
        }

        .gcc-closing-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 300;
          color: #ffffff;
          line-height: 1.2;
          margin-bottom: 0.5rem;
        }

        .gcc-closing-title strong {
          font-weight: 700;
          font-style: italic;
          display: block;
          background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .gcc-closing-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin: 2.5rem auto;
          max-width: 600px;
        }

        .gcc-closing-divider-line {
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.12);
        }

        .gcc-closing-bot {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
        }

        .gcc-bot-pill {
          padding: 0.65rem 1.8rem;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          transition: all 0.3s ease;
          cursor: default;
        }

        .gcc-bot-pill.active {
          background: #ffffff;
          color: #0b1838;
          box-shadow: 0 4px 20px rgba(255,255,255,0.25);
        }

        .gcc-bot-pill.outline {
          background: transparent;
          color: rgba(255,255,255,0.6);
          border: 1px solid rgba(255,255,255,0.2);
        }

        .gcc-bot-pill.active:hover {
          box-shadow: 0 6px 28px rgba(255,255,255,0.35);
          transform: translateY(-2px);
        }

        .gcc-bot-pill.outline:hover {
          color: rgba(255,255,255,0.9);
          border-color: rgba(255,255,255,0.4);
        }

        .gcc-closing-dot {
          color: rgba(255,255,255,0.25);
          font-size: 1.2rem;
        }

        /* ══ SCROLL REVEAL ══ */
        .gcc-reveal {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .gcc-reveal.gcc-animate {
          opacity: 0;
          transform: translateY(28px);
        }

        .gcc-reveal.gcc-animate.gcc-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 1024px) {
          .gcc-hero {
            grid-template-columns: 1fr;
            gap: 2.5rem;
            margin-bottom: 4rem;
          }

          .gcc-title {
            font-size: clamp(2.2rem, 5vw, 3rem);
          }

          .gcc-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .gcc-section { padding: 6rem 0 5rem; }

          .gcc-closing {
            padding: 3rem 2rem;
          }

          .gcc-closing-divider {
            flex-direction: column;
            gap: 1.5rem;
          }

          .gcc-closing-divider-line { display: none; }

          .gcc-closing-bot {
            flex-wrap: wrap;
            gap: 1rem;
          }
        }

        @media (max-width: 600px) {
          .gcc-cards-grid {
            grid-template-columns: 1fr;
          }

          .gcc-closing-bot {
            flex-direction: column;
            gap: 0.8rem;
          }

          .gcc-bot-pill { width: 100%; text-align: center; }
        }
      </style>

      <!-- Background -->
      <div class="gcc-bg-orb-1"></div>
      <div class="gcc-bg-orb-2"></div>
      <div class="gcc-bg-grid"></div>

      <div class="gcc-container">

        <!-- ══ HERO ══ -->
        <div class="gcc-hero gcc-reveal">

          <div class="gcc-hero-left">
            <div class="gcc-eyebrow">
              <span class="gcc-eyebrow-dot"></span>
              About GCC
            </div>
            <h2 class="gcc-title">
              India GCCs.
              <em>Engineered for Certainty.</em>
            </h2>
          </div>

          <div class="gcc-hero-right">
            <p class="gcc-body-text">
              India offers <strong>world-class engineering talent</strong>, cost efficiency,
              and enterprise-scale innovation ecosystems. Thousands of Global Capability Centers operate successfully here.
            </p>
            <div class="gcc-text-divider"></div>
            <p class="gcc-body-text">
              But unmanaged India introduces <strong>regulatory complexity</strong>, compliance risks,
              execution delays, and hidden operational costs.
            </p>
            <div class="gcc-text-divider"></div>
            <p class="gcc-body-text">
              The difference between success and failure in India is not geography —
              it's <strong>governance.</strong>
            </p>
          </div>

        </div>

        <!-- ══ CARDS ══ -->
        <div class="gcc-cards-header gcc-reveal">
          <h3 class="gcc-cards-title">What We <em>Deliver</em></h3>
        </div>

        <div class="gcc-cards-grid gcc-reveal">

          <div class="gcc-card">
            <div class="gcc-card-num">01</div>
            <span class="gcc-card-icon">🏛️</span>
            <div class="gcc-card-title">Entity Formation</div>
            <p class="gcc-card-text">End-to-end regulatory setup, incorporation, and structured compliance foundation from day one.</p>
          </div>

          <div class="gcc-card">
            <div class="gcc-card-num">02</div>
            <span class="gcc-card-icon">🖥️</span>
            <div class="gcc-card-title">Infrastructure Deployment</div>
            <p class="gcc-card-text">Enterprise-ready IT systems, facilities, cybersecurity, and full operational architecture.</p>
          </div>

          <div class="gcc-card">
            <div class="gcc-card-num">03</div>
            <span class="gcc-card-icon">⚖️</span>
            <div class="gcc-card-title">Governance & Compliance</div>
            <p class="gcc-card-text">Legal oversight, audit frameworks, statutory alignment, and complete risk elimination.</p>
          </div>

          <div class="gcc-card">
            <div class="gcc-card-num">04</div>
            <span class="gcc-card-icon">🎯</span>
            <div class="gcc-card-title">Talent & Operations</div>
            <p class="gcc-card-text">Strategic hiring, onboarding, payroll management, and performance integration at scale.</p>
          </div>

        </div>

        <!-- ══ CLOSING BANNER ══ -->
        <div class="gcc-closing gcc-reveal">
          <div class="gcc-closing-inner">
            <div class="gcc-closing-title">
              You retain strategic control.
              <strong>We deliver operational certainty.</strong>
            </div>
            <div class="gcc-closing-divider">
              <div class="gcc-closing-divider-line"></div>
              <div class="gcc-closing-bot">
                <span class="gcc-bot-pill active">Build</span>
                <span class="gcc-closing-dot">·</span>
                <span class="gcc-bot-pill outline">Operate</span>
                <span class="gcc-closing-dot">·</span>
                <span class="gcc-bot-pill outline">Transfer</span>
              </div>
              <div class="gcc-closing-divider-line"></div>
            </div>
          </div>
        </div>

      </div>

      <script>
        (function() {
          function initGCC() {
            const els = document.querySelectorAll('.gcc-reveal');
            if (!els.length || !('IntersectionObserver' in window)) return;
            els.forEach(el => el.classList.add('gcc-animate'));
            const obs = new IntersectionObserver((entries) => {
              entries.forEach((e, i) => {
                if (e.isIntersecting) {
                  setTimeout(() => e.target.classList.add('gcc-in'), i * 130);
                  obs.unobserve(e.target);
                }
              });
            }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
            els.forEach(el => obs.observe(el));
          }
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initGCC);
          } else {
            setTimeout(initGCC, 0);
          }
        })();
      </script>

    </section>
  `;
}








//=========>> Old 2


// export function renderAboutGCC() {
//   return `
//     <section class="gcc-section">
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600;700&display=swap');

//         /* ══ SECTION ══ */
//         .gcc-section {
//           position: relative;
//           padding: 9rem 0 8rem;
//           background: #f7f9ff;
//           font-family: 'Manrope', sans-serif;
//           overflow: hidden;
//         }

//         /* ══ LAYERED BACKGROUND ══ */
//         .gcc-bg-orb-1 {
//           position: absolute;
//           width: 700px; height: 600px;
//           background: radial-gradient(ellipse, rgba(30,80,220,0.07) 0%, transparent 70%);
//           top: -200px; right: -150px;
//           border-radius: 50%;
//           filter: blur(60px);
//           pointer-events: none;
//           animation: gccOrb1 20s ease-in-out infinite alternate;
//         }

//         .gcc-bg-orb-2 {
//           position: absolute;
//           width: 500px; height: 500px;
//           background: radial-gradient(ellipse, rgba(0,160,220,0.06) 0%, transparent 70%);
//           bottom: -100px; left: -100px;
//           border-radius: 50%;
//           filter: blur(60px);
//           pointer-events: none;
//           animation: gccOrb2 26s ease-in-out infinite alternate;
//         }

//         @keyframes gccOrb1 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(-60px, 50px) scale(1.1); }
//         }

//         @keyframes gccOrb2 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(50px, -40px) scale(1.08); }
//         }

//         .gcc-bg-grid {
//           position: absolute;
//           inset: 0;
//           background-image:
//             linear-gradient(rgba(30,80,220,0.03) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(30,80,220,0.03) 1px, transparent 1px);
//           background-size: 60px 60px;
//           pointer-events: none;
//         }

//         /* ══ CONTAINER ══ */
//         .gcc-container {
//           position: relative;
//           z-index: 2;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         /* ══ SPLIT HERO LAYOUT ══ */
//         .gcc-hero {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 5rem;
//           align-items: center;
//           margin-bottom: 6rem;
//         }

//         /* LEFT — Text */
//         .gcc-hero-left {}

//         .gcc-eyebrow {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.24em;
//           text-transform: uppercase;
//           color: #1e50dc;
//           background: rgba(30,80,220,0.07);
//           border: 1px solid rgba(30,80,220,0.15);
//           padding: 5px 16px;
//           border-radius: 100px;
//           margin-bottom: 1.4rem;
//         }

//         .gcc-eyebrow-dot {
//           width: 5px; height: 5px;
//           background: #1e50dc;
//           border-radius: 50%;
//           animation: gccPulse 2s ease-in-out infinite;
//         }

//         @keyframes gccPulse {
//           0%,100% { transform: scale(1); opacity: 1; }
//           50%      { transform: scale(1.8); opacity: 0.35; }
//         }

//         .gcc-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(2.4rem, 4vw, 3.6rem);
//           font-weight: 700;
//           color: #0b1838;
//           line-height: 1.1;
//           margin-bottom: 1.6rem;
//           letter-spacing: -0.02em;
//         }

//         .gcc-title em {
//           font-style: italic;
//           font-weight: 400;
//           color: #1e50dc;
//           display: block;
//         }

//         .gcc-body-text {
//           font-size: 0.92rem;
//           color: #5a7090;
//           line-height: 1.85;
//           margin-bottom: 1.4rem;
//         }

//         .gcc-body-text strong {
//           color: #0b1838;
//           font-weight: 600;
//         }

//         /* Divider line */
//         .gcc-text-divider {
//           width: 48px; height: 2px;
//           background: linear-gradient(90deg, #1e50dc, #38a8f5);
//           border-radius: 2px;
//           margin: 1.8rem 0;
//         }

//         /* RIGHT — Visual panel */
//         .gcc-hero-right {
//           position: relative;
//         }

//         .gcc-visual-panel {
//           background: #ffffff;
//           border-radius: 24px;
//           border: 1px solid rgba(30,80,220,0.1);
//           box-shadow:
//             0 4px 16px rgba(30,80,220,0.06),
//             0 20px 60px rgba(30,80,220,0.09),
//             0 60px 100px rgba(30,80,220,0.06);
//           overflow: hidden;
//           position: relative;
//         }

//         /* Panel header */
//         .gcc-panel-header {
//           background: linear-gradient(135deg, #0b1838 0%, #1a3a7a 100%);
//           padding: 1.6rem 2rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .gcc-panel-title {
//           font-family: 'Fraunces', serif;
//           font-size: 1rem;
//           font-weight: 500;
//           color: #ffffff;
//           letter-spacing: 0.02em;
//         }

//         .gcc-panel-dots {
//           display: flex;
//           gap: 6px;
//         }

//         .gcc-panel-dot {
//           width: 9px; height: 9px;
//           border-radius: 50%;
//         }

//         .gcc-panel-dot:nth-child(1) { background: #ff5f56; }
//         .gcc-panel-dot:nth-child(2) { background: #febc2e; }
//         .gcc-panel-dot:nth-child(3) { background: #28c840; }

//         /* Panel rows */
//         .gcc-panel-body { padding: 0; }

//         .gcc-panel-row {
//           display: flex;
//           align-items: center;
//           gap: 1.2rem;
//           padding: 1.2rem 2rem;
//           border-bottom: 1px solid rgba(30,80,220,0.06);
//           transition: background 0.3s ease;
//           cursor: default;
//         }

//         .gcc-panel-row:last-child { border-bottom: none; }

//         .gcc-panel-row:hover {
//           background: #f5f8ff;
//         }

//         .gcc-panel-row-icon {
//           width: 38px; height: 38px;
//           border-radius: 10px;
//           display: flex; align-items: center; justify-content: center;
//           font-size: 1.1rem;
//           flex-shrink: 0;
//           transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1);
//         }

//         .gcc-panel-row:hover .gcc-panel-row-icon {
//           transform: scale(1.15) rotate(-5deg);
//         }

//         .gcc-panel-row-icon.blue   { background: rgba(30,80,220,0.08); }
//         .gcc-panel-row-icon.teal   { background: rgba(0,160,200,0.08); }
//         .gcc-panel-row-icon.green  { background: rgba(20,180,100,0.08); }
//         .gcc-panel-row-icon.amber  { background: rgba(220,140,0,0.08); }

//         .gcc-panel-row-label {
//           flex: 1;
//           font-size: 0.87rem;
//           font-weight: 600;
//           color: #1a2a4a;
//         }

//         .gcc-panel-row-tag {
//           font-size: 0.6rem;
//           font-weight: 700;
//           letter-spacing: 0.12em;
//           text-transform: uppercase;
//           padding: 3px 9px;
//           border-radius: 100px;
//         }

//         .gcc-panel-row-tag.tag-active {
//           background: rgba(20,180,100,0.1);
//           color: #14b464;
//           border: 1px solid rgba(20,180,100,0.2);
//         }

//         .gcc-panel-row-tag.tag-managed {
//           background: rgba(30,80,220,0.08);
//           color: #1e50dc;
//           border: 1px solid rgba(30,80,220,0.15);
//         }

//         /* Panel footer bar */
//         .gcc-panel-footer {
//           background: linear-gradient(90deg, rgba(30,80,220,0.05), rgba(56,168,245,0.05));
//           border-top: 1px solid rgba(30,80,220,0.08);
//           padding: 1rem 2rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .gcc-panel-footer-text {
//           font-size: 0.72rem;
//           font-weight: 600;
//           color: #1e50dc;
//           letter-spacing: 0.06em;
//         }

//         .gcc-panel-footer-badge {
//           display: flex;
//           align-items: center;
//           gap: 5px;
//           font-size: 0.65rem;
//           font-weight: 700;
//           color: #14b464;
//         }

//         .gcc-panel-footer-badge::before {
//           content: '';
//           width: 6px; height: 6px;
//           background: #14b464;
//           border-radius: 50%;
//           animation: gccPulse 1.5s ease-in-out infinite;
//         }

//         /* Floating badge on panel */
//         .gcc-panel-float-badge {
//           position: absolute;
//           top: -16px; right: 28px;
//           background: linear-gradient(135deg, #1e50dc, #38a8f5);
//           color: white;
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//           padding: 6px 16px;
//           border-radius: 100px;
//           box-shadow: 0 4px 16px rgba(30,80,220,0.35);
//           animation: gccBadgeFloat 3s ease-in-out infinite;
//         }

//         @keyframes gccBadgeFloat {
//           0%,100% { transform: translateY(0); }
//           50%      { transform: translateY(-4px); }
//         }

//         /* ══ CARDS SECTION ══ */
//         .gcc-cards-header {
//           text-align: center;
//           margin-bottom: 3rem;
//         }

//         .gcc-cards-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(1.6rem, 3vw, 2.2rem);
//           font-weight: 700;
//           color: #0b1838;
//           margin-bottom: 0.5rem;
//         }

//         .gcc-cards-title em {
//           font-style: italic;
//           color: #1e50dc;
//         }

//         .gcc-cards-sub {
//           font-size: 0.85rem;
//           color: #7a90b0;
//         }

//         /* ══ CARDS GRID ══ */
//         .gcc-cards-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 1.4rem;
//           margin-bottom: 5rem;
//         }

//         .gcc-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 18px;
//           padding: 2rem 1.8rem;
//           border: 1px solid rgba(30,80,220,0.09);
//           box-shadow:
//             0 2px 8px rgba(30,80,220,0.05),
//             0 10px 30px rgba(30,80,220,0.07);
//           transition: all 0.4s cubic-bezier(0.23,1,0.32,1);
//           overflow: hidden;
//           cursor: default;
//         }

//         /* Animated gradient fill on hover */
//         .gcc-card::before {
//           content: '';
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(135deg, rgba(30,80,220,0.04), rgba(56,168,245,0.04));
//           opacity: 0;
//           transition: opacity 0.4s ease;
//         }

//         .gcc-card:hover::before { opacity: 1; }

//         /* Bottom border reveal */
//         .gcc-card::after {
//           content: '';
//           position: absolute;
//           bottom: 0; left: 0; right: 0;
//           height: 3px;
//           background: linear-gradient(90deg, #1e50dc, #38a8f5);
//           transform: scaleX(0);
//           transform-origin: left;
//           transition: transform 0.45s cubic-bezier(0.34,1.2,0.64,1);
//         }

//         .gcc-card:hover::after { transform: scaleX(1); }

//         .gcc-card:hover {
//           transform: translateY(-8px);
//           border-color: rgba(30,80,220,0.18);
//           box-shadow:
//             0 4px 16px rgba(30,80,220,0.08),
//             0 20px 50px rgba(30,80,220,0.12),
//             0 50px 80px rgba(30,80,220,0.07);
//         }

//         .gcc-card-num {
//           font-family: 'Fraunces', serif;
//           font-size: 2.8rem;
//           font-weight: 700;
//           color: rgba(30,80,220,0.07);
//           line-height: 1;
//           margin-bottom: 0.8rem;
//           transition: color 0.4s ease;
//           user-select: none;
//         }

//         .gcc-card:hover .gcc-card-num {
//           color: rgba(30,80,220,0.12);
//         }

//         .gcc-card-icon {
//           font-size: 1.6rem;
//           margin-bottom: 0.9rem;
//           display: block;
//           transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
//           position: relative;
//           z-index: 2;
//         }

//         .gcc-card:hover .gcc-card-icon {
//           transform: scale(1.2) rotate(-6deg);
//         }

//         .gcc-card-title {
//           font-family: 'Fraunces', serif;
//           font-size: 1.05rem;
//           font-weight: 600;
//           color: #0b1838;
//           margin-bottom: 0.7rem;
//           line-height: 1.3;
//           position: relative;
//           z-index: 2;
//           transition: color 0.3s ease;
//         }

//         .gcc-card:hover .gcc-card-title { color: #1e50dc; }

//         .gcc-card-text {
//           font-size: 0.82rem;
//           color: #6a84a8;
//           line-height: 1.7;
//           position: relative;
//           z-index: 2;
//           transition: color 0.3s ease;
//         }

//         .gcc-card:hover .gcc-card-text { color: #3a5a80; }

//         /* ══ CLOSING BANNER ══ */
//         .gcc-closing {
//           position: relative;
//           background: linear-gradient(135deg, #0b1838 0%, #1a3a7a 60%, #1e50dc 100%);
//           border-radius: 24px;
//           padding: 4rem;
//           overflow: hidden;
//           text-align: center;
//           box-shadow:
//             0 20px 60px rgba(11,24,56,0.25),
//             0 60px 100px rgba(30,80,220,0.15);
//         }

//         /* Sheen sweep */
//         .gcc-closing::before {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 60%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
//           animation: gccSweep 6s ease-in-out infinite;
//         }

//         @keyframes gccSweep {
//           0%   { left: -100%; }
//           60%  { left: 160%; }
//           100% { left: 160%; }
//         }

//         /* Decorative circles */
//         .gcc-closing::after {
//           content: '';
//           position: absolute;
//           width: 400px; height: 400px;
//           border-radius: 50%;
//           border: 1px solid rgba(255,255,255,0.05);
//           top: -150px; right: -100px;
//           animation: gccRotate 30s linear infinite;
//         }

//         @keyframes gccRotate {
//           from { transform: rotate(0deg); }
//           to   { transform: rotate(360deg); }
//         }

//         .gcc-closing-inner {
//           position: relative;
//           z-index: 2;
//         }

//         .gcc-closing-sub {
//           font-size: 0.75rem;
//           font-weight: 700;
//           letter-spacing: 0.22em;
//           text-transform: uppercase;
//           color: rgba(150,190,255,0.7);
//           margin-bottom: 1rem;
//         }

//         .gcc-closing-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(1.8rem, 4vw, 3rem);
//           font-weight: 300;
//           color: #ffffff;
//           line-height: 1.2;
//           margin-bottom: 0.5rem;
//         }

//         .gcc-closing-title strong {
//           font-weight: 700;
//           font-style: italic;
//           display: block;
//           background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .gcc-closing-divider {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 1.5rem;
//           margin: 2.5rem auto;
//           max-width: 600px;
//         }

//         .gcc-closing-divider-line {
//           flex: 1;
//           height: 1px;
//           background: rgba(255,255,255,0.12);
//         }

//         .gcc-closing-bot {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 1.5rem;
//         }

//         .gcc-bot-pill {
//           padding: 0.65rem 1.8rem;
//           border-radius: 100px;
//           font-size: 0.75rem;
//           font-weight: 700;
//           letter-spacing: 0.14em;
//           text-transform: uppercase;
//           transition: all 0.3s ease;
//         }

//         .gcc-bot-pill.active {
//           background: #ffffff;
//           color: #0b1838;
//           box-shadow: 0 4px 20px rgba(255,255,255,0.25);
//         }

//         .gcc-bot-pill.outline {
//           background: transparent;
//           color: rgba(255,255,255,0.6);
//           border: 1px solid rgba(255,255,255,0.2);
//         }

//         .gcc-bot-pill.active:hover {
//           box-shadow: 0 6px 28px rgba(255,255,255,0.35);
//           transform: translateY(-2px);
//         }

//         .gcc-bot-pill.outline:hover {
//           color: rgba(255,255,255,0.9);
//           border-color: rgba(255,255,255,0.4);
//         }

//         .gcc-closing-dot {
//           color: rgba(255,255,255,0.25);
//           font-size: 1.2rem;
//         }

//         /* ══ SCROLL REVEAL ══ */
//         .gcc-reveal {
//           opacity: 1;
//           transform: translateY(0);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .gcc-reveal.gcc-animate {
//           opacity: 0;
//           transform: translateY(28px);
//         }

//         .gcc-reveal.gcc-animate.gcc-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* ══ MOBILE ══ */
//         @media (max-width: 1024px) {
//           .gcc-hero { grid-template-columns: 1fr; gap: 3rem; }
//           .gcc-cards-grid { grid-template-columns: repeat(2, 1fr); }
//         }

//         @media (max-width: 600px) {
//           .gcc-section { padding: 6rem 0 5rem; }
//           .gcc-cards-grid { grid-template-columns: 1fr; }
//           .gcc-closing { padding: 3rem 2rem; }
//           .gcc-closing-bot { flex-direction: column; gap: 1rem; }
//           .gcc-closing-divider { display: none; }
//         }
//       </style>

//       <!-- Background -->
//       <div class="gcc-bg-orb-1"></div>
//       <div class="gcc-bg-orb-2"></div>
//       <div class="gcc-bg-grid"></div>

//       <div class="gcc-container">

//         <!-- ══ HERO SPLIT ══ -->
//         <div class="gcc-hero gcc-reveal">

//           <!-- Left text -->
//           <div class="gcc-hero-left">
//             <div class="gcc-eyebrow">
//               <span class="gcc-eyebrow-dot"></span>
//               About GCC
//             </div>
//             <h2 class="gcc-title">
//               India GCCs.
//               <em>Engineered for Certainty.</em>
//             </h2>
//             <p class="gcc-body-text">
//               India offers <strong>world-class engineering talent</strong>, cost efficiency,
//               and enterprise-scale innovation ecosystems. Thousands of Global Capability Centers operate successfully here.
//             </p>
//             <div class="gcc-text-divider"></div>
//             <p class="gcc-body-text">
//               But unmanaged India introduces <strong>regulatory complexity</strong>, compliance risks,
//               execution delays, and hidden operational costs.
//             </p>
//             <div class="gcc-text-divider"></div>
//             <p class="gcc-body-text">
//               The difference between success and failure in India is not geography —
//               it's <strong>governance.</strong>
//             </p>
//           </div>

//           <!-- Right panel -->
//           <div class="gcc-hero-right">
//             <div class="gcc-panel-float-badge">GCC Control Panel</div>
//             <div class="gcc-visual-panel">
//               <div class="gcc-panel-header">
//                 <span class="gcc-panel-title">India Operations Dashboard</span>
//                 <div class="gcc-panel-dots">
//                   <div class="gcc-panel-dot"></div>
//                   <div class="gcc-panel-dot"></div>
//                   <div class="gcc-panel-dot"></div>
//                 </div>
//               </div>
//               <div class="gcc-panel-body">
//                 <div class="gcc-panel-row">
//                   <div class="gcc-panel-row-icon blue">🏛️</div>
//                   <span class="gcc-panel-row-label">Entity Formation</span>
//                   <span class="gcc-panel-row-tag tag-active">Active</span>
//                 </div>
//                 <div class="gcc-panel-row">
//                   <div class="gcc-panel-row-icon teal">🔐</div>
//                   <span class="gcc-panel-row-label">Compliance Shield</span>
//                   <span class="gcc-panel-row-tag tag-active">Active</span>
//                 </div>
//                 <div class="gcc-panel-row">
//                   <div class="gcc-panel-row-icon green">👥</div>
//                   <span class="gcc-panel-row-label">Talent Pipeline</span>
//                   <span class="gcc-panel-row-tag tag-managed">Managed</span>
//                 </div>
//                 <div class="gcc-panel-row">
//                   <div class="gcc-panel-row-icon amber">📊</div>
//                   <span class="gcc-panel-row-label">PMO Reporting</span>
//                   <span class="gcc-panel-row-tag tag-managed">Managed</span>
//                 </div>
//                 <div class="gcc-panel-row">
//                   <div class="gcc-panel-row-icon blue">🏢</div>
//                   <span class="gcc-panel-row-label">Infrastructure</span>
//                   <span class="gcc-panel-row-tag tag-active">Active</span>
//                 </div>
//               </div>
//               <div class="gcc-panel-footer">
//                 <span class="gcc-panel-footer-text">Fidelitus GCC OS™</span>
//                 <span class="gcc-panel-footer-badge">All Systems Operational</span>
//               </div>
//             </div>
//           </div>

//         </div>

//         <!-- ══ CARDS ══ -->
//         <div class="gcc-cards-header gcc-reveal">
//           <h3 class="gcc-cards-title">What We <em>Deliver</em></h3>
//           <p class="gcc-cards-sub">Four pillars. Zero gaps. Complete ownership.</p>
//         </div>

//         <div class="gcc-cards-grid gcc-reveal">

//           <div class="gcc-card">
//             <div class="gcc-card-num">01</div>
//             <span class="gcc-card-icon">🏛️</span>
//             <div class="gcc-card-title">Entity Formation</div>
//             <p class="gcc-card-text">End-to-end regulatory setup, incorporation, and structured compliance foundation from day one.</p>
//           </div>

//           <div class="gcc-card">
//             <div class="gcc-card-num">02</div>
//             <span class="gcc-card-icon">🖥️</span>
//             <div class="gcc-card-title">Infrastructure Deployment</div>
//             <p class="gcc-card-text">Enterprise-ready IT systems, facilities, cybersecurity, and full operational architecture.</p>
//           </div>

//           <div class="gcc-card">
//             <div class="gcc-card-num">03</div>
//             <span class="gcc-card-icon">⚖️</span>
//             <div class="gcc-card-title">Governance & Compliance</div>
//             <p class="gcc-card-text">Legal oversight, audit frameworks, statutory alignment, and complete risk elimination.</p>
//           </div>

//           <div class="gcc-card">
//             <div class="gcc-card-num">04</div>
//             <span class="gcc-card-icon">🎯</span>
//             <div class="gcc-card-title">Talent & Operations</div>
//             <p class="gcc-card-text">Strategic hiring, onboarding, payroll management, and performance integration at scale.</p>
//           </div>

//         </div>

//         <!-- ══ CLOSING BANNER ══ -->
//         <div class="gcc-closing gcc-reveal">
//           <div class="gcc-closing-inner">
//             <div class="gcc-closing-sub">The Fidelitus Promise</div>
//             <div class="gcc-closing-title">
//               You retain strategic control.
//               <strong>We deliver operational certainty.</strong>
//             </div>
//             <div class="gcc-closing-divider">
//               <div class="gcc-closing-divider-line"></div>
//               <div class="gcc-closing-bot">
//                 <span class="gcc-bot-pill active">Build</span>
//                 <span class="gcc-closing-dot">·</span>
//                 <span class="gcc-bot-pill outline">Operate</span>
//                 <span class="gcc-closing-dot">·</span>
//                 <span class="gcc-bot-pill outline">Transfer</span>
//               </div>
//               <div class="gcc-closing-divider-line"></div>
//             </div>
//           </div>
//         </div>

//       </div>

//       <script>
//         (function() {
//           function initGCC() {
//             const els = document.querySelectorAll('.gcc-reveal');
//             if (!els.length || !('IntersectionObserver' in window)) return;
//             els.forEach(el => el.classList.add('gcc-animate'));
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('gcc-in'), i * 130);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
//             els.forEach(el => obs.observe(el));
//           }
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initGCC);
//           } else {
//             setTimeout(initGCC, 0);
//           }
//         })();
//       </script>

//     </section>
//   `;
// }








//========>>> Old one



// export function renderAboutGCC() {
//   return `
//     <section class="about-gcc-section reveal">

//       <style>

//         .about-gcc-section{
//           position:relative;
//           padding:7rem 0;
//           background:#ffffff;
//           overflow:hidden;
//         }

//         .about-gcc-container{
//           width:90%;
//           max-width:1200px;
//           margin:0 auto;
//         }

//         .about-gcc-eyebrow{
//           text-transform:uppercase;
//           letter-spacing:3px;
//           font-size:0.8rem;
//           color:var(--color-secondary);
//           margin-bottom:1rem;
//           font-weight:600;
//         }

//         .about-gcc-title{
//           font-size:clamp(2rem,4vw,3rem);
//           font-weight:700;
//           line-height:1.2;
//           margin-bottom:1.5rem;
//           color:var(--color-text);
//         }

//         .about-gcc-subtitle{
//           font-size:1.05rem;
//           color:var(--color-text-muted);
//           max-width:720px;
//           line-height:1.7;
//           margin-bottom:3.5rem;
//         }

//         .about-gcc-highlight{
//           color:var(--color-primary);
//           position:relative;
//         }

//         .about-gcc-highlight::after{
//           content:"";
//           position:absolute;
//           left:0;
//           bottom:-6px;
//           width:60%;
//           height:2px;
//           background:var(--color-primary);
//         }

//         /* GRID */

//         .about-gcc-grid{
//           display:grid;
//           grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
//           gap:2rem;
//         }

//         /* CARD */

//         .about-gcc-card{
//           position:relative;
//           padding:2rem;
//           border-radius:16px;
//           background:#ffffff;
//           border:1px solid var(--color-glass-border);
//           transition:all .35s ease;
//           overflow:hidden;
//           box-shadow:0 4px 18px rgba(0,0,0,0.05);
//         }

//         /* Colored accent bar */

//         .about-gcc-card::before{
//           content:"";
//           position:absolute;
//           left:0;
//           top:0;
//           width:4px;
//           height:100%;
//           background:var(--color-primary);
//           transition:.35s;
//         }

//         /* Animated gradient glow */

//         .about-gcc-card::after{
//           content:"";
//           position:absolute;
//           inset:0;
//           background:linear-gradient(120deg, transparent, rgba(37,99,235,0.08), transparent);
//           opacity:0;
//           transition:.35s;
//         }

//         .about-gcc-card:hover{
//           transform:translateY(-8px);
//           box-shadow:0 18px 40px rgba(0,0,0,0.12);
//           border-color:rgba(37,99,235,0.3);
//         }

//         .about-gcc-card:hover::after{
//           opacity:1;
//         }

//         /* CARD TITLE */

//         .about-gcc-card h4{
//           margin-bottom:0.6rem;
//           font-size:1.05rem;
//           font-weight:600;
//           color:var(--color-primary);
//         }

//         /* CARD TEXT */

//         .about-gcc-card p{
//           font-size:0.9rem;
//           color:var(--color-text-muted);
//           line-height:1.6;
//         }

//         /* BOTTOM MESSAGE */

//         .about-gcc-bottom{
//           margin-top:5rem;
//           text-align:center;
//           color:var(--color-text-muted);
//           font-size:1rem;
//         }

//         .about-gcc-bottom strong{
//           font-size:1.5rem;
//           display:block;
//           margin-top:0.6rem;
//           color:var(--color-primary);
//         }

//         .about-gcc-tagline{
//           margin-top:1.8rem;
//           font-weight:600;
//           letter-spacing:3px;
//           font-size:0.85rem;
//           color:var(--color-text-muted);
//         }

//         /* subtle background glow */

//         .about-gcc-section::before{
//           content:"";
//           position:absolute;
//           width:500px;
//           height:500px;
//           background:var(--color-primary);
//           opacity:0.04;
//           filter:blur(120px);
//           border-radius:50%;
//           top:-150px;
//           right:-150px;
//         }

//         /* MOBILE */

//         @media(max-width:768px){

//           .about-gcc-section{
//             padding:5rem 0;
//           }

//           .about-gcc-card{
//             padding:1.6rem;
//           }

//           .about-gcc-subtitle{
//             font-size:0.95rem;
//           }

//         }

//       </style>

//       <div class="about-gcc-container">

//         <div class="about-gcc-eyebrow">ABOUT GCC</div>

//         <h2 class="about-gcc-title">
//           India GCCs. <span class="about-gcc-highlight">Engineered for Certainty.</span>
//         </h2>

//         <p class="about-gcc-subtitle">
//           India offers world-class engineering talent, cost efficiency,
//           and enterprise-scale innovation ecosystems. Thousands of Global Capability Centers operate successfully here.
//           <br><br>
//           But unmanaged India introduces regulatory complexity, compliance risks,
//           execution delays, and hidden operational costs.
//           <br><br>
//           The difference between success and failure in India is not geography —
//           it’s governance.
//         </p>

//         <div class="about-gcc-grid">

//           <div class="about-gcc-card">
//             <h4>Entity Formation</h4>
//             <p>End-to-end regulatory setup, incorporation, and structured compliance foundation.</p>
//           </div>

//           <div class="about-gcc-card">
//             <h4>Infrastructure Deployment</h4>
//             <p>Enterprise-ready IT systems, facilities, cybersecurity, and operational architecture.</p>
//           </div>

//           <div class="about-gcc-card">
//             <h4>Governance & Compliance</h4>
//             <p>Legal oversight, audit frameworks, statutory alignment, and risk elimination.</p>
//           </div>

//           <div class="about-gcc-card">
//             <h4>Talent & Operations</h4>
//             <p>Strategic hiring, onboarding, payroll management, and performance integration.</p>
//           </div>

//         </div>

//         <div class="about-gcc-bottom">
//           You retain strategic control.
//           <strong>We deliver operational certainty.</strong>
//           <div class="about-gcc-tagline">
//             BUILD • OPERATE • TRANSFER
//           </div>
//         </div>

//       </div>

//     </section>
//   `;
// }


//======>> Old 2


// export function renderAboutGCC() {
//   return `
//     <section class="about-gcc-section reveal">

//       <style>
//         .about-gcc-section {
//           position: relative;
//           padding: 9rem 0;
//           overflow: hidden;
//         }

//         .about-gcc-container {
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         .about-gcc-eyebrow {
//           text-transform: uppercase;
//           letter-spacing: 3px;
//           font-size: 0.8rem;
//           color: var(--color-secondary);
//           margin-bottom: 1rem;
//         }

//         .about-gcc-title {
//           font-size: clamp(2.5rem, 5vw, 3.5rem);
//           font-weight: 700;
//           line-height: 1.2;
//           margin-bottom: 1.5rem;
//         }

//         .about-gcc-subtitle {
//           font-size: 1.2rem;
//           color: var(--color-text-muted);
//           max-width: 750px;
//           line-height: 1.8;
//           margin-bottom: 4rem;
//         }

//         .about-gcc-highlight {
//           color: var(--color-primary);
//           position: relative;
//         }

//         .about-gcc-highlight::after {
//           content: "";
//           position: absolute;
//           left: 0;
//           bottom: -6px;
//           width: 60%;
//           height: 2px;
//           background: var(--color-primary);
//         }

//         .about-gcc-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
//           gap: 2rem;
//         }

//         .about-gcc-card {
//           background: linear-gradient(
//             145deg,
//             rgba(255,255,255,0.04),
//             rgba(255,255,255,0.02)
//           );
//           border: 1px solid var(--color-glass-border);
//           border-radius: 16px;
//           padding: 2rem;
//           transition: all 0.4s ease;
//           backdrop-filter: blur(12px);
//         }

//         .about-gcc-card:hover {
//           transform: translateY(-8px);
//           border-color: var(--color-primary);
//           box-shadow: 0 10px 40px rgba(0,0,0,0.3);
//         }

//         .about-gcc-card h4 {
//           margin-bottom: 0.8rem;
//           color: white;
//           font-size: 1rem;
//         }

//         .about-gcc-card p {
//           font-size: 0.9rem;
//           color: var(--color-text-muted);
//           line-height: 1.6;
//         }

//         .about-gcc-bottom {
//           margin-top: 6rem;
//           text-align: center;
//         }

//         .about-gcc-bottom strong {
//           font-size: 1.6rem;
//           display: block;
//           margin-top: 1rem;
//           color: var(--color-secondary);
//         }

//         .about-gcc-tagline {
//           margin-top: 2rem;
//           font-weight: 600;
//           letter-spacing: 4px;
//           font-size: 0.9rem;
//           opacity: 0.8;
//         }

//         /* subtle animated glow */
//         .about-gcc-section::before {
//           content: "";
//           position: absolute;
//           width: 600px;
//           height: 600px;
//           background: var(--color-primary);
//           opacity: 0.05;
//           filter: blur(140px);
//           border-radius: 50%;
//           top: -200px;
//           right: -200px;
//           z-index: -1;
//         }
//       </style>

//       <div class="about-gcc-container">

//         <div class="about-gcc-eyebrow">ABOUT GCC</div>

//         <h2 class="about-gcc-title">
//           India GCCs. <span class="about-gcc-highlight">Engineered for Certainty.</span>
//         </h2>

//         <p class="about-gcc-subtitle">
//           India offers world-class engineering talent, cost efficiency,
//           and enterprise-scale innovation ecosystems. Thousands of Global Capability Centers operate successfully here.
//           <br><br>
//           But unmanaged India introduces regulatory complexity, compliance risks,
//           execution delays, and hidden operational costs.
//           <br><br>
//           The difference between success and failure in India is not geography —
//           it’s governance.
//         </p>

//         <div class="about-gcc-grid">

//           <div class="about-gcc-card">
//             <h4>Entity Formation</h4>
//             <p>End-to-end regulatory setup, incorporation, and structured compliance foundation.</p>
//           </div>

//           <div class="about-gcc-card">
//             <h4>Infrastructure Deployment</h4>
//             <p>Enterprise-ready IT systems, facilities, cybersecurity, and operational architecture.</p>
//           </div>

//           <div class="about-gcc-card">
//             <h4>Governance & Compliance</h4>
//             <p>Legal oversight, audit frameworks, statutory alignment, and risk elimination.</p>
//           </div>

//           <div class="about-gcc-card">
//             <h4>Talent & Operations</h4>
//             <p>Strategic hiring, onboarding, payroll management, and performance integration.</p>
//           </div>

//         </div>

//         <div class="about-gcc-bottom">
//           You retain strategic control.
//           <strong>We deliver operational certainty.</strong>
//           <div class="about-gcc-tagline">
//             BUILD • OPERATE • TRANSFER
//           </div>
//         </div>

//       </div>

//     </section>
//   `;
// }

