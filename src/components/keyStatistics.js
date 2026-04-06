export function renderKeyStatistics() {
  return `
    <section id="key-stats" class="ks-section">

      <div class="ks-bg-grid"></div>
      <div class="ks-orb ks-orb-1"></div>
      <div class="ks-orb ks-orb-2"></div>

      <div class="container" style="position: relative; z-index: 2;">

        <div class="ks-header">
          <div class="ks-eyebrow">
            <span class="ks-eyebrow-dot"></span>
            Live Performance Data
          </div>
          <h2 class="ks-title">
            Key <span class="ks-title-accent">Statistics</span>
          </h2>
          <p class="ks-subtitle">
            Performance metrics used across all enterprise collateral and investor presentations.
          </p>
        </div>

        <div class="stats-table" id="statsTable">
          ${renderRow("Go-Live Speed",             "60–90 Days",                    "🚀", 0)}
          ${renderRow("TCO Savings",               "30–50% vs US/EU",               "💰", 1)}
          ${renderRow("Management Fee",            "18% (Transparent)",             "📊", 2)}
          ${renderRow("SLA Compliance",            "99.5%",                         "✅", 3)}
          ${renderRow("Corporate Space Delivered", "5M+ Sq.ft",                     "🏢", 4)}
          ${renderRow("Candidates Sourced",        "50,000+",                       "👥", 5)}
          ${renderRow("Group Clients",             "6,000+",                        "🌐", 6)}
          ${renderRow("Transactions Clients",      "700+",                          "🤝", 7)}
          ${renderRow("In-House Employees",        "700+",                          "💼", 8)}
          ${renderRow("India Offices",             "11 Cities + USA (Santa Clara)", "📍", 9)}
        </div>

      </div>

      <style>
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        .ks-section {
          position: relative;
          padding: 7rem 0;
          background: #f7f9ff;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .ks-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px);
          background-size: 48px 48px;
          animation: ksGridDrift 20s linear infinite;
        }

        @keyframes ksGridDrift {
          0%   { transform: translate(0, 0); }
          100% { transform: translate(48px, 48px); }
        }

        .ks-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          animation: ksFloat 8s ease-in-out infinite;
          pointer-events: none;
        }

        .ks-orb-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%);
          top: -100px; left: -150px;
          animation-delay: 0s;
        }

        .ks-orb-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(59,130,246,0.1), transparent 70%);
          bottom: -80px; right: -100px;
          animation-delay: -4s;
        }

        @keyframes ksFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50%       { transform: translateY(-30px) scale(1.05); }
        }

        .ks-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .ks-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #6366f1;
          background: rgba(99,102,241,0.08);
          border: 1px solid rgba(99,102,241,0.2);
          padding: 6px 16px;
          border-radius: 100px;
          margin-bottom: 1.2rem;
          opacity: 0;
          animation: ksFadeUp 0.6s ease forwards 0.2s;
        }

        .ks-eyebrow-dot {
          width: 7px; height: 7px;
          background: #6366f1;
          border-radius: 50%;
          animation: ksPulse 1.5s ease-in-out infinite;
        }

        @keyframes ksPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50%       { transform: scale(1.5); opacity: 0.5; }
        }

        .ks-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.2rem, 5vw, 3.2rem);
          font-weight: 800;
          color: #0c1340;
          margin-bottom: 1rem;
          line-height: 1.1;
          opacity: 0;
          animation: ksFadeUp 0.6s ease forwards 0.4s;
        }

        .ks-title-accent {
          position: relative;
          color: #4f46e5;
          display: inline-block;
        }

        .ks-title-accent::after {
          content: '';
          position: absolute;
          bottom: 2px; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, #6366f1, #3b82f6);
          border-radius: 4px;
          transform: scaleX(0);
          transform-origin: left;
          animation: ksUnderline 0.8s ease forwards 1s;
        }

        @keyframes ksUnderline {
          to { transform: scaleX(1); }
        }

        .ks-subtitle {
          color: #6b7280;
          font-size: 1rem;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.7;
          opacity: 0;
          animation: ksFadeUp 0.6s ease forwards 0.6s;
        }

        .stats-table {
          max-width: 860px;
          margin: 0 auto;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(99,102,241,0.15);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.8) inset,
            0 20px 60px rgba(79,70,229,0.08),
            0 4px 16px rgba(0,0,0,0.04);
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        /* ── KEY FIX: rows visible by default ── */
        .stats-row {
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 1rem;
          padding: 1.3rem 2rem;
          border-bottom: 1px solid rgba(99,102,241,0.08);
          background: transparent;
          position: relative;
          cursor: default;
          opacity: 1;                /* ✅ FIXED: was 0 */
          transform: translateX(0);  /* ✅ FIXED: was -24px */
          transition:
            background 0.3s ease,
            box-shadow 0.3s ease,
            transform 0.3s ease,
            opacity 0.3s ease;
        }

        /* Animate in when JS adds the class */
        .stats-row.ks-animate {
          opacity: 0;
          transform: translateX(-24px);
        }

        .stats-row.ks-animate.ks-visible {
          opacity: 1;
          transform: translateX(0);
        }

        .stats-row:last-child {
          border-bottom: none;
        }

        .stats-row:nth-child(even) {
          background: rgba(248, 250, 255, 0.6);
        }

        .stats-row::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: linear-gradient(to bottom, #6366f1, #3b82f6);
          border-radius: 0 2px 2px 0;
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.4s ease;
        }

        .stats-row:hover::before {
          transform: scaleY(1);
        }

        .stats-row:hover {
          background: rgba(238, 242, 255, 0.9) !important;
          box-shadow: inset 0 0 0 1px rgba(99,102,241,0.12);
          transform: translateX(4px);
        }

        .stats-icon {
          font-size: 1.2rem;
          width: 38px; height: 38px;
          background: rgba(99,102,241,0.07);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.3s ease, background 0.3s ease;
          flex-shrink: 0;
        }

        .stats-row:hover .stats-icon {
          transform: scale(1.15) rotate(-5deg);
          background: rgba(99,102,241,0.14);
        }

        .stats-label {
          color: #374151;
          font-weight: 500;
          font-size: 0.95rem;
          letter-spacing: 0.01em;
        }

        .stats-value {
          text-align: right;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.05rem;
          color: #4f46e5;
          white-space: nowrap;
          transition: color 0.3s ease;
        }

        .stats-row:hover .stats-value {
          color: #3730a3;
        }

        .ks-shimmer {
          position: relative;
          display: inline-block;
          overflow: hidden;
        }

        .ks-shimmer::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(99,102,241,0.2), transparent);
          transform: translateX(-100%);
        }

        .stats-row.ks-visible .ks-shimmer::after {
          animation: ksShimmer 0.9s ease forwards;
        }

        @keyframes ksShimmer {
          to { transform: translateX(200%); }
        }

        @keyframes ksFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .ks-section { padding: 5rem 0; }

          .stats-row {
            grid-template-columns: auto 1fr;
            grid-template-rows: auto auto;
            padding: 1.1rem 1.4rem;
            gap: 0.6rem 0.8rem;
          }

          .stats-icon {
            grid-row: 1 / 3;
            align-self: center;
          }

          .stats-label { grid-column: 2; font-size: 0.9rem; }

          .stats-value {
            grid-column: 2;
            text-align: left;
            font-size: 1rem;
            color: #4338ca;
          }

          .stats-row:hover { transform: translateX(2px); }
        }
      </style>

      <script>
        (function() {
          function initKS() {
            const rows = document.querySelectorAll('#statsTable .stats-row');
            if (!rows.length) return;

            // Add animation class only if IntersectionObserver is supported
            if (!('IntersectionObserver' in window)) return;

            rows.forEach(row => row.classList.add('ks-animate'));

            const observer = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  const row = entry.target;
                  const index = parseInt(row.dataset.index || 0);
                  setTimeout(() => {
                    row.classList.add('ks-visible');
                  }, index * 80);
                  observer.unobserve(row);
                }
              });
            }, { threshold: 0.05 });

            rows.forEach(observer.observe.bind(observer));
          }

          // Run immediately + on DOMContentLoaded as fallback
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initKS);
          } else {
            initKS();
          }
        })();
      </script>

    </section>
  `;
}

