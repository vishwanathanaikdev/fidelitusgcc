export function renderUSPs() {
  return `
    <section id="advantage" class="usp-section">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,400&family=Manrope:wght@300;400;500;600;700&display=swap');

        /* ══ SECTION ══ */
        .usp-section {
          position: relative;
          padding: 9rem 0 8rem;
          background: #ffffff;
          font-family: 'Manrope', sans-serif;
          overflow: hidden;
        }

        /* ══ BACKGROUND ══ */
        .usp-orb-1 {
          position: absolute;
          width: 700px; height: 600px;
          background: radial-gradient(ellipse, rgba(30,80,220,0.06) 0%, transparent 70%);
          top: -200px; right: -150px;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          animation: uspOrb1 22s ease-in-out infinite alternate;
        }

        .usp-orb-2 {
          position: absolute;
          width: 500px; height: 500px;
          background: radial-gradient(ellipse, rgba(0,160,220,0.05) 0%, transparent 70%);
          bottom: -100px; left: -100px;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          animation: uspOrb2 28s ease-in-out infinite alternate;
        }

        @keyframes uspOrb1 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-60px, 50px) scale(1.1); }
        }

        @keyframes uspOrb2 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(50px,-40px) scale(1.08); }
        }

        .usp-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(30,80,220,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,80,220,0.025) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        /* ══ CONTAINER ══ */
        .usp-container {
          position: relative;
          z-index: 2;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ══ HEADER ══ */
        .usp-header {
          text-align: center;
          margin-bottom: 5rem;
        }

        .usp-eyebrow {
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
          margin-bottom: 1.4rem;
        }

        .usp-eyebrow-dot {
          width: 5px; height: 5px;
          background: #1e50dc;
          border-radius: 50%;
          animation: uspPulse 2s ease-in-out infinite;
        }

        @keyframes uspPulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.8); opacity: 0.35; }
        }

        .usp-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(2.2rem, 4vw, 3.4rem);
          font-weight: 700;
          color: #0b1838;
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin-bottom: 1rem;
        }

        .usp-title em {
          font-style: italic;
          font-weight: 400;
          color: #1e50dc;
        }

        .usp-subtitle {
          font-size: 0.9rem;
          color: #6a86a8;
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.7;
        }

        /* ══ GRID ══ */
        .usp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.6rem;
        }

        /* ══ CARD ══ */
        .usp-card {
          position: relative;
          background: #ffffff;
          border-radius: 20px;
          padding: 2.4rem 2rem;
          border: 1px solid rgba(30,80,220,0.09);
          box-shadow:
            0 2px 8px rgba(30,80,220,0.04),
            0 10px 32px rgba(30,80,220,0.06),
            0 32px 64px rgba(30,80,220,0.04);
          transition: all 0.45s cubic-bezier(0.23,1,0.32,1);
          overflow: hidden;
          cursor: default;
        }

        /* Gradient fill on hover */
        .usp-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg,
            rgba(30,80,220,0.03) 0%,
            rgba(56,168,245,0.03) 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .usp-card:hover::before { opacity: 1; }

        /* Bottom accent bar */
        .usp-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #1e50dc, #38a8f5);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.34,1.2,0.64,1);
          border-radius: 0 0 20px 20px;
        }

        .usp-card:hover::after { transform: scaleX(1); }

        .usp-card:hover {
          transform: translateY(-8px);
          border-color: rgba(30,80,220,0.16);
          box-shadow:
            0 4px 16px rgba(30,80,220,0.07),
            0 20px 50px rgba(30,80,220,0.11),
            0 50px 80px rgba(30,80,220,0.07);
        }

        /* ══ ICON BOX ══ */
        .usp-icon-wrap {
          position: relative;
          width: 56px; height: 56px;
          margin-bottom: 1.6rem;
        }

        .usp-icon-box {
          width: 56px; height: 56px;
          border-radius: 14px;
          background: rgba(30,80,220,0.07);
          border: 1px solid rgba(30,80,220,0.12);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.4rem;
          transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
          position: relative;
          z-index: 2;
        }

        .usp-card:hover .usp-icon-box {
          background: rgba(30,80,220,0.12);
          border-color: rgba(30,80,220,0.25);
          transform: scale(1.1) rotate(-6deg);
          box-shadow: 0 8px 24px rgba(30,80,220,0.18);
        }

        /* Glow behind icon */
        .usp-icon-glow {
          position: absolute;
          inset: -6px;
          background: radial-gradient(circle, rgba(30,80,220,0.12), transparent 70%);
          border-radius: 50%;
          opacity: 0;
          transition: opacity 0.4s ease;
          filter: blur(8px);
        }

        .usp-card:hover .usp-icon-glow { opacity: 1; }

        /* ══ CARD CONTENT ══ */
        .usp-card-title {
          font-family: 'Fraunces', serif;
          font-size: 1.2rem;
          font-weight: 600;
          color: #0b1838;
          margin-bottom: 0.7rem;
          line-height: 1.25;
          transition: color 0.3s ease;
          position: relative;
          z-index: 2;
        }

        .usp-card:hover .usp-card-title { color: #1e50dc; }

        .usp-card-text {
          font-size: 0.86rem;
          color: #5a7898;
          line-height: 1.75;
          position: relative;
          z-index: 2;
          transition: color 0.3s ease;
        }

        .usp-card:hover .usp-card-text { color: #3a5878; }

        /* ══ CARD NUMBER WATERMARK ══ */
        .usp-card-num {
          position: absolute;
          bottom: 1.4rem; right: 1.6rem;
          font-family: 'Fraunces', serif;
          font-size: 3.5rem;
          font-weight: 700;
          color: rgba(30,80,220,0.05);
          line-height: 1;
          user-select: none;
          transition: color 0.4s ease;
          pointer-events: none;
        }

        .usp-card:hover .usp-card-num {
          color: rgba(30,80,220,0.09);
        }

        /* ══ BOTTOM BANNER ══ */
        .usp-banner {
          margin-top: 4rem;
          background: linear-gradient(135deg, #f0f5ff 0%, #e8f0fe 100%);
          border: 1px solid rgba(30,80,220,0.1);
          border-radius: 20px;
          padding: 2.4rem 3rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          position: relative;
          overflow: hidden;
        }

        .usp-banner::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 4px;
          background: linear-gradient(to bottom, #1e50dc, #38a8f5);
          border-radius: 0 4px 4px 0;
        }

        .usp-banner-text {
          font-family: 'Fraunces', serif;
          font-size: clamp(1.1rem, 2vw, 1.5rem);
          font-weight: 500;
          color: #0b1838;
          line-height: 1.4;
          position: relative;
          z-index: 1;
        }

        .usp-banner-text em {
          font-style: italic;
          font-weight: 400;
          color: #1e50dc;
        }

        .usp-banner-tag {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0.75rem 1.8rem;
          background: linear-gradient(135deg, #1e50dc, #38a8f5);
          border-radius: 100px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fff;
          box-shadow: 0 4px 18px rgba(30,80,220,0.3);
          animation: uspBadge 3s ease-in-out infinite;
          position: relative;
          z-index: 1;
        }

        .usp-banner-tag-dot {
          width: 6px; height: 6px;
          background: rgba(255,255,255,0.8);
          border-radius: 50%;
          animation: uspPulse 1.5s ease-in-out infinite;
        }

        @keyframes uspBadge {
          0%,100% { box-shadow: 0 4px 18px rgba(30,80,220,0.3); }
          50%      { box-shadow: 0 6px 28px rgba(30,80,220,0.5), 0 0 0 6px rgba(30,80,220,0.08); }
        }

        /* ══ SCROLL REVEAL ══ */
        .usp-reveal {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }

        .usp-reveal.usp-animate {
          opacity: 0;
          transform: translateY(28px);
        }

        .usp-reveal.usp-animate.usp-in {
          opacity: 1;
          transform: translateY(0);
        }

        .usp-card.usp-animate {
          opacity: 0;
          transform: translateY(32px);
        }

        .usp-card.usp-animate.usp-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 1024px) {
          .usp-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .usp-section { padding: 6rem 0 5rem; }
          .usp-grid { grid-template-columns: 1fr; }
          .usp-banner {
            flex-direction: column;
            align-items: flex-start;
            padding: 2rem 1.8rem 2rem 2.2rem;
            gap: 1.4rem;
          }
        }
      </style>

      <div class="usp-orb-1"></div>
      <div class="usp-orb-2"></div>
      <div class="usp-bg-grid"></div>

      <div class="usp-container">

        <!-- ══ HEADER ══ -->
        <div class="usp-header usp-reveal">
          <div class="usp-eyebrow">
            <span class="usp-eyebrow-dot"></span>
            Why Fidelitus
          </div>
          <h2 class="usp-title">The Fidelitus <em>Advantage</em></h2>
          <p class="usp-subtitle">
            Six reasons the world's most demanding enterprises choose us to build their India operations.
          </p>
        </div>

        <!-- ══ GRID ══ -->
        <div class="usp-grid">

          ${uspCard('🛡️', 'The Sovereign Shield',
            'Govt Access & Political Capital led by Mr. Achut Gowda. We navigate the bureaucracy so you don\'t have to.',
            '01')}

          ${uspCard('🤖', 'The Practitioner\'s Edge',
            'Tech-to-Tech Advisory. Our CEO, Dr. Srinivas, builds "Agentic AI" labs, not just offices. We understand your code.',
            '02')}

          ${uspCard('🏗️', 'Execution Certainty',
            'We don\'t just advise; we build. As the Prime Contractor, we own the result from Fit-out to Payroll. One contract. One invoice.',
            '03')}

          ${uspCard('💎', 'Premium Culture',
            'From "Day 0" Ghost Hiring of leadership to retention strategies, we build teams that stay and perform.',
            '04')}

          ${uspCard('🔗', 'Full-Stack Federation',
            'Unlike advisory-only competitors, we own every spoke: Real Estate, Interiors, Recruitment, Technology, Facility Management — all in-house.',
            '05')}

          ${uspCard('💰', 'Transparent Pricing',
            'Cost + 18% management fee. One invoice. No hidden markups. $500–$1,500 per seat per month.',
            '06')}

        </div>

        <!-- ══ BANNER ══ -->
      
        </div>

      </div>

      <script>
        (function() {
          function initUSP() {
            const cards   = document.querySelectorAll('.usp-card');
            const reveals = document.querySelectorAll('.usp-reveal');

            if (!('IntersectionObserver' in window)) return;

            /* Scroll reveal for headers/banner */
            reveals.forEach(el => el.classList.add('usp-animate'));
            const revObs = new IntersectionObserver((entries) => {
              entries.forEach((e, i) => {
                if (e.isIntersecting) {
                  setTimeout(() => e.target.classList.add('usp-in'), i * 120);
                  revObs.unobserve(e.target);
                }
              });
            }, { threshold: 0.08 });
            reveals.forEach(el => revObs.observe(el));

            /* Staggered card reveal */
            cards.forEach(el => el.classList.add('usp-animate'));
            const cardObs = new IntersectionObserver((entries) => {
              entries.forEach(e => {
                if (e.isIntersecting) {
                  const idx = Array.from(cards).indexOf(e.target);
                  setTimeout(() => e.target.classList.add('usp-in'), idx * 100);
                  cardObs.unobserve(e.target);
                }
              });
            }, { threshold: 0.1 });
            cards.forEach(el => cardObs.observe(el));
          }

          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initUSP);
          } else {
            setTimeout(initUSP, 0);
          }
        })();
      </script>

    </section>
  `;
}

