export function renderPlaybook() {
  return `
    <section id="playbook" style="
      padding: 9rem 0 8rem;
      background: linear-gradient(160deg, #f0f7ff 0%, #f8faff 50%, #eef4fb 100%);
      position: relative;
      overflow: hidden;
      font-family: 'Manrope', sans-serif;
    ">

      <!-- Background effects -->
      <div style="
        position: absolute; inset: 0;
        background-image:
          linear-gradient(rgba(30,80,220,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(30,80,220,0.025) 1px, transparent 1px);
        background-size: 60px 60px;
        pointer-events: none; z-index: 0;
      "></div>
      <div style="
        position: absolute;
        width: 600px; height: 500px;
        background: radial-gradient(ellipse, rgba(30,80,220,0.07) 0%, transparent 70%);
        top: -150px; right: -100px;
        border-radius: 50%; filter: blur(80px);
        pointer-events: none; z-index: 0;
      "></div>
      <div style="
        position: absolute;
        width: 400px; height: 400px;
        background: radial-gradient(ellipse, rgba(0,160,220,0.05) 0%, transparent 70%);
        bottom: -100px; left: -80px;
        border-radius: 50%; filter: blur(70px);
        pointer-events: none; z-index: 0;
      "></div>

      <style>
        /* ══ HEADER ══ */
        #playbook .pb-eyebrow {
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
          margin-bottom: 1.2rem;
        }

        #playbook .pb-eyebrow-dot {
          width: 5px; height: 5px;
          background: #1e50dc;
          border-radius: 50%;
          animation: pbDotPulse 2s ease-in-out infinite;
        }

        @keyframes pbDotPulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.8); opacity: 0.35; }
        }

        #playbook .pb-main-title {
          font-size: clamp(2.2rem, 4vw, 3.4rem);
          font-weight: 700;
          color: #0b1838;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 0.6rem;
        }

        #playbook .pb-main-title em {
          font-style: italic;
          font-weight: 400;
          color: #1e50dc;
        }

        #playbook .pb-subtitle {
          font-size: 0.9rem;
          color: #6a86a8;
          margin-bottom: 3rem;
        }

        /* ══ CARD ══ */
        #playbook .glass-card {
          background: #ffffff !important;
          border: 1px solid rgba(30,80,220,0.1) !important;
          border-radius: 24px !important;
          box-shadow:
            0 4px 16px rgba(30,80,220,0.06),
            0 20px 60px rgba(30,80,220,0.09),
            0 60px 100px rgba(30,80,220,0.05) !important;
          backdrop-filter: none !important;
          overflow: hidden;
        }

        /* ══ TAB BAR ══ */
        #playbook .tab-bar {
          display: flex;
          background: #f5f8ff;
          border-bottom: 1px solid rgba(30,80,220,0.08);
        }

        #playbook .tab-btn {
          flex: 1;
          padding: 1.3rem 1rem !important;
          background: transparent !important;
          border: none !important;
          border-bottom: none !important;
          color: #9ab0cc !important;
          cursor: pointer;
          font-family: 'Manrope', sans-serif;
          font-size: 0.82rem !important;
          font-weight: 600;
          letter-spacing: 0.01em;
          transition: color 0.25s ease, background 0.25s ease;
          position: relative;
          text-align: center;
        }

        #playbook .tab-btn:hover {
          color: #3a6aaa !important;
          background: rgba(30,80,220,0.03) !important;
        }

        #playbook .tab-btn.active {
          color: #1e50dc !important;
          background: rgba(30,80,220,0.04) !important;
          font-weight: 700;
        }

        /* Active underline */
        #playbook .tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #1e50dc, #38a8f5);
          border-radius: 3px 3px 0 0;
        }

        /* ══ TAB CONTENT AREA ══ */
        #playbook .tab-content-wrap {
          padding: 2.8rem 3rem;
        }

        /* ══ PANEL TITLE ══ */
        #playbook .tab-content h3 {
          font-size: 1.4rem !important;
          font-weight: 600 !important;
          color: #0b1838 !important;
          margin-bottom: 1.6rem !important;
          padding-bottom: 1.2rem;
          border-bottom: 1px solid rgba(30,80,220,0.07);
          line-height: 1.3;
        }

        /* ══ LIST ══ */
        #playbook .tab-content ul {
          list-style: none !important;
          padding: 0 !important;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        #playbook .tab-content ul li {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 0.95rem 0.8rem;
          border-bottom: 1px solid rgba(30,80,220,0.05);
          border-radius: 8px;
          font-size: 0.9rem !important;
          color: #4a6a8a !important;
          line-height: 1.6 !important;
          transition: background 0.25s ease, padding-left 0.25s ease;
          cursor: default;
        }

        #playbook .tab-content ul li:last-child {
          border-bottom: none;
        }

        #playbook .tab-content ul li:hover {
          background: rgba(30,80,220,0.03);
          padding-left: 1.2rem;
        }

        #playbook .tab-content ul li strong {
          color: #0b1838 !important;
          font-weight: 600;
        }

        /* ══ CARD FOOTER ══ */
        #playbook .pb-card-footer {
          padding: 1.1rem 3rem 1.4rem;
          background: linear-gradient(90deg, rgba(30,80,220,0.03), rgba(56,168,245,0.02));
          border-top: 1px solid rgba(30,80,220,0.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        #playbook .pb-footer-status {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 0.74rem;
          font-weight: 600;
          color: #6a86a8;
        }

        #playbook .pb-footer-live {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #14b464;
          animation: pbDotPulse 2s ease-in-out infinite;
        }

        /* ══ DOWNLOAD BUTTON ══ */
        #playbook .btn.btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 0.95rem 2.4rem !important;
          background: linear-gradient(135deg, #1e50dc, #38a8f5) !important;
          color: #ffffff !important;
          border-radius: 100px !important;
          font-size: 0.8rem !important;
          font-weight: 700 !important;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 6px 24px rgba(30,80,220,0.28);
          transition: transform 0.3s cubic-bezier(0.34,1.2,0.64,1), box-shadow 0.3s ease;
          border: none !important;
          position: relative;
          overflow: hidden;
        }

        #playbook .btn.btn-primary::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          transition: left 0.5s ease;
        }

        #playbook .btn.btn-primary:hover::before { left: 160%; }

        #playbook .btn.btn-primary:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 10px 32px rgba(30,80,220,0.4);
        }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 768px) {
          #playbook .tab-content-wrap { padding: 2rem 1.6rem; }
          #playbook .pb-card-footer { padding: 1rem 1.6rem; }
          #playbook .tab-btn { font-size: 0.72rem !important; padding: 1.1rem 0.4rem !important; }
        }
      </style>

      <div class="container" style="position: relative; z-index: 2;">

        <!-- Header -->
        <div class="reveal" style="text-align: center; margin-bottom: 3.5rem;">
          <div class="pb-eyebrow">
            <span class="pb-eyebrow-dot"></span>
            90-Day Implementation
          </div>
          <h2 class="pb-main-title">
            The 90-Day <em>War Plan</em>
          </h2>
          <p class="pb-subtitle">
            Click to explore your "Day 0" to "Go-Live" journey.
          </p>
        </div>

        <!-- Card -->
        <div class="glass-card reveal" style="max-width: 900px; margin: 0 auto; overflow: hidden;">

          <!-- Tab bar -->
          <div class="tab-bar">
            <button class="tab-btn active" onclick="openTab(event, 'phase1')">
              Weeks 1–4: Establish
            </button>
            <button class="tab-btn" onclick="openTab(event, 'phase2')">
              Weeks 5–8: Build
            </button>
            <button class="tab-btn" onclick="openTab(event, 'phase3')">
              Weeks 9–12: Launch
            </button>
          </div>

          <!-- Content wrap -->
          <div class="tab-content-wrap">

            <div id="phase1" class="tab-content" style="display: block;">
              <h3>Foundation & Legal Shield</h3>
              <ul>
                <li>✓ <strong>Week 1:</strong> Legal Incorporation & "Prime" MSA Signing.</li>
                <li>✓ <strong>Week 2:</strong> Bank Accounts & Cost Centre Setup.</li>
                <li>✓ <strong>Week 3:</strong> Vendor Empanelment (Big 4 Audit, Legal).</li>
                <li>✓ <strong>Week 4:</strong> Regulatory Licenses (CLRA, GST).</li>
              </ul>
            </div>

            <div id="phase2" class="tab-content" style="display: none;">
              <h3>Digital & Physical Construction</h3>
              <ul>
                <li>✓ <strong>Week 5:</strong> IT Infrastructure & Server Room Handover.</li>
                <li>✓ <strong>Week 6:</strong> "Ghost Hiring" — HR Labs releases first offers.</li>
                <li>✓ <strong>Week 7:</strong> Dashboard Setup (Compliance Portal).</li>
                <li>✓ <strong>Week 8:</strong> Interior Fit-out Completion & Snag List.</li>
              </ul>
            </div>

            <div id="phase3" class="tab-content" style="display: none;">
              <h3>Go-Live & Stabilization</h3>
              <ul>
                <li>✓ <strong>Week 9:</strong> Employee Induction (Day 1 Kits).</li>
                <li>✓ <strong>Week 10:</strong> First Payroll Cycle Test.</li>
                <li>✓ <strong>Week 11:</strong> "One Invoice" Generation.</li>
                <li>✓ <strong>Week 12:</strong> Handover to Operations (Steady State).</li>
              </ul>
            </div>

          </div>
        </div>

        <!-- Download -->
        <div style="text-align: center; margin-top: 3rem;">
          <a href="/GCC_Implementation_Playbook_FULL.pdf"
             download
             class="btn btn-primary">
            ⬇ &nbsp;Download Full Playbook
          </a>
        </div>

      </div>
    </section>
  `;
}