function renderRow(label, value, icon, index) {
  return `
    <div class="stats-row" data-index="${index}">
      <div class="stats-icon">${icon}</div>
      <div class="stats-label">${label}</div>
      <div class="stats-value"><span class="ks-shimmer">${value}</span></div>
    </div>
  `;
}







//====> okay

// export function renderKeyStatistics() {
//   return `
//     <section id="key-stats" class="ks-section">

//       <div class="ks-bg-grid"></div>
//       <div class="ks-orb ks-orb-1"></div>
//       <div class="ks-orb ks-orb-2"></div>

//       <div class="container" style="position: relative; z-index: 2;">

//         <div class="ks-header">
//           <div class="ks-eyebrow">
//             <span class="ks-eyebrow-dot"></span>
//             Live Performance Data
//           </div>
//           <h2 class="ks-title">
//             Key <span class="ks-title-accent">Statistics</span>
//           </h2>
//           <p class="ks-subtitle">
//             Performance metrics used across all enterprise collateral and investor presentations.
//           </p>
//         </div>

//         <div class="stats-table" id="statsTable">
//           ${renderRow("Go-Live Speed",            "60–90 Days",                    "🚀")}
//           ${renderRow("TCO Savings",              "30–50% vs US/EU",               "💰")}
//           ${renderRow("Management Fee",           "18% (Transparent)",             "📊")}
//           ${renderRow("SLA Compliance",           "99.5%",                         "✅")}
//           ${renderRow("Corporate Space Delivered","5M+ Sq.ft",                     "🏢")}
//           ${renderRow("Candidates Sourced",       "50,000+",                       "👥")}
//           ${renderRow("Group Clients",            "6,000+",                        "🌐")}
//           ${renderRow("Transactions Clients",     "700+",                          "🤝")}
//           ${renderRow("In-House Employees",       "700+",                          "💼")}
//           ${renderRow("India Offices",            "11 Cities + USA (Santa Clara)", "📍")}
//         </div>