function uspCard(icon, title, text, num) {
  return `
    <div class="usp-card">
      <div class="usp-icon-wrap">
        <div class="usp-icon-glow"></div>
        <div class="usp-icon-box">${icon}</div>
      </div>
      <div class="usp-card-title">${title}</div>
      <p class="usp-card-text">${text}</p>
      <div class="usp-card-num">${num}</div>
    </div>
  `;
}








//===========>> Old one



// export function renderUSPs() {
//   return `
//     <section id="advantage" style="padding: 6rem 0;">
//       <div class="container">
//         <h2 class="reveal" style="font-size: 2.5rem; margin-bottom: 4rem; text-align: center;">
//           The Fidelitus Advantage
//         </h2>

//         <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 3rem;">
          
//           <div class="reveal" style="display: flex; gap: 1.5rem;">
//             <div style="flex-shrink: 0; width: 60px; height: 60px; background: var(--gradient-main); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">🛡️</div>
//             <div>
//               <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">The Sovereign Shield</h3>
//               <p style="color: var(--color-text-muted);">
//                 Govt Access & Political Capital led by Mr. Achut Gowda. We navigate the bureaucracy so you don't have to.
//               </p>
//             </div>
//           </div>

//           <div class="reveal" style="display: flex; gap: 1.5rem;">
//             <div style="flex-shrink: 0; width: 60px; height: 60px; background: var(--gradient-main); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">🤖</div>
//             <div>
//               <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">The Practitioner's Edge</h3>
//               <p style="color: var(--color-text-muted);">
//                 Tech-to-Tech Advisory. Our CEO, Dr. Srinivas, builds "Agentic AI" labs, not just offices. We understand your code.
//               </p>
//             </div>
//           </div>