//==>> Old 

// export function renderPlaybook() {
//   return `
//     <section id="playbook" class="pb-section">
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,400&family=Manrope:wght@300;400;500;600;700&display=swap');

//         .pb-section {
//           position: relative;
//           padding: 9rem 0 8rem;
//           background: linear-gradient(160deg, #f0f7ff 0%, #f8faff 50%, #eef4fb 100%);
//           font-family: 'Manrope', sans-serif;
//           overflow: hidden;
//         }

//         .pb-orb-1 {
//           position: absolute;
//           width: 650px; height: 550px;
//           background: radial-gradient(ellipse, rgba(30,80,220,0.07) 0%, transparent 70%);
//           top: -180px; right: -120px;
//           border-radius: 50%;
//           filter: blur(70px);
//           pointer-events: none;
//           animation: pbOrb1 22s ease-in-out infinite alternate;
//         }

//         .pb-orb-2 {
//           position: absolute;
//           width: 500px; height: 400px;
//           background: radial-gradient(ellipse, rgba(0,160,220,0.05) 0%, transparent 70%);
//           bottom: -80px; left: -80px;
//           border-radius: 50%;
//           filter: blur(70px);
//           pointer-events: none;
//           animation: pbOrb2 28s ease-in-out infinite alternate;
//         }