//       </div>

//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

//         .ks-section {
//           position: relative;
//           padding: 7rem 0;
//           background: #f7f9ff;
//           font-family: 'DM Sans', sans-serif;
//           overflow: hidden;
//         }

//         /* ── Animated grid background ── */
//         .ks-bg-grid {
//           position: absolute;
//           inset: 0;
//           background-image:
//             linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px);
//           background-size: 48px 48px;
//           animation: ksGridDrift 20s linear infinite;
//         }

//         @keyframes ksGridDrift {
//           0%   { transform: translate(0, 0); }
//           100% { transform: translate(48px, 48px); }
//         }

//         /* ── Floating orbs ── */
//         .ks-orb {
//           position: absolute;
//           border-radius: 50%;
//           filter: blur(80px);
//           animation: ksFloat 8s ease-in-out infinite;
//           pointer-events: none;
//         }

//         .ks-orb-1 {
//           width: 500px; height: 500px;
//           background: radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%);
//           top: -100px; left: -150px;
//           animation-delay: 0s;
//         }

//         .ks-orb-2 {
//           width: 400px; height: 400px;
//           background: radial-gradient(circle, rgba(59,130,246,0.1), transparent 70%);
//           bottom: -80px; right: -100px;
//           animation-delay: -4s;
//         }

//         @keyframes ksFloat {
//           0%, 100% { transform: translateY(0px) scale(1); }
//           50%       { transform: translateY(-30px) scale(1.05); }
//         }

//         /* ── Header ── */
//         .ks-header {
//           text-align: center;
//           margin-bottom: 4rem;
//         }

//         .ks-eyebrow {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 0.78rem;
//           font-weight: 600;
//           letter-spacing: 0.12em;
//           text-transform: uppercase;
//           color: #6366f1;
//           background: rgba(99,102,241,0.08);
//           border: 1px solid rgba(99,102,241,0.2);
//           padding: 6px 16px;
//           border-radius: 100px;
//           margin-bottom: 1.2rem;
//           opacity: 0;
//           animation: ksFadeUp 0.6s ease forwards 0.2s;
//         }

//         .ks-eyebrow-dot {
//           width: 7px; height: 7px;
//           background: #6366f1;
//           border-radius: 50%;
//           animation: ksPulse 1.5s ease-in-out infinite;
//         }

//         @keyframes ksPulse {
//           0%, 100% { transform: scale(1); opacity: 1; }
//           50%       { transform: scale(1.5); opacity: 0.5; }
//         }

//         .ks-title {
//           font-family: 'Syne', sans-serif;
//           font-size: clamp(2.2rem, 5vw, 3.2rem);
//           font-weight: 800;
//           color: #0c1340;
//           margin-bottom: 1rem;
//           line-height: 1.1;
//           opacity: 0;
//           animation: ksFadeUp 0.6s ease forwards 0.4s;
//         }

//         .ks-title-accent {
//           position: relative;
//           color: #4f46e5;
//           display: inline-block;
//         }

//         .ks-title-accent::after {
//           content: '';
//           position: absolute;
//           bottom: 2px; left: 0; right: 0;
//           height: 4px;
//           background: linear-gradient(90deg, #6366f1, #3b82f6);
//           border-radius: 4px;
//           transform: scaleX(0);
//           transform-origin: left;
//           animation: ksUnderline 0.8s ease forwards 1s;
//         }

