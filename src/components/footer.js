export function renderFooter() {
  return `
    <footer class="ft-footer">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,400&family=Manrope:wght@300;400;500;600;700&display=swap');

        /* ══ FOOTER ══ */
        .ft-footer {
          position: relative;
          background: #ffffff;
          border-top: 1px solid rgba(30,80,220,0.1);
          font-family: 'Manrope', sans-serif;
          overflow: hidden;
        }

        /* ══ BACKGROUND ══ */
        .ft-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(30,80,220,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,80,220,0.025) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .ft-bg-orb {
          position: absolute;
          width: 600px; height: 400px;
          background: radial-gradient(ellipse, rgba(30,80,220,0.05) 0%, transparent 70%);
          bottom: -100px; right: -100px;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }

        /* ══ CTA BAND ══ */
        .ft-cta-band {
          position: relative;
          z-index: 2;
          background: linear-gradient(135deg, #0b1838 0%, #1a3a7a 60%, #1e50dc 100%);
          padding: 5rem 0;
          text-align: center;
          overflow: hidden;
        }

        /* Sweep animation */
        .ft-cta-band::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
          animation: ftSweep 8s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes ftSweep {
          0%   { left: -100%; }
          60%  { left: 160%; }
          100% { left: 160%; }
        }

        /* Circle decoration */
        .ft-cta-band::after {
          content: '';
          position: absolute;
          width: 500px; height: 500px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.05);
          top: -220px; right: -120px;
          pointer-events: none;
        }

        .ft-cta-inner {
          position: relative;
          z-index: 2;
          width: 90%;
          max-width: 700px;
          margin: 0 auto;
        }

        .ft-cta-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(150,190,255,0.75);
          margin-bottom: 1.2rem;
        }

        .ft-cta-eyebrow-dot {
          width: 5px; height: 5px;
          background: #7eb8f7;
          border-radius: 50%;
          animation: ftPulse 2s ease-in-out infinite;
        }

        @keyframes ftPulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.8); opacity: 0.4; }
        }

        .ft-cta-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          color: #ffffff;
          line-height: 1.15;
          margin-bottom: 0.6rem;
          letter-spacing: -0.02em;
        }

        .ft-cta-title em {
          font-style: italic;
          font-weight: 300;
          display: block;
          background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ft-cta-sub {
          font-size: 0.88rem;
          color: rgba(180,210,255,0.6);
          margin-bottom: 2.4rem;
          line-height: 1.6;
          font-weight: 300;
        }

        .ft-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 1.05rem 2.8rem;
          background: #ffffff;
          color: #0b1838;
          border-radius: 100px;
          font-family: 'Manrope', sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          border: none;
          cursor: pointer;
          box-shadow: 0 6px 28px rgba(0,0,0,0.25);
          transition: all 0.35s cubic-bezier(0.34,1.2,0.64,1);
          position: relative;
          overflow: hidden;
        }

        .ft-cta-btn::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(30,80,220,0.08), transparent);
          transition: left 0.5s ease;
        }

        .ft-cta-btn:hover::before { left: 160%; }

        .ft-cta-btn:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 12px 40px rgba(0,0,0,0.35);
        }

        .ft-cta-btn-arrow {
          transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
          font-size: 1rem;
        }

        .ft-cta-btn:hover .ft-cta-btn-arrow { transform: translateX(4px); }

        /* ══ MAIN FOOTER BODY ══ */
        .ft-body {
          position: relative;
          z-index: 2;
          padding: 4rem 0 0;
        }

        .ft-body-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Top row: brand + links */
        .ft-top {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr;
          gap: 4rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid rgba(30,80,220,0.08);
        }

        /* Brand col */
        .ft-brand {}

        .ft-brand-name {
          font-family: 'Fraunces', serif;
          font-size: 1.6rem;
          font-weight: 700;
          color: #0b1838;
          margin-bottom: 0.4rem;
          letter-spacing: -0.01em;
        }

        .ft-brand-tagline {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #1e50dc;
          margin-bottom: 1.2rem;
        }

        .ft-brand-desc {
          font-size: 0.85rem;
          color: #6a86a8;
          line-height: 1.75;
          max-width: 300px;
          margin-bottom: 1.6rem;
        }

        .ft-offices {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #4a6a8a;
        }

        .ft-offices-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #14b464;
          animation: ftPulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }

        /* Link cols */
        .ft-col-title {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #0b1838;
          margin-bottom: 1.4rem;
        }

        .ft-links {
          list-style: none;
          padding: 0; margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }

        .ft-links a {
          font-size: 0.86rem;
          color: #6a86a8;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.25s ease, padding-left 0.25s ease;
          display: inline-block;
        }

        .ft-links a:hover {
          color: #1e50dc;
          padding-left: 4px;
        }

        /* ══ BOTTOM BAR ══ */
        .ft-bottom {
          padding: 1.6rem 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .ft-copyright {
          font-size: 0.78rem;
          color: #9ab0cc;
          line-height: 1.6;
        }

        .ft-bottom-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .ft-bottom-link {
          font-size: 0.75rem;
          color: #9ab0cc;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.25s ease;
        }

        .ft-bottom-link:hover { color: #1e50dc; }

        .ft-bottom-divider {
          width: 1px; height: 12px;
          background: rgba(30,80,220,0.12);
        }

        .ft-made-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.72rem;
          font-weight: 600;
          color: #9ab0cc;
        }

        .ft-made-heart {
          color: #e05252;
          animation: ftHeart 1.4s ease-in-out infinite;
          display: inline-block;
        }

        @keyframes ftHeart {
          0%,100% { transform: scale(1); }
          50%      { transform: scale(1.3); }
        }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 900px) {
          .ft-top {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
          }

          .ft-brand {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 600px) {
          .ft-top {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding-bottom: 2rem;
          }

          .ft-cta-band { padding: 4rem 0; }

          .ft-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.8rem;
          }
        }
      </style>

      <div class="ft-bg-grid"></div>
      <div class="ft-bg-orb"></div>

      <!-- ══ CTA BAND ══ -->
      <div class="ft-cta-band">
        <div class="ft-cta-inner">
          <div class="ft-cta-eyebrow">
            <span class="ft-cta-eyebrow-dot"></span>
            Get Started Today
          </div>
          <h2 class="ft-cta-title">
            Ready to Establish
            <em>Your GCC?</em>
          </h2>
          <p class="ft-cta-sub">
            Join 1000+ enterprises who trusted Fidelitus to build their India operations.
          </p>
          <button class="ft-cta-btn">
            Talk to our Experts
            <span class="ft-cta-btn-arrow">→</span>
          </button>
        </div>
      </div>

      <!-- ══ BODY ══ -->
      <div class="ft-body">
        <div class="ft-body-container">

          <div class="ft-top">

            <!-- Brand -->
            <div class="ft-brand">
              <div class="ft-brand-name">Fidelitus</div>
              <div class="ft-brand-tagline">GCC Prime Partner · India</div>
              <p class="ft-brand-desc">
                Building world-class Global Capability Centers across India — from incorporation to operations. One partner. Every capability.
              </p>
              <div class="ft-offices">
                <span class="ft-offices-dot"></span>
                11 Indian Cities + USA (Santa Clara)
              </div>
            </div>

            <!-- Navigation -->
            <div>
              <div class="ft-col-title">Navigation</div>
              <ul class="ft-links">
                <li><a href="#">Home</a></li>
                <li><a href="#methodology">Methodology</a></li>
                <li><a href="#advantage">Advantage</a></li>
                <li><a href="#playbook">Playbook</a></li>
                <li><a href="#stats">Performance</a></li>
              </ul>
            </div>

            <!-- Contact -->
            <div>
              <div class="ft-col-title">Contact</div>
              <ul class="ft-links">
                <li><a href="#">Download Playbook</a></li>
                <li><a href="#">India Office</a></li>
                <li><a href="#">Santa Clara Office</a></li>
              </ul>
            </div>

          </div>

          <!-- Bottom bar -->
          <div class="ft-bottom">
            <div class="ft-copyright">
              © 2026 Fidelitus Technologies. All rights reserved.<br>
              Building the Future of Global Capability Centers.
            </div>
            <div class="ft-bottom-right">
              <a href="#" class="ft-bottom-link">Privacy Policy</a>
              <div class="ft-bottom-divider"></div>
              <a href="#" class="ft-bottom-link">Terms of Use</a>
              <div class="ft-bottom-divider"></div>
             <div class="ft-made-badge">
             Built by <span style="font-weight:700; color:#1e50dc;">FTS</span>
             </div>
            </div>
          </div>

        </div>
      </div>

    </footer>
  `;
}








//=====>> Old one



// export function renderFooter() {
//   return `
//     <footer style="padding: 4rem 0; background: #050510; border-top: 1px solid var(--color-glass-border);">
//       <div class="container" style="text-align: center;">
        
//         <h3 style="font-size: 2rem; margin-bottom: 2rem;">
//           Ready to Establish Your GCC?
//         </h3>

//         <button class="btn btn-primary" style="margin-bottom: 3rem;">
//           Talk to our Experts
//         </button>
        
//         <div style="display: flex; justify-content: center; gap: 2rem; color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 2rem;">
//           <a href="#">Home</a>
//           <a href="#methodology">Methodology</a>
//           <a href="#advantage">Advantage</a>
//           <a href="#">Contact</a>
//         </div>

//         <!-- NEW OFFICE INFO -->
//         <p style="color: white; font-size: 0.95rem; margin-bottom: 1.5rem; font-weight: 500;">
//           India Offices: 11 cities + USA (Santa Clara)
//         </p>

//         <p style="color: var(--color-text-muted); font-size: 0.8rem;">
//           © 2026 Fidelitus Technologies. All rights reserved. <br>
//           Building the Future of Global Capability Centers.
//         </p>

//       </div>
//     </footer>
//   `;
// }