//         @keyframes pbOrb1 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(-50px,60px) scale(1.1); }
//         }

//         @keyframes pbOrb2 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(60px,-40px) scale(1.08); }
//         }

//         .pb-bg-grid {
//           position: absolute;
//           inset: 0;
//           background-image:
//             linear-gradient(rgba(30,80,220,0.025) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(30,80,220,0.025) 1px, transparent 1px);
//           background-size: 60px 60px;
//           pointer-events: none;
//         }

//         /* ══ CONTAINER ══ */
//         .pb-container {
//           position: relative;
//           z-index: 2;
//           width: 90%;
//           max-width: 960px;
//           margin: 0 auto;
//         }

//         /* ══ HEADER ══ */
//         .pb-header {
//           text-align: center;
//           margin-bottom: 4rem;
//         }

//         .pb-eyebrow {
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

//         .pb-eyebrow-dot {
//           width: 5px; height: 5px;
//           background: #1e50dc;
//           border-radius: 50%;
//           animation: pbPulse 2s ease-in-out infinite;
//         }

//         @keyframes pbPulse {
//           0%,100% { transform: scale(1); opacity: 1; }
//           50%      { transform: scale(1.8); opacity: 0.35; }
//         }

//         .pb-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(2.2rem, 4vw, 3.4rem);
//           font-weight: 700;
//           color: #0b1838;
//           line-height: 1.1;
//           letter-spacing: -0.02em;
//           margin-bottom: 0.8rem;
//         }

