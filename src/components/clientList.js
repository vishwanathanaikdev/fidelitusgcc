export function renderClientList() {
  return `
    <section class="cp-section">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,400&family=Manrope:wght@300;400;500;600;700&display=swap');

        /* ══ SECTION ══ */
        .cp-section {
          position: relative;
          padding: 9rem 0 8rem;
          background: linear-gradient(160deg, #0b1838 0%, #1a3a7a 55%, #1e50dc 100%);
          font-family: 'Manrope', sans-serif;
          overflow: hidden;
        }

        /* ══ BACKGROUND EFFECTS ══ */
        .cp-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
        }

        .cp-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
          z-index: 0;
        }

        .cp-orb-1 {
          position: absolute;
          width: 700px; height: 600px;
          background: radial-gradient(ellipse, rgba(56,168,245,0.15) 0%, transparent 70%);
          top: -200px; right: -150px;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          animation: cpOrb1 20s ease-in-out infinite alternate;
          z-index: 0;
        }

        .cp-orb-2 {
          position: absolute;
          width: 500px; height: 500px;
          background: radial-gradient(ellipse, rgba(30,80,220,0.2) 0%, transparent 70%);
          bottom: -100px; left: -80px;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          animation: cpOrb2 26s ease-in-out infinite alternate;
          z-index: 0;
        }

        @keyframes cpOrb1 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-60px, 50px) scale(1.1); }
        }

        @keyframes cpOrb2 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(50px,-40px) scale(1.08); }
        }

        /* ══ CONTAINER ══ */
        .cp-container {
          position: relative;
          z-index: 2;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ══ HEADER ══ */
        .cp-header {
          text-align: center;
          margin-bottom: 5.5rem;
        }

        .cp-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #7eb8f7;
          background: rgba(126,184,247,0.1);
          border: 1px solid rgba(126,184,247,0.2);
          padding: 5px 16px;
          border-radius: 100px;
          margin-bottom: 1.4rem;
        }

        .cp-eyebrow-dot {
          width: 5px; height: 5px;
          background: #7eb8f7;
          border-radius: 50%;
          animation: cpPulse 2s ease-in-out infinite;
        }

        @keyframes cpPulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.8); opacity: 0.4; }
        }

        .cp-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 700;
          color: #ffffff;
          line-height: 1.08;
          letter-spacing: -0.02em;
          margin-bottom: 1.4rem;
        }

        .cp-title em {
          font-style: italic;
          font-weight: 300;
          display: block;
          background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .cp-subtext {
          color: rgba(180,210,255,0.65);
          max-width: 680px;
          margin: 0 auto;
          font-size: 0.95rem;
          line-height: 1.75;
          font-weight: 300;
        }

        /* ══ STATS GRID ══ */
        .cp-stats {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px;
          overflow: hidden;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.05) inset,
            0 24px 80px rgba(0,0,0,0.3);
        }

        /* ══ STAT ITEM ══ */
        .cp-stat {
          position: relative;
          padding: 3rem 1.8rem;
          text-align: center;
          transition: background 0.35s ease;
          overflow: hidden;
          cursor: default;
        }

        /* Vertical dividers */
        .cp-stat:not(:last-child)::after {
          content: '';
          position: absolute;
          right: 0; top: 20%; bottom: 20%;
          width: 1px;
          background: linear-gradient(to bottom,
            transparent,
            rgba(255,255,255,0.1),
            transparent);
        }

        /* Top glow line on hover */
        .cp-stat::before {
          content: '';
          position: absolute;
          top: 0; left: 50%;
          width: 0; height: 2px;
          background: linear-gradient(90deg, transparent, #7eb8f7, transparent);
          transform: translateX(-50%);
          transition: width 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }

        .cp-stat:hover::before { width: 70%; }

        .cp-stat:hover {
          background: rgba(255,255,255,0.06);
        }

        /* ══ STAT NUMBER ══ */
        .cp-stat-number {
          font-family: 'Fraunces', serif;
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          font-weight: 700;
          color: #ffffff;
          line-height: 1;
          margin-bottom: 0.6rem;
          background: linear-gradient(135deg, #ffffff 0%, #b8d9ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          transition: all 0.3s ease;
          position: relative;
          z-index: 2;
        }

        .cp-stat:hover .cp-stat-number {
          background: linear-gradient(135deg, #ffffff 0%, #7eb8f7 100%);
          -webkit-background-clip: text;
        }

        /* ══ STAT LABEL ══ */
        .cp-stat-label {
          font-size: 0.72rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(180,210,255,0.55);
          line-height: 1.4;
          transition: color 0.3s ease;
          position: relative;
          z-index: 2;
        }

        .cp-stat:hover .cp-stat-label {
          color: rgba(180,210,255,0.85);
        }

        /* ══ TRUST STRIP ══ */
        .cp-trust {
          margin-top: 3.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2.5rem;
          flex-wrap: wrap;
        }

        .cp-trust-item {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 0.78rem;
          font-weight: 500;
          color: rgba(180,210,255,0.5);
          transition: color 0.3s ease;
        }

        .cp-trust-item:hover { color: rgba(180,210,255,0.85); }

        .cp-trust-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7eb8f7, #38a8f5);
          flex-shrink: 0;
        }

        .cp-trust-divider {
          width: 1px; height: 16px;
          background: rgba(255,255,255,0.1);
        }

        /* ══ SCROLL REVEAL ══ */
        .cp-reveal {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .cp-reveal.cp-animate {
          opacity: 0;
          transform: translateY(28px);
        }

        .cp-reveal.cp-animate.cp-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 900px) {
          .cp-stats {
            grid-template-columns: repeat(3, 1fr);
            border-radius: 18px;
          }

          .cp-stat:nth-child(3)::after { display: none; }
          .cp-stat:nth-child(3),
          .cp-stat:nth-child(4),
          .cp-stat:nth-child(5) {
            border-top: 1px solid rgba(255,255,255,0.07);
          }
        }

        @media (max-width: 600px) {
          .cp-section { padding: 6rem 0 5rem; }
          .cp-stats { grid-template-columns: repeat(2, 1fr); }
          .cp-stat:nth-child(2n)::after { display: none; }
          .cp-stat { padding: 2.2rem 1.2rem; }
          .cp-trust { gap: 1.4rem; }
          .cp-trust-divider { display: none; }
        }
      </style>

      <div class="cp-noise"></div>
      <div class="cp-grid"></div>
      <div class="cp-orb-1"></div>
      <div class="cp-orb-2"></div>

      <div class="cp-container">

        <!-- Header -->
        <div class="cp-header cp-reveal">
          <div class="cp-eyebrow">
            <span class="cp-eyebrow-dot"></span>
            Client Portfolio
          </div>
          <h2 class="cp-title">
            1000+ Enterprise Clients Served
          </h2>
          <p class="cp-subtext">
            A trusted transaction partner for global enterprises, institutional investors,
            technology firms, and Fortune 500 corporations establishing and expanding
            operations across India.
          </p>
        </div>

        <!-- Stats panel -->
        <div class="cp-stats cp-reveal">

          <div class="cp-stat">
            <div class="cp-stat-number">1000+</div>
            <div class="cp-stat-label">Clients Served</div>
          </div>

          <div class="cp-stat">
            <div class="cp-stat-number">700+</div>
            <div class="cp-stat-label">Transactions Executed</div>
          </div>

          <div class="cp-stat">
            <div class="cp-stat-number">5M+ Sq.ft</div>
            <div class="cp-stat-label">Corporate Space Delivered</div>
          </div>

          <div class="cp-stat">
            <div class="cp-stat-number">11 Cities</div>
            <div class="cp-stat-label">Pan-India Presence</div>
          </div>

          <div class="cp-stat">
            <div class="cp-stat-number">99.5%</div>
            <div class="cp-stat-label">SLA Compliance</div>
          </div>

        </div>

        <!-- Trust strip -->
        <div class="cp-trust cp-reveal">
          <div class="cp-trust-item">
            <span class="cp-trust-dot"></span>
            Verified enterprise clients
          </div>
          <div class="cp-trust-divider"></div>
          <div class="cp-trust-item">
            <span class="cp-trust-dot"></span>
            Fortune 500 partners
          </div>
          <div class="cp-trust-divider"></div>
          <div class="cp-trust-item">
            <span class="cp-trust-dot"></span>
            USA presence in Santa Clara
          </div>
          <div class="cp-trust-divider"></div>
          <div class="cp-trust-item">
            <span class="cp-trust-dot"></span>
            700+ in-house professionals
          </div>
        </div>

      </div>

      <script>
        (function() {
          function initCP() {
            const els = document.querySelectorAll('.cp-reveal');
            if (!els.length || !('IntersectionObserver' in window)) return;
            els.forEach(el => el.classList.add('cp-animate'));
            const obs = new IntersectionObserver((entries) => {
              entries.forEach((e, i) => {
                if (e.isIntersecting) {
                  setTimeout(() => e.target.classList.add('cp-in'), i * 130);
                  obs.unobserve(e.target);
                }
              });
            }, { threshold: 0.08 });
            els.forEach(el => obs.observe(el));
          }
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initCP);
          } else {
            setTimeout(initCP, 0);
          }
        })();
      </script>

    </section>
  `;
}








