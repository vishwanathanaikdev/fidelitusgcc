export function renderDBOT() {
  return `
    <section id="methodology" class="dbot-section">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600;700&display=swap');

        /* ══ SECTION ══ */
        .dbot-section {
          position: relative;
          padding: 9rem 0 8rem;
          background: #ffffff;
          font-family: 'Manrope', sans-serif;
          overflow: hidden;
        }

        /* ══ BACKGROUND ══ */
        .dbot-bg-orb-1 {
          position: absolute;
          width: 600px; height: 500px;
          background: radial-gradient(ellipse, rgba(30,80,220,0.06) 0%, transparent 70%);
          top: -150px; left: -100px;
          border-radius: 50%;
          filter: blur(70px);
          pointer-events: none;
          animation: dbotOrb1 22s ease-in-out infinite alternate;
        }

        .dbot-bg-orb-2 {
          position: absolute;
          width: 500px; height: 400px;
          background: radial-gradient(ellipse, rgba(0,160,220,0.05) 0%, transparent 70%);
          bottom: -100px; right: -80px;
          border-radius: 50%;
          filter: blur(70px);
          pointer-events: none;
          animation: dbotOrb2 28s ease-in-out infinite alternate;
        }

        @keyframes dbotOrb1 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(80px, 60px) scale(1.12); }
        }

        @keyframes dbotOrb2 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-60px,-50px) scale(1.1); }
        }

        .dbot-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(30,80,220,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,80,220,0.025) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        /* ══ CONTAINER ══ */
        .dbot-container {
          position: relative;
          z-index: 2;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ══ HEADER ══ */
        .dbot-header {
          text-align: center;
          margin-bottom: 5rem;
        }

        .dbot-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #1e50dc;
          background: rgba(30,80,220,0.07);
          border: 1px solid rgba(30,80,220,0.15);
          padding: 5px 16px;
          border-radius: 100px;
          margin-bottom: 1.4rem;
        }

        .dbot-eyebrow-dot {
          width: 5px; height: 5px;
          background: #1e50dc;
          border-radius: 50%;
          animation: dbotPulse 2s ease-in-out infinite;
        }

        @keyframes dbotPulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.8); opacity: 0.35; }
        }

        .dbot-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(2rem, 4vw, 2.2rem);
          font-weight: 700;
          color: #0b1838;
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin-bottom: 1rem;
        }

        .dbot-title em {
          font-style: italic;
          font-weight: 400;
          color: #1e50dc;
        }

        .dbot-subtitle {
          font-size: 0.92rem;
          color: #6a86a8;
          max-width: 520px;
          margin: 0 auto;
          line-height: 1.7;
        }

        /* ══ TIMELINE CONNECTOR ══ */
        .dbot-timeline-wrap {
          position: relative;
          margin-bottom: 4rem;
        }

        /* Horizontal line connecting all cards */
        .dbot-timeline-line {
          position: absolute;
          top: 52px;
          left: 5%;
          right: 5%;
          height: 2px;
          background: linear-gradient(90deg,
            transparent 0%,
            rgba(30,80,220,0.15) 10%,
            rgba(30,80,220,0.25) 50%,
            rgba(30,80,220,0.15) 90%,
            transparent 100%
          );
          z-index: 0;
        }

        /* Animated progress fill */
        .dbot-timeline-progress {
          position: absolute;
          top: 0; left: 0;
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, #1e50dc, #38a8f5);
          border-radius: 2px;
          transition: width 1.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .dbot-timeline-line.dbot-animated .dbot-timeline-progress {
          width: 100%;
        }

        /* ══ CARDS GRID ══ */
        .dbot-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.8rem;
          position: relative;
          z-index: 2;
        }

        /* ══ CARD ══ */
        .dbot-card {
          position: relative;
          background: #ffffff;
          border-radius: 22px;
          padding: 0;
          border: 1px solid rgba(30,80,220,0.1);
          box-shadow:
            0 2px 8px rgba(30,80,220,0.05),
            0 12px 36px rgba(30,80,220,0.07),
            0 40px 80px rgba(30,80,220,0.05);
          transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
          overflow: hidden;
          cursor: default;
        }

        .dbot-card:hover {
          transform: translateY(-12px);
          border-color: rgba(30,80,220,0.2);
          box-shadow:
            0 4px 16px rgba(30,80,220,0.08),
            0 24px 60px rgba(30,80,220,0.13),
            0 60px 100px rgba(30,80,220,0.08);
        }

        /* Top dot connector */
        .dbot-card-dot {
          position: absolute;
          top: -7px; left: 50%;
          transform: translateX(-50%);
          width: 14px; height: 14px;
          background: #ffffff;
          border: 2px solid #1e50dc;
          border-radius: 50%;
          z-index: 3;
          transition: all 0.4s ease;
          box-shadow: 0 0 0 4px rgba(30,80,220,0.1);
        }

        .dbot-card:hover .dbot-card-dot {
          background: #1e50dc;
          box-shadow: 0 0 0 6px rgba(30,80,220,0.15), 0 0 20px rgba(30,80,220,0.4);
          transform: translateX(-50%) scale(1.2);
        }

        /* Gradient header stripe */
        .dbot-card-stripe {
          height: 5px;
          width: 100%;
          background: linear-gradient(90deg, #1e50dc, #38a8f5);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.34, 1.2, 0.64, 1);
        }

        .dbot-card:hover .dbot-card-stripe {
          transform: scaleX(1);
        }

        /* Shimmer sweep */
        .dbot-card::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 50%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent);
          transition: left 0.7s ease;
          z-index: 1;
        }

        .dbot-card:hover::before { left: 160%; }

        /* ══ CARD BODY ══ */
        .dbot-card-body {
          padding: 2.4rem 2.2rem 2rem;
          position: relative;
          z-index: 2;
        }

        /* Phase badge */
        .dbot-phase-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #1e50dc;
          background: rgba(30,80,220,0.07);
          border: 1px solid rgba(30,80,220,0.14);
          padding: 4px 12px;
          border-radius: 100px;
          margin-bottom: 1.4rem;
          transition: all 0.3s ease;
        }

        .dbot-card:hover .dbot-phase-badge {
          background: rgba(30,80,220,0.12);
          border-color: rgba(30,80,220,0.25);
        }

        .dbot-phase-num {
          font-family: 'Fraunces', serif;
          font-size: 0.75rem;
          font-weight: 700;
          color: #1e50dc;
        }

        /* Ghost number */
        .dbot-ghost-num {
          position: absolute;
          top: 1.5rem; right: 2rem;
          font-family: 'Fraunces', serif;
          font-size: 5rem;
          font-weight: 700;
          color: rgba(30,80,220,0.05);
          line-height: 1;
          user-select: none;
          transition: color 0.4s ease;
          pointer-events: none;
        }

        .dbot-card:hover .dbot-ghost-num {
          color: rgba(30,80,220,0.08);
        }

        /* Card title */
        .dbot-card-title {
          font-family: 'Fraunces', serif;
          font-size: 1.6rem;
          font-weight: 600;
          color: #0b1838;
          margin-bottom: 0.3rem;
          line-height: 1.2;
          transition: color 0.3s ease;
        }

        .dbot-card:hover .dbot-card-title { color: #1e50dc; }

        /* Card timeline label */
        .dbot-card-timeline {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.72rem;
          font-weight: 600;
          color: #9ab0cc;
          margin-bottom: 1.6rem;
        }

        .dbot-card-timeline::before {
          content: '';
          width: 16px; height: 1px;
          background: currentColor;
          display: inline-block;
        }

        /* Divider */
        .dbot-card-divider {
          height: 1px;
          background: linear-gradient(90deg, rgba(30,80,220,0.1), transparent);
          margin-bottom: 1.4rem;
        }

        /* List */
        .dbot-list {
          list-style: none;
          padding: 0; margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .dbot-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.8rem;
          font-size: 0.86rem;
          color: #5a7090;
          line-height: 1.5;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .dbot-card:hover .dbot-list li {
          color: #3a5570;
        }

        .dbot-card:hover .dbot-list li:nth-child(1) { transition-delay: 0.05s; transform: translateX(3px); }
        .dbot-card:hover .dbot-list li:nth-child(2) { transition-delay: 0.10s; transform: translateX(3px); }
        .dbot-card:hover .dbot-list li:nth-child(3) { transition-delay: 0.15s; transform: translateX(3px); }

        .dbot-list-icon {
          width: 20px; height: 20px;
          border-radius: 50%;
          background: rgba(30,80,220,0.08);
          border: 1px solid rgba(30,80,220,0.15);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          font-size: 0.6rem;
          color: #1e50dc;
          font-weight: 700;
          margin-top: 1px;
          transition: all 0.3s ease;
        }

        .dbot-card:hover .dbot-list-icon {
          background: rgba(30,80,220,0.14);
          border-color: rgba(30,80,220,0.3);
        }

        /* ══ CARD FOOTER ══ */
        .dbot-card-footer {
          padding: 1.2rem 2.2rem 1.6rem;
          border-top: 1px solid rgba(30,80,220,0.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 2;
        }

        .dbot-card-footer-label {
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #b0c4de;
        }

        .dbot-card-footer-icon {
          width: 30px; height: 30px;
          border-radius: 50%;
          background: rgba(30,80,220,0.06);
          border: 1px solid rgba(30,80,220,0.12);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.9rem;
          transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }

        .dbot-card:hover .dbot-card-footer-icon {
          background: rgba(30,80,220,0.12);
          border-color: rgba(30,80,220,0.25);
          transform: scale(1.15) rotate(-8deg);
        }

        /* ══ BOTTOM BANNER ══ */
        .dbot-banner {
          margin-top: 4rem;
          background: linear-gradient(135deg, #f0f5ff 0%, #e8f0fe 100%);
          border: 1px solid rgba(30,80,220,0.12);
          border-radius: 20px;
          padding: 2.5rem 3rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          position: relative;
          overflow: hidden;
        }

        .dbot-banner::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 4px;
          background: linear-gradient(to bottom, #1e50dc, #38a8f5);
          border-radius: 0 4px 4px 0;
        }

        .dbot-banner-left {}

        .dbot-banner-label {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #1e50dc;
          margin-bottom: 0.4rem;
        }

        .dbot-banner-text {
          font-family: 'Fraunces', serif;
          font-size: clamp(1.2rem, 2vw, 1.6rem);
          font-weight: 600;
          color: #0b1838;
          line-height: 1.3;
        }

        .dbot-banner-text em {
          font-style: italic;
          font-weight: 400;
          color: #1e50dc;
        }

        .dbot-banner-pills {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          flex-shrink: 0;
          flex-wrap: wrap;
        }

        .dbot-banner-pill {
          padding: 0.55rem 1.4rem;
          border-radius: 100px;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: default;
          transition: all 0.3s ease;
        }

        .dbot-banner-pill.filled {
          background: linear-gradient(135deg, #1e50dc, #38a8f5);
          color: #fff;
          box-shadow: 0 4px 14px rgba(30,80,220,0.3);
        }

        .dbot-banner-pill.filled:hover {
          box-shadow: 0 6px 22px rgba(30,80,220,0.45);
          transform: translateY(-2px);
        }

        .dbot-banner-pill.ghost {
          background: transparent;
          color: #1e50dc;
          border: 1px solid rgba(30,80,220,0.25);
        }

        .dbot-banner-pill.ghost:hover {
          background: rgba(30,80,220,0.06);
          border-color: rgba(30,80,220,0.4);
        }

        .dbot-banner-dot {
          color: #b0c4de;
          font-size: 1rem;
        }

        /* ══ SCROLL REVEAL ══ */
        .dbot-reveal {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .dbot-reveal.dbot-animate {
          opacity: 0;
          transform: translateY(30px);
        }

        .dbot-reveal.dbot-animate.dbot-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Card stagger */
        .dbot-card.dbot-animate { opacity: 0; transform: translateY(40px); }
        .dbot-card.dbot-animate.dbot-in { opacity: 1; transform: translateY(0); }
        .dbot-card:nth-child(1) { transition-delay: 0s; }
        .dbot-card:nth-child(2) { transition-delay: 0.15s; }
        .dbot-card:nth-child(3) { transition-delay: 0.3s; }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 900px) {
          .dbot-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .dbot-timeline-line { display: none; }
          .dbot-card-dot { display: none; }
          .dbot-banner {
            flex-direction: column;
            align-items: flex-start;
            padding: 2rem;
          }
          .dbot-banner-pills { width: 100%; justify-content: flex-start; }
        }

        @media (max-width: 600px) {
          .dbot-section { padding: 6rem 0 5rem; }
          .dbot-card-body { padding: 2rem 1.6rem 1.6rem; }
          .dbot-card-footer { padding: 1rem 1.6rem 1.4rem; }
          .dbot-banner-pills { flex-direction: column; align-items: flex-start; }
          .dbot-banner-dot { display: none; }
        }
      </style>

      <!-- Background -->
      <div class="dbot-bg-orb-1"></div>
      <div class="dbot-bg-orb-2"></div>
      <div class="dbot-bg-grid"></div>

      <div class="dbot-container">

        <!-- ══ HEADER ══ -->
        <div class="dbot-header dbot-reveal">
          <div class="dbot-eyebrow">
            <span class="dbot-eyebrow-dot"></span>
            Implementation Methodology
          </div>
          <h2 class="dbot-title">
            The DBOT Model —
            <em>Design, Build, Operate, Transfer</em>
          </h2>
        </div>

        <!-- ══ TIMELINE + CARDS ══ -->
        <div class="dbot-timeline-wrap">

          <!-- Connector line -->
          <div class="dbot-timeline-line" id="dbotLine">
            <div class="dbot-timeline-progress"></div>
          </div>

          <!-- Cards -->
          <div class="dbot-grid">

            <!-- Phase 01 -->
            <div class="dbot-card dbot-reveal">
              <div class="dbot-card-dot"></div>
              <div class="dbot-card-stripe"></div>
              <div class="dbot-card-body">
                <div class="dbot-ghost-num">01</div>
                <div class="dbot-phase-badge">
                  <span class="dbot-phase-num">Phase 01</span>
                </div>
                <div class="dbot-card-title">Establish</div>
                <div class="dbot-card-timeline">The Sprint — Weeks 0–16</div>
                <div class="dbot-card-divider"></div>
                <ul class="dbot-list">
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    Legal Entity Incorporation
                  </li>
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    Infrastructure Design & Build
                  </li>
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    Core Team Recruitment (Ghost Hiring)
                  </li>
                </ul>
              </div>
              <div class="dbot-card-footer">
                <span class="dbot-card-footer-icon">🏗️</span>
              </div>
            </div>

            <!-- Phase 02 -->
            <div class="dbot-card dbot-reveal">
              <div class="dbot-card-dot"></div>
              <div class="dbot-card-stripe"></div>
              <div class="dbot-card-body">
                <div class="dbot-ghost-num">02</div>
                <div class="dbot-phase-badge">
                  <span class="dbot-phase-num">Phase 02</span>
                </div>
                <div class="dbot-card-title">Operate</div>
                <div class="dbot-card-timeline">The Shield — Month 5+</div>
                <div class="dbot-card-divider"></div>
                <ul class="dbot-list">
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    One Invoice (Cost + 18%)
                  </li>
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    Payroll & Ops Management
                  </li>
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    Compliance Dashboard & Audit
                  </li>
                </ul>
              </div>
              <div class="dbot-card-footer">
      
                <span class="dbot-card-footer-icon">⚙️</span>
              </div>
            </div>

            <!-- Phase 03 -->
            <div class="dbot-card dbot-reveal">
              <div class="dbot-card-dot"></div>
              <div class="dbot-card-stripe"></div>
              <div class="dbot-card-body">
                <div class="dbot-ghost-num">03</div>
                <div class="dbot-phase-badge">
                  <span class="dbot-phase-num">Phase 03</span>
                </div>
                <div class="dbot-card-title">Transfer</div>
                <div class="dbot-card-timeline">The Exit — Year 3</div>
                <div class="dbot-card-divider"></div>
                <ul class="dbot-list">
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    Zero Disruption Handoff
                  </li>
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    Asset Valuation & Transfer
                  </li>
                  <li>
                    <span class="dbot-list-icon">✓</span>
                    Employee Re-badging
                  </li>
                </ul>
              </div>
              <div class="dbot-card-footer">
              
                <span class="dbot-card-footer-icon">🤝</span>
              </div>
            </div>

          </div>
        </div>

        <!-- ══ BOTTOM BANNER ══ -->
        <div class="dbot-banner dbot-reveal">
          <div class="dbot-banner-left">
            <div class="dbot-banner-label">Designed from Day One</div>
            <div class="dbot-banner-text">
              Every phase is engineered for <em>clean exit</em> —<br>
              not bolted on as an afterthought.
            </div>
          </div>
          <div class="dbot-banner-pills">
            <span class="dbot-banner-pill filled">Establish</span>
            <span class="dbot-banner-dot">→</span>
            <span class="dbot-banner-pill ghost">Operate</span>
            <span class="dbot-banner-dot">→</span>
            <span class="dbot-banner-pill ghost">Transfer</span>
          </div>
        </div>

      </div>

      <script>
        (function() {
          function initDBOT() {
            const reveals  = document.querySelectorAll('.dbot-reveal');
            const cards    = document.querySelectorAll('.dbot-card');
            const line     = document.getElementById('dbotLine');

            if (!('IntersectionObserver' in window)) return;

            /* ── Scroll reveal ── */
            reveals.forEach(el => el.classList.add('dbot-animate'));

            const revealObs = new IntersectionObserver((entries) => {
              entries.forEach((e, i) => {
                if (e.isIntersecting) {
                  setTimeout(() => e.target.classList.add('dbot-in'), i * 120);
                  revealObs.unobserve(e.target);
                }
              });
            }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

            reveals.forEach(el => revealObs.observe(el));

            /* ── Card stagger ── */
            cards.forEach(el => el.classList.add('dbot-animate'));

            const cardObs = new IntersectionObserver((entries) => {
              entries.forEach((e, i) => {
                if (e.isIntersecting) {
                  const idx = Array.from(cards).indexOf(e.target);
                  setTimeout(() => e.target.classList.add('dbot-in'), idx * 160);
                  cardObs.unobserve(e.target);
                }
              });
            }, { threshold: 0.12 });

            cards.forEach(el => cardObs.observe(el));

            /* ── Timeline line animate ── */
            if (line) {
              const lineObs = new IntersectionObserver((entries) => {
                entries.forEach(e => {
                  if (e.isIntersecting) {
                    setTimeout(() => line.classList.add('dbot-animated'), 300);
                    lineObs.unobserve(e.target);
                  }
                });
              }, { threshold: 0.3 });
              lineObs.observe(line);
            }
          }

          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initDBOT);
          } else {
            setTimeout(initDBOT, 0);
          }
        })();
      </script>

    </section>
  `;
}