//         .pb-title em {
//           font-style: italic;
//           font-weight: 400;
//           color: #1e50dc;
//         }

//         .pb-subtitle {
//           font-size: 0.9rem;
//           color: #6a86a8;
//           line-height: 1.6;
//         }

//         /* ══ CARD ══ */
//         .pb-card {
//           background: #ffffff;
//           border-radius: 24px;
//           border: 1px solid rgba(30,80,220,0.1);
//           box-shadow:
//             0 4px 16px rgba(30,80,220,0.06),
//             0 20px 60px rgba(30,80,220,0.09),
//             0 60px 100px rgba(30,80,220,0.05);
//           overflow: hidden;
//           margin-bottom: 2.5rem;
//         }

//         /* ══ TAB BAR ══ */
//         .pb-tabs {
//           display: flex;
//           background: #f5f8ff;
//           border-bottom: 1px solid rgba(30,80,220,0.08);
//           position: relative;
//         }

//         .pb-tab-indicator {
//           position: absolute;
//           bottom: 0;
//           height: 3px;
//           background: linear-gradient(90deg, #1e50dc, #38a8f5);
//           border-radius: 3px 3px 0 0;
//           transition: left 0.35s cubic-bezier(0.4,0,0.2,1),
//                       width 0.35s cubic-bezier(0.4,0,0.2,1);
//           z-index: 2;
//         }

//         .pb-tab {
//           flex: 1;
//           padding: 1.3rem 1rem;
//           background: transparent;
//           border: none;
//           cursor: pointer;
//           font-family: 'Manrope', sans-serif;
//           font-size: 0.82rem;
//           font-weight: 600;
//           color: #9ab0cc;
//           letter-spacing: 0.01em;
//           transition: color 0.25s ease, background 0.25s ease;
//           text-align: center;
//           position: relative;
//           z-index: 1;
//         }

//         .pb-tab:hover {
//           color: #3a6aaa;
//           background: rgba(30,80,220,0.03);
//         }

//         .pb-tab.pb-active {
//           color: #1e50dc;
//           background: rgba(30,80,220,0.04);
//           font-weight: 700;
//         }

//         /* ══ PANEL ══ */
//         .pb-panel {
//           display: none;
//           padding: 2.8rem 3rem;
//           animation: pbFadeIn 0.35s ease forwards;
//         }

//         .pb-panel.pb-panel-active {
//           display: block;
//         }

//         @keyframes pbFadeIn {
//           from { opacity: 0; transform: translateY(10px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }

//         /* ══ PANEL TITLE ══ */
//         .pb-panel-title {
//           font-family: 'Fraunces', serif;
//           font-size: 1.5rem;
//           font-weight: 600;
//           color: #0b1838;
//           margin-bottom: 1.8rem;
//           padding-bottom: 1.2rem;
//           border-bottom: 1px solid rgba(30,80,220,0.08);
//           line-height: 1.3;
//         }

//         .pb-panel-title em {
//           font-style: italic;
//           font-weight: 400;
//           color: #1e50dc;
//         }

//         /* ══ WEEK LIST ══ */
//         .pb-week-list {
//           list-style: none;
//           padding: 0; margin: 0;
//           display: flex;
//           flex-direction: column;
//           gap: 0;
//         }

//         .pb-week-item {
//           display: flex;
//           align-items: flex-start;
//           gap: 1rem;
//           padding: 1rem 0.8rem;
//           border-bottom: 1px solid rgba(30,80,220,0.05);
//           border-radius: 8px;
//           transition: background 0.25s ease, padding-left 0.25s ease;
//           cursor: default;
//         }