//======>> Old one


// export function renderClientList() {
//   return `
//     <section class="client-portfolio-section reveal">

//       <style>
//         .client-portfolio-section {
//           padding: 8rem 0;
//           background: linear-gradient(to bottom, #0a0a1f, #0f0f2d);
//           position: relative;
//         }

//         .client-container {
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//           text-align: center;
//         }

//         .client-eyebrow {
//           text-transform: uppercase;
//           letter-spacing: 4px;
//           font-size: 0.75rem;
//           color: var(--color-secondary);
//           margin-bottom: 1.5rem;
//         }

//         .client-title {
//           font-size: clamp(2.4rem, 4vw, 3.2rem);
//           font-weight: 700;
//           margin-bottom: 2rem;
//         }

//         .client-title span {
//           color: var(--color-primary);
//         }

//         .client-subtext {
//           color: var(--color-text-muted);
//           max-width: 750px;
//           margin: 0 auto 5rem auto;
//           font-size: 1rem;
//           line-height: 1.6;
//         }

//         /* Horizontal Statistics */
//         .client-stats {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
//           gap: 3rem;
//           align-items: center;
//         }

//         .stat-item {
//           border-left: 1px solid rgba(255,255,255,0.08);
//           padding-left: 2rem;
//         }

//         .stat-item:first-child {
//           border-left: none;
//           padding-left: 0;
//         }