//         @keyframes ksUnderline {
//           to { transform: scaleX(1); }
//         }

//         .ks-subtitle {
//           color: #6b7280;
//           font-size: 1rem;
//           max-width: 600px;
//           margin: 0 auto;
//           line-height: 1.7;
//           opacity: 0;
//           animation: ksFadeUp 0.6s ease forwards 0.6s;
//         }

//         /* ── Table ── */
//         .stats-table {
//           max-width: 860px;
//           margin: 0 auto;
//           border-radius: 20px;
//           overflow: hidden;
//           border: 1px solid rgba(99,102,241,0.15);
//           box-shadow:
//             0 0 0 1px rgba(255,255,255,0.8) inset,
//             0 20px 60px rgba(79,70,229,0.08),
//             0 4px 16px rgba(0,0,0,0.04);
//           background: rgba(255,255,255,0.85);
//           backdrop-filter: blur(20px);
//           -webkit-backdrop-filter: blur(20px);
//         }

//         /* ── Rows ── */
//         .stats-row {
//           display: grid;
//           grid-template-columns: auto 1fr auto;
//           align-items: center;
//           gap: 1rem;
//           padding: 1.3rem 2rem;
//           border-bottom: 1px solid rgba(99,102,241,0.08);
//           background: transparent;
//           position: relative;
//           cursor: default;
//           opacity: 0;
//           transform: translateX(-24px);
//           transition:
//             background 0.3s ease,
//             box-shadow 0.3s ease,
//             transform 0.3s ease;
//         }

//         .stats-row.ks-visible {
//           opacity: 1;
//           transform: translateX(0);
//         }

//         .stats-row:last-child {
//           border-bottom: none;
//         }

//         .stats-row:nth-child(even) {
//           background: rgba(248, 250, 255, 0.6);
//         }

//         .stats-row::before {
//           content: '';
//           position: absolute;
//           left: 0; top: 0; bottom: 0;
//           width: 3px;
//           background: linear-gradient(to bottom, #6366f1, #3b82f6);
//           transform: scaleY(0);
//           transform-origin: top;
//           transition: transform 0.4s ease;
//           border-radius: 0 2px 2px 0;
//         }

//         .stats-row:hover::before {
//           transform: scaleY(1);
//         }

//         .stats-row:hover {
//           background: rgba(238, 242, 255, 0.9) !important;
//           box-shadow: inset 0 0 0 1px rgba(99,102,241,0.12);
//           transform: translateX(4px);
//         }

//         /* ── Row parts ── */
//         .stats-icon {
//           font-size: 1.2rem;
//           width: 38px; height: 38px;
//           background: rgba(99,102,241,0.07);
//           border-radius: 10px;
//           display: flex; align-items: center; justify-content: center;
//           transition: transform 0.3s ease, background 0.3s ease;
//           flex-shrink: 0;
//         }

//         .stats-row:hover .stats-icon {
//           transform: scale(1.15) rotate(-5deg);
//           background: rgba(99,102,241,0.14);
//         }

//         .stats-label {
//           color: #374151;
//           font-weight: 500;
//           font-size: 0.95rem;
//           letter-spacing: 0.01em;
//         }

//         .stats-value {
//           text-align: right;
//           font-family: 'Syne', sans-serif;
//           font-weight: 700;
//           font-size: 1.05rem;
//           color: #4f46e5;
//           white-space: nowrap;
//           position: relative;
//           transition: color 0.3s ease;
//         }

//         .stats-row:hover .stats-value {
//           color: #3730a3;
//         }

//         /* ── Counter animation overlay ── */
//         .stats-value .ks-shimmer {
//           position: relative;
//           display: inline-block;
//         }

//         .stats-value .ks-shimmer::after {
//           content: '';
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(90deg, transparent, rgba(99,102,241,0.15), transparent);
//           transform: translateX(-100%);
//           animation: ksShimmer 2s ease forwards;
//           animation-play-state: paused;
//         }

//         .stats-row.ks-visible .stats-value .ks-shimmer::after {
//           animation-play-state: running;
//         }

//         @keyframes ksShimmer {
//           to { transform: translateX(200%); }
//         }

//         /* ── Shared fade-up ── */
//         @keyframes ksFadeUp {
//           from { opacity: 0; transform: translateY(20px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }

//         /* ── Mobile ── */
//         @media (max-width: 768px) {
//           .ks-section { padding: 5rem 0; }

//           .stats-row {
//             grid-template-columns: auto 1fr;
//             grid-template-rows: auto auto;
//             padding: 1.1rem 1.4rem;
//             gap: 0.6rem 0.8rem;
//           }