//         .pb-week-item:last-child { border-bottom: none; }

//         .pb-week-item:hover {
//           background: rgba(30,80,220,0.03);
//           padding-left: 1.3rem;
//         }

//         .pb-week-check {
//           flex-shrink: 0;
//           width: 20px; height: 20px;
//           border-radius: 50%;
//           background: rgba(20,180,100,0.1);
//           border: 1px solid rgba(20,180,100,0.25);
//           display: flex; align-items: center; justify-content: center;
//           font-size: 0.58rem;
//           color: #14b464;
//           font-weight: 700;
//           margin-top: 2px;
//           flex-shrink: 0;
//           transition: transform 0.3s ease, background 0.3s ease;
//         }

//         .pb-week-item:hover .pb-week-check {
//           background: rgba(20,180,100,0.18);
//           transform: scale(1.1);
//         }

//         .pb-week-badge {
//           flex-shrink: 0;
//           padding: 2px 10px;
//           background: rgba(30,80,220,0.07);
//           border: 1px solid rgba(30,80,220,0.13);
//           border-radius: 100px;
//           font-size: 0.62rem;
//           font-weight: 700;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//           color: #1e50dc;
//           white-space: nowrap;
//           margin-top: 2px;
//           transition: background 0.25s ease, border-color 0.25s ease;
//         }

//         .pb-week-item:hover .pb-week-badge {
//           background: rgba(30,80,220,0.12);
//           border-color: rgba(30,80,220,0.25);
//         }

//         .pb-week-text {
//           font-size: 0.9rem;
//           color: #4a6a8a;
//           line-height: 1.6;
//           transition: color 0.25s ease;
//         }

//         .pb-week-item:hover .pb-week-text { color: #1e3a5a; }

//         .pb-week-text strong {
//           color: #0b1838;
//           font-weight: 600;
//         }

//         /* ══ CARD FOOTER ══ */
//         .pb-card-footer {
//           padding: 1.1rem 3rem 1.4rem;
//           background: linear-gradient(90deg, rgba(30,80,220,0.03), rgba(56,168,245,0.02));
//           border-top: 1px solid rgba(30,80,220,0.07);
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 1rem;
//           flex-wrap: wrap;
//         }

//         .pb-footer-status {
//           display: flex;
//           align-items: center;
//           gap: 7px;
//           font-size: 0.74rem;
//           font-weight: 600;
//           color: #6a86a8;
//         }

//         .pb-footer-dot {
//           width: 6px; height: 6px;
//           border-radius: 50%;
//           background: #14b464;
//           animation: pbPulse 2s ease-in-out infinite;
//         }

//         .pb-progress-wrap {
//           flex: 1;
//           max-width: 180px;
//           height: 4px;
//           background: rgba(30,80,220,0.08);
//           border-radius: 4px;
//           overflow: hidden;
//         }

//         .pb-progress-fill {
//           height: 100%;
//           background: linear-gradient(90deg, #1e50dc, #38a8f5);
//           border-radius: 4px;
//           transition: width 0.7s cubic-bezier(0.4,0,0.2,1);
//         }

//         /* ══ DOWNLOAD ══ */
//         .pb-download-wrap {
//           text-align: center;
//         }

//         .pb-download-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 9px;
//           padding: 0.95rem 2.4rem;
//           background: linear-gradient(135deg, #1e50dc, #38a8f5);
//           color: #ffffff;
//           border-radius: 100px;
//           font-family: 'Manrope', sans-serif;
//           font-size: 0.8rem;
//           font-weight: 700;
//           letter-spacing: 0.08em;
//           text-transform: uppercase;
//           text-decoration: none;
//           box-shadow: 0 6px 24px rgba(30,80,220,0.28);
//           transition: transform 0.3s cubic-bezier(0.34,1.2,0.64,1),
//                       box-shadow 0.3s ease;
//           position: relative;
//           overflow: hidden;
//         }