//         .stat-number {
//           font-size: 2.2rem;
//           font-weight: 700;
//           color: white;
//           margin-bottom: 0.5rem;
//         }

//         .stat-label {
//           font-size: 0.85rem;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           color: var(--color-text-muted);
//         }

//         @media(max-width: 768px) {
//           .client-stats {
//             gap: 2rem;
//           }

//           .stat-item {
//             border-left: none;
//             padding-left: 0;
//             border-top: 1px solid rgba(255,255,255,0.08);
//             padding-top: 1.5rem;
//           }

//           .stat-item:first-child {
//             border-top: none;
//             padding-top: 0;
//           }
//         }
//       </style>

//       <div class="client-container">

//         <div class="client-eyebrow">CLIENT PORTFOLIO</div>

//         <h2 class="client-title">
//           <span>1000+</span> Enterprise Clients Served
//         </h2>

//         <p class="client-subtext">
//           A trusted transaction partner for global enterprises, institutional investors, 
//           technology firms, and Fortune 500 corporations establishing and expanding 
//           operations across India.
//         </p>

//         <div class="client-stats">

//           <div class="stat-item">
//             <div class="stat-number">1000+</div>
//             <div class="stat-label">Clients Served</div>
//           </div>

//           <div class="stat-item">
//             <div class="stat-number">700+</div>
//             <div class="stat-label">Transactions Executed</div>
//           </div>

//           <div class="stat-item">
//             <div class="stat-number">5M+ Sq.ft</div>
//             <div class="stat-label">Corporate Space Delivered</div>
//           </div>

//           <div class="stat-item">
//             <div class="stat-number">11 Cities</div>
//             <div class="stat-label">Pan-India Presence</div>
//           </div>

//           <div class="stat-item">
//             <div class="stat-number">99.5%</div>
//             <div class="stat-label">SLA Compliance</div>
//           </div>

//         </div>

//       </div>

//     </section>
//   `;
// }