//           .stats-icon {
//             grid-row: 1 / 3;
//             align-self: center;
//           }

//           .stats-label {
//             grid-column: 2;
//             font-size: 0.9rem;
//           }

//           .stats-value {
//             grid-column: 2;
//             text-align: left;
//             font-size: 1rem;
//             color: #4338ca;
//           }

//           .stats-row:hover {
//             transform: translateX(2px);
//           }
//         }
//       </style>

//       <script>
//         (function() {
//           function initKS() {
//             const rows = document.querySelectorAll('#statsTable .stats-row');
//             if (!rows.length) return;

//             const observer = new IntersectionObserver((entries) => {
//               entries.forEach(entry => {
//                 if (entry.isIntersecting) {
//                   const row = entry.target;
//                   const index = parseInt(row.dataset.index || 0);
//                   setTimeout(() => {
//                     row.style.transition =
//                       'opacity 0.5s ease, transform 0.5s ease, background 0.3s ease, box-shadow 0.3s ease';
//                     row.classList.add('ks-visible');
//                   }, index * 80);
//                   observer.unobserve(row);
//                 }
//               });
//             }, { threshold: 0.1 });

//             rows.forEach((row, i) => {
//               row.dataset.index = i;
//               observer.observe(row);
//             });
//           }

//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initKS);
//           } else {
//             initKS();
//           }
//         })();
//       </script>

//     </section>
//   `;
// }

// function renderRow(label, value, icon) {
//   return `
//     <div class="stats-row">
//       <div class="stats-icon">${icon}</div>
//       <div class="stats-label">${label}</div>
//       <div class="stats-value"><span class="ks-shimmer">${value}</span></div>
//     </div>
//   `;
// }



//======>> Old one black


// export function renderKeyStatistics() {
//     return `
//       <section id="key-stats" style="padding: 6rem 0; background: linear-gradient(to bottom, #0a0a1f, #0f0f2d);">
//         <div class="container">
  
//           <div style="text-align: center; margin-bottom: 4rem;">
//             <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">
//               Key Statistics
//             </h2>
//             <p style="color: var(--color-text-muted); max-width: 700px; margin: 0 auto;">
//               Performance metrics used across all enterprise collateral and investor presentations.
//             </p>
//           </div>
  
//           <div class="stats-table">
  
//             ${renderRow("Go-Live Speed", "60–90 Days")}
//             ${renderRow("TCO Savings", "30–50% vs US/EU")}
//             ${renderRow("Management Fee", "18% (Transparent)")}
//             ${renderRow("SLA Compliance", "99.5%")}
//             ${renderRow("Corporate Space Delivered", "5M+ Sq.ft")}
//             ${renderRow("Candidates Sourced", "50,000+")}
//             ${renderRow("Group Clients", "6,000+")}
//             ${renderRow("Transactions Clients", "700+")}
//             ${renderRow("In-House Employees", "700+")}
//             ${renderRow("India Offices", "11 Cities + USA (Santa Clara)")}
  
//           </div>
  
//         </div>
  
//         <style>
  
//           .stats-table {
//             max-width: 900px;
//             margin: 0 auto;
//             border-radius: 16px;
//             overflow: hidden;
//             border: 1px solid var(--color-glass-border);
//             backdrop-filter: blur(6px);
//           }
  
//           .stats-row {
//             display: grid;
//             grid-template-columns: 1fr 1fr;
//             padding: 1.5rem 2rem;
//             border-bottom: 1px solid var(--color-glass-border);
//             background: rgba(255,255,255,0.03);
//             transition: background 0.3s ease;
//           }
  
//           .stats-row:nth-child(even) {
//             background: rgba(255,255,255,0.05);
//           }
  
//           .stats-row:hover {
//             background: rgba(255,255,255,0.08);
//           }
  
//           .stats-label {
//             color: var(--color-text-muted);
//             font-weight: 500;
//           }
  
//           .stats-value {
//             text-align: right;
//             font-weight: 700;
//             font-size: 1.1rem;
//             color: white;
//           }
  
//           @media (max-width: 768px) {
//             .stats-row {
//               grid-template-columns: 1fr;
//               gap: 0.5rem;
//             }
//             .stats-value {
//               text-align: left;
//             }
//           }
  
//         </style>
  
//       </section>
//     `;
//   }
  
//   function renderRow(label, value) {
//     return `
//       <div class="stats-row">
//         <div class="stats-label">${label}</div>
//         <div class="stats-value">${value}</div>
//       </div>
//     `;
//   }