//         .pb-download-btn::before {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 60%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
//           transition: left 0.5s ease;
//         }

//         .pb-download-btn:hover::before { left: 160%; }

//         .pb-download-btn:hover {
//           transform: translateY(-3px) scale(1.02);
//           box-shadow: 0 10px 32px rgba(30,80,220,0.4);
//         }

//         /* ══ SCROLL REVEAL ══ */
//         .pb-reveal {
//           opacity: 1;
//           transform: translateY(0);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .pb-reveal.pb-animate {
//           opacity: 0;
//           transform: translateY(28px);
//         }

//         .pb-reveal.pb-animate.pb-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* ══ RESPONSIVE ══ */
//         @media (max-width: 768px) {
//           .pb-section { padding: 6rem 0 5rem; }
//           .pb-panel { padding: 2rem 1.6rem; }
//           .pb-card-footer { padding: 1rem 1.6rem; }
//           .pb-tab { font-size: 0.72rem; padding: 1.1rem 0.4rem; }
//           .pb-progress-wrap { display: none; }
//         }

//         @media (max-width: 480px) {
//           .pb-tab { font-size: 0.65rem; padding: 1rem 0.3rem; }
//         }
//       </style>

//       <div class="pb-orb-1"></div>
//       <div class="pb-orb-2"></div>
//       <div class="pb-bg-grid"></div>

//       <div class="pb-container">

//         <!-- Header -->
//         <div class="pb-header pb-reveal">
//           <div class="pb-eyebrow">
//             <span class="pb-eyebrow-dot"></span>
//             90-Day Implementation
//           </div>
//           <h2 class="pb-title">The 90-Day <em>War Plan</em></h2>
//           <p class="pb-subtitle">Click to explore your Day 0 to Go-Live journey.</p>
//         </div>

//         <!-- Card -->
//         <div class="pb-card pb-reveal">

//           <!-- Tabs -->
//           <div class="pb-tabs" id="pbTabs">
//             <div class="pb-tab-indicator" id="pbIndicator"></div>
//             <button class="pb-tab pb-active" data-tab="pb-p1" data-progress="33" data-label="Phase 1 of 3 — Foundation & Legal Shield">
//               Weeks 1–4: Establish
//             </button>
//             <button class="pb-tab" data-tab="pb-p2" data-progress="66" data-label="Phase 2 of 3 — Digital & Physical Construction">
//               Weeks 5–8: Build
//             </button>
//             <button class="pb-tab" data-tab="pb-p3" data-progress="100" data-label="Phase 3 of 3 — Go-Live & Stabilization">
//               Weeks 9–12: Launch
//             </button>
//           </div>

//           <!-- Phase 1 -->
//           <div id="pb-p1" class="pb-panel pb-panel-active">
//             <div class="pb-panel-title">Foundation & <em>Legal Shield</em></div>
//             <ul class="pb-week-list">
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 1</span>
//                 <span class="pb-week-text"><strong>Legal Incorporation</strong> & "Prime" MSA Signing.</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 2</span>
//                 <span class="pb-week-text"><strong>Bank Accounts</strong> & Cost Centre Setup.</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 3</span>
//                 <span class="pb-week-text"><strong>Vendor Empanelment</strong> (Big 4 Audit, Legal).</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 4</span>
//                 <span class="pb-week-text"><strong>Regulatory Licenses</strong> (CLRA, GST).</span>
//               </li>
//             </ul>
//           </div>

//           <!-- Phase 2 -->
//           <div id="pb-p2" class="pb-panel">
//             <div class="pb-panel-title">Digital & <em>Physical Construction</em></div>
//             <ul class="pb-week-list">
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 5</span>
//                 <span class="pb-week-text"><strong>IT Infrastructure</strong> & Server Room Handover.</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 6</span>
//                 <span class="pb-week-text"><strong>"Ghost Hiring"</strong> — HR Labs releases first offers.</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 7</span>
//                 <span class="pb-week-text"><strong>Dashboard Setup</strong> (Compliance Portal).</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 8</span>
//                 <span class="pb-week-text"><strong>Interior Fit-out</strong> Completion & Snag List.</span>
//               </li>
//             </ul>
//           </div>