//           <div class="reveal" style="display: flex; gap: 1.5rem;">
//             <div style="flex-shrink: 0; width: 60px; height: 60px; background: var(--gradient-main); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">🏗️</div>
//             <div>
//               <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Execution Certainty</h3>
//               <p style="color: var(--color-text-muted);">
//                 We don't just advise; we build. As the Prime Contractor, we own the result from Fit-out to Payroll. One contract. One invoice.
//               </p>
//             </div>
//           </div>

//           <div class="reveal" style="display: flex; gap: 1.5rem;">
//             <div style="flex-shrink: 0; width: 60px; height: 60px; background: var(--gradient-main); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">💎</div>
//             <div>
//               <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Premium Culture</h3>
//               <p style="color: var(--color-text-muted);">
//                 From "Day 0" Ghost Hiring of leadership to retention strategies, we build teams that stay and perform.
//               </p>
//             </div>
//           </div>

//           <!-- NEW 5th USP -->
//           <div class="reveal" style="display: flex; gap: 1.5rem;">
//             <div style="flex-shrink: 0; width: 60px; height: 60px; background: var(--gradient-main); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">🔗</div>
//             <div>
//               <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Full-Stack Federation</h3>
//               <p style="color: var(--color-text-muted);">
//                 Unlike advisory-only competitors, we own every spoke: Real Estate, Interiors, Recruitment, Technology, Facility Management — all in-house.
//               </p>
//             </div>
//           </div>

//           <!-- NEW 6th USP -->
//           <div class="reveal" style="display: flex; gap: 1.5rem;">
//             <div style="flex-shrink: 0; width: 60px; height: 60px; background: var(--gradient-main); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">💰</div>
//             <div>
//               <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Transparent Pricing</h3>
//               <p style="color: var(--color-text-muted);">
//                 Cost + 18% management fee. One invoice. No hidden markups. $500–$1,500 per seat per month.
//               </p>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   `;
// }