//======>> Old black


// export function renderDBOT() {
//     return `
//     <section id="methodology" style="padding: 6rem 0;">
//       <div class="container">
//         <div style="text-align: center; margin-bottom: 4rem;" class="reveal">
//           <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Our Implementation Methodology</h2>
//           <p style="color: var(--color-text-muted);">The DBOT Model: Design, Build, Operate, Transfer</p>
//         </div>

//         <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
          
//           <!-- Phase 1 -->
//           <div class="glass-card reveal">
//             <div style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.2; font-weight: bold;">01</div>
//             <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--color-primary);">Establish</h3>
//             <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">The Sprint (Weeks 0-16)</p>
//             <ul style="list-style: none; color: var(--color-text-muted);">
//               <li style="margin-bottom: 0.5rem;">✓ Legal Entity Incorporation</li>
//               <li style="margin-bottom: 0.5rem;">✓ Infrastructure Design & Build</li>
//               <li style="margin-bottom: 0.5rem;">✓ Core Team Recruitment (Ghost Hiring)</li>
//             </ul>
//           </div>

//           <!-- Phase 2 -->
//           <div class="glass-card reveal">
//             <div style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.2; font-weight: bold;">02</div>
//             <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--color-primary);">Operate</h3>
//             <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">The Shield (Month 5+)</p>
//             <ul style="list-style: none; color: var(--color-text-muted);">
//               <li style="margin-bottom: 0.5rem;">✓ One Invoice (Cost + 18%)</li>
//               <li style="margin-bottom: 0.5rem;">✓ Payroll & Ops Management</li>
//               <li style="margin-bottom: 0.5rem;">✓ Compliance Dashboard & Audit</li>
//             </ul>
//           </div>

//           <!-- Phase 3 -->
//           <div class="glass-card reveal">
//             <div style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.2; font-weight: bold;">03</div>
//             <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--color-primary);">Transfer</h3>
//             <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">The Exit (Year 3)</p>
//             <ul style="list-style: none; color: var(--color-text-muted);">
//               <li style="margin-bottom: 0.5rem;">✓ Zero Disruption Handoff</li>
//               <li style="margin-bottom: 0.5rem;">✓ Asset Valuation & Transfer</li>
//               <li style="margin-bottom: 0.5rem;">✓ Employee Re-badging</li>
//             </ul>
//           </div>

//         </div>
//       </div>
//     </section>
//   `;
// }