//           <!-- Phase 3 -->
//           <div id="pb-p3" class="pb-panel">
//             <div class="pb-panel-title">Go-Live & <em>Stabilization</em></div>
//             <ul class="pb-week-list">
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 9</span>
//                 <span class="pb-week-text"><strong>Employee Induction</strong> (Day 1 Kits).</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 10</span>
//                 <span class="pb-week-text"><strong>First Payroll</strong> Cycle Test.</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 11</span>
//                 <span class="pb-week-text"><strong>"One Invoice"</strong> Generation.</span>
//               </li>
//               <li class="pb-week-item">
//                 <span class="pb-week-check">✓</span>
//                 <span class="pb-week-badge">Week 12</span>
//                 <span class="pb-week-text"><strong>Handover to Operations</strong> (Steady State).</span>
//               </li>
//             </ul>
//           </div>

//           <!-- Footer -->
//           <div class="pb-card-footer">
//             <div class="pb-footer-status">
//               <span class="pb-footer-dot"></span>
//               <span id="pbLabel">Phase 1 of 3 — Foundation & Legal Shield</span>
//             </div>
//             <div class="pb-progress-wrap">
//               <div class="pb-progress-fill" id="pbFill" style="width:33%"></div>
//             </div>
//           </div>

//         </div>

//         <!-- Download -->
//         <div class="pb-download-wrap pb-reveal">
//           <a href="/GCC_Implementation_Playbook_FULL.pdf" download class="pb-download-btn">
//             ⬇ &nbsp;Download Full Playbook
//           </a>
//         </div>

//       </div>

//       <script>
//         (function() {
//           function init() {
//             const tabs  = document.querySelectorAll('.pb-tab');
//             const ind   = document.getElementById('pbIndicator');
//             const fill  = document.getElementById('pbFill');
//             const label = document.getElementById('pbLabel');

//             function setIndicator(btn) {
//               if (!ind || !btn) return;
//               ind.style.left  = btn.offsetLeft + 'px';
//               ind.style.width = btn.offsetWidth + 'px';
//             }

//             function switchTab(btn) {
//               /* 1. Update tab active state */
//               tabs.forEach(t => t.classList.remove('pb-active'));
//               btn.classList.add('pb-active');
//               setIndicator(btn);

//               /* 2. Hide all panels */
//               document.querySelectorAll('.pb-panel').forEach(p => {
//                 p.classList.remove('pb-panel-active');
//                 p.style.display = 'none';
//               });

//               /* 3. Show target panel — display first, then re-trigger CSS animation */
//               const target = document.getElementById(btn.dataset.tab);
//               if (target) {
//                 target.style.display = 'block';
//                 /* Force reflow so animation re-triggers */
//                 void target.offsetHeight;
//                 target.classList.add('pb-panel-active');
//               }

//               /* 4. Progress + label */
//               if (fill)  fill.style.width = (btn.dataset.progress || '33') + '%';
//               if (label) label.textContent = btn.dataset.label || '';
//             }

//             /* Wire clicks */
//             tabs.forEach(btn => btn.addEventListener('click', () => switchTab(btn)));

//             /* Init indicator + first panel */
//             const activeBtn = document.querySelector('.pb-tab.pb-active');
//             if (activeBtn) {
//               setIndicator(activeBtn);
//               const first = document.getElementById(activeBtn.dataset.tab);
//               if (first) {
//                 first.style.display = 'block';
//                 first.classList.add('pb-panel-active');
//               }
//             }

//             /* Reposition indicator on resize */
//             window.addEventListener('resize', () => {
//               const a = document.querySelector('.pb-tab.pb-active');
//               if (a) setIndicator(a);
//             });

//             /* Scroll reveal */
//             const reveals = document.querySelectorAll('.pb-reveal');
//             if (!('IntersectionObserver' in window)) return;
//             reveals.forEach(el => el.classList.add('pb-animate'));
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('pb-in'), i * 120);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.08 });
//             reveals.forEach(el => obs.observe(el));
//           }

//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', init);
//           } else {
//             setTimeout(init, 0);
//           }
//         })();
//       </script>

//     </section>
//   `;
// }




//========>> OLD ONE

// export function renderPlaybook() {
//   return `
//     <section id="playbook" style="padding: 6rem 0;">
//       <div class="container">
//         <h2 class="reveal" style="font-size: 2.5rem; margin-bottom: 2rem; text-align: center;">
//           The 90-Day War Plan
//         </h2>

//         <p style="text-align: center; color: var(--color-text-muted); margin-bottom: 4rem;">
//           Click to explore your "Day 0" to "Go-Live" journey.
//         </p>

//         <div class="glass-card reveal" style="max-width: 900px; margin: 0 auto; overflow: hidden;">

//           <div style="display: flex; border-bottom: 1px solid var(--color-glass-border); margin-bottom: 2rem;">
//             <button class="tab-btn active" onclick="openTab(event, 'phase1')" 
//               style="flex: 1; padding: 1rem; background: transparent; border: none; color: white; cursor: pointer; border-bottom: 2px solid var(--color-primary);">
//               Weeks 1-4: Establish
//             </button>

//             <button class="tab-btn" onclick="openTab(event, 'phase2')" 
//               style="flex: 1; padding: 1rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer;">
//               Weeks 5-8: Build
//             </button>

//             <button class="tab-btn" onclick="openTab(event, 'phase3')" 
//               style="flex: 1; padding: 1rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer;">
//               Weeks 9-12: Launch
//             </button>
//           </div>

//           <div id="phase1" class="tab-content" style="display: block;">
//             <h3 style="color: var(--color-primary); margin-bottom: 1rem;">Foundation & Legal Shield</h3>
//             <ul style="color: var(--color-text-muted); line-height: 2;">
//               <li>✓ <strong>Week 1:</strong> Legal Incorporation & "Prime" MSA Signing.</li>
//               <li>✓ <strong>Week 2:</strong> Bank Accounts & Cost Centre Setup.</li>
//               <li>✓ <strong>Week 3:</strong> Vendor Empanelment (Big 4 Audit, Legal).</li>
//               <li>✓ <strong>Week 4:</strong> Regulatory Licenses (CLRA, GST).</li>
//             </ul>
//           </div>

//           <div id="phase2" class="tab-content" style="display: none;">
//             <h3 style="color: var(--color-primary); margin-bottom: 1rem;">Digital & Physical Construction</h3>
//             <ul style="color: var(--color-text-muted); line-height: 2;">
//               <li>✓ <strong>Week 5:</strong> IT Infrastructure & Server Room Handover.</li>
//               <li>✓ <strong>Week 6:</strong> "Ghost Hiring" - HR Labs releases first offers.</li>
//               <li>✓ <strong>Week 7:</strong> Dashboard Setup (Compliance Portal).</li>
//               <li>✓ <strong>Week 8:</strong> Interior Fit-out Completion & Snag List.</li>
//             </ul>
//           </div>

//           <div id="phase3" class="tab-content" style="display: none;">
//             <h3 style="color: var(--color-primary); margin-bottom: 1rem;">Go-Live & Stabilization</h3>
//             <ul style="color: var(--color-text-muted); line-height: 2;">
//               <li>✓ <strong>Week 9:</strong> Employee Induction (Day 1 Kits).</li>
//               <li>✓ <strong>Week 10:</strong> First Payroll Cycle Test.</li>
//               <li>✓ <strong>Week 11:</strong> "One Invoice" Generation.</li>
//               <li>✓ <strong>Week 12:</strong> Handover to Operations (Steady State).</li>
//             </ul>
//           </div>

//         </div>

//         <div style="text-align: center; margin-top: 3rem;">
//           <a href="/GCC_Implementation_Playbook_FULL.pdf" 
//              download 
//              class="btn btn-primary">
//              Download Full Playbook
//           </a>
//         </div>

//       </div>
//     </section>
//   `;
// }

