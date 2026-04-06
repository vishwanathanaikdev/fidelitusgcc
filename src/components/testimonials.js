import logo1 from '../../src/assets/clients/tatapowertr.png'
import logo2 from '../../src/assets/clients/nordic.jpeg'
import logo3 from '../../src/assets/clients/Softech.png'
import logo4 from '../../src/assets/clients/port53.png'
import logo5 from '../../src/assets/clients/toyota_pro.png'
import logo6 from '../../src/assets/clients/prestige.jpeg'

export function renderTestimonials() {
  return `
    <section class="testimonials-section reveal">

      <style>
        .testimonials-section {
          padding: 9rem 0;
          background: linear-gradient(160deg, #f0f7ff 0%, #f8faff 50%, #eef4fb 100%);
          position: relative;
          overflow: hidden;
        }

        /* Subtle grid background */
        .testimonials-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(30,80,220,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,80,220,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
          z-index: 0;
        }

        /* Blue orb top right */
        .testimonials-section::after {
          content: '';
          position: absolute;
          width: 600px; height: 500px;
          background: radial-gradient(ellipse, rgba(30,80,220,0.07) 0%, transparent 70%);
          top: -150px; right: -150px;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
        }

        .testimonials-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .testimonials-eyebrow {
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

        .testimonials-title {
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          margin-bottom: 3.5rem;
          color: #0b1838;
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        /* Horizontal Scroll */
        .testimonial-scroll {
          display: flex;
          gap: 1.8rem;
          overflow-x: auto;
          scroll-behavior: smooth;
          padding-bottom: 1.5rem;
          padding-top: 0.5rem;
        }

        .testimonial-scroll::-webkit-scrollbar {
          height: 5px;
        }

        .testimonial-scroll::-webkit-scrollbar-track {
          background: rgba(30,80,220,0.05);
          border-radius: 10px;
        }

        .testimonial-scroll::-webkit-scrollbar-thumb {
          background: rgba(30,80,220,0.2);
          border-radius: 10px;
        }

        .testimonial-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(30,80,220,0.35);
        }

        /* Card */
        .testimonial-card {
          min-width: 380px;
          max-width: 380px;
          background: #ffffff;
          border: 1px solid rgba(30,80,220,0.09);
          border-radius: 22px;
          padding: 2.4rem;
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
          box-shadow:
            0 2px 8px rgba(30,80,220,0.05),
            0 12px 36px rgba(30,80,220,0.07),
            0 32px 60px rgba(30,80,220,0.04);
          transition: transform 0.4s cubic-bezier(0.23,1,0.32,1),
                      box-shadow 0.4s ease,
                      border-color 0.3s ease;
        }

        /* Quote watermark */
        .testimonial-card::before {
          content: '\u201C';
          position: absolute;
          top: 0.5rem; right: 1.8rem;
          font-size: 8rem;
          font-weight: 700;
          color: rgba(30,80,220,0.05);
          line-height: 1;
          user-select: none;
          pointer-events: none;
          transition: color 0.4s ease;
        }

        /* Bottom accent bar */
        .testimonial-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #1e50dc, #38a8f5);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.34,1.2,0.64,1);
          border-radius: 0 0 22px 22px;
        }

        .testimonial-card:hover {
          transform: translateY(-8px);
          border-color: rgba(30,80,220,0.18);
          box-shadow:
            0 4px 16px rgba(30,80,220,0.08),
            0 24px 60px rgba(30,80,220,0.12),
            0 50px 80px rgba(30,80,220,0.06);
        }

        .testimonial-card:hover::before {
          color: rgba(30,80,220,0.09);
        }

        .testimonial-card:hover::after {
          transform: scaleX(1);
        }

        /* Logo Wrapper */
        .testimonial-logo-wrapper {
          background: #f5f8ff;
          border: 1px solid rgba(30,80,220,0.08);
          border-radius: 10px;
          padding: 0.7rem 1.2rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.6rem;
          transition: all 0.3s ease;
        }

        .testimonial-card:hover .testimonial-logo-wrapper {
          background: #eef3ff;
          border-color: rgba(30,80,220,0.15);
        }

        .testimonial-logo-wrapper img {
          max-height: 36px;
          max-width: 110px;
          object-fit: contain;
          filter: grayscale(0.15);
          transition: filter 0.3s ease;
        }

        .testimonial-card:hover .testimonial-logo-wrapper img {
          filter: grayscale(0);
        }

        .testimonial-text {
          font-size: 0.92rem;
          line-height: 1.8;
          color: #4a6a8a;
          margin-bottom: 2rem;
          position: relative;
          z-index: 2;
          transition: color 0.3s ease;
        }

        .testimonial-card:hover .testimonial-text {
          color: #2a4a6a;
        }

        .testimonial-author-block {
          border-top: 1px solid rgba(30,80,220,0.07);
          padding-top: 1.2rem;
          position: relative;
          z-index: 2;
        }

        .testimonial-author {
          font-size: 0.9rem;
          font-weight: 700;
          color: #0b1838;
          transition: color 0.3s ease;
        }

        .testimonial-card:hover .testimonial-author {
          color: #1e50dc;
        }

        .testimonial-role {
          font-size: 0.78rem;
          color: #7a96b8;
          margin-top: 3px;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .testimonials-section { padding: 6rem 0 5rem; }
          .testimonial-card {
            min-width: 300px;
            max-width: 300px;
            padding: 1.8rem;
          }
        }

        @media (max-width: 480px) {
          .testimonial-card {
            min-width: 270px;
            max-width: 270px;
          }
        }
      </style>

      <div class="testimonials-container">

        <div class="testimonials-eyebrow">TESTIMONIALS</div>
        <h2 class="testimonials-title">What Industry Leaders Say</h2>

        <div class="testimonial-scroll">

          ${card(logo1, "The transaction experts of Fidelitus have done a fabulous job. Thank you for finding the most ideal office space for us.", "Ramesh", "Sr. VP, TATA Power")}

          ${card(logo2, "Finding AI engineers in Bangalore is hard. HR Labs gave us 5 qualified leads in Week 1. They understand the tech.", "CTO", "Nordic Fintech Unicorn")}

          ${card(logo3, "We are working with Fidelitus Facility team since from 5 years. Disciplined service with great team work. Very dedicated and competing team.", "Raghav Suvarna", "Softtek")}

          ${card(logo4, "Being a startup and more particularly being a Cyber Security services organization our requirement stood unique. The team made sure to check all our boxes.", "Karthik Kannaiah", "Country Director-India, Port53")}

          ${card(logo5, "Fidelitus Projects delivered our 500-seat center in Whitefield in a record 75 days. The quality is equal to our Tokyo HQ", "VP Operations", "Major Japanese Auto Firm")}

          ${card(logo6, "Very quick to understand the requirement just after one call... Patience you demonstrated when our organization took time to take the final call.", "Gnanasekar Velusamy", "COO – VP R&D, Transasia")}

        </div>

      </div>

    </section>
  `;
}

function card(logo, text, author, role) {
  return `
    <div class="testimonial-card">
      <div class="testimonial-logo-wrapper">
        <img src="${logo}" />
      </div>

      <div class="testimonial-text">
        "${text}"
      </div>
      <div class="testimonial-author-block">
        <div class="testimonial-author">${author}</div>
        <div class="testimonial-role">${role}</div>
      </div>
    </div>
  `;
}




///=====>> Old one

// import logo1 from '../../src/assets/clients/tatapowertr.png'
// import logo2 from '../../src/assets/clients/brigade.png'
// import logo3 from '../../src/assets/clients/Softech.png'
// import logo4 from '../../src/assets/clients/isro.jpeg'
// import logo5 from '../../src/assets/clients/kredbee.png'
// import logo6 from '../../src/assets/clients/prestige.jpeg'

// export function renderTestimonials() {
//   return `
//     <section class="tm-section">
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600;700&display=swap');

//         .tm-section {
//           position: relative;
//           padding: 9rem 0 8rem;
//           background: linear-gradient(160deg, #f0f7ff 0%, #f8faff 50%, #eef4fb 100%);
//           font-family: 'Manrope', sans-serif;
//           overflow: hidden;
//         }

//         .tm-orb-1 {
//           position: absolute;
//           width: 700px; height: 600px;
//           background: radial-gradient(ellipse, rgba(30,80,220,0.07) 0%, transparent 70%);
//           top: -200px; right: -150px;
//           border-radius: 50%;
//           filter: blur(80px);
//           pointer-events: none;
//           animation: tmOrb1 22s ease-in-out infinite alternate;
//           z-index: 0;
//         }

//         .tm-orb-2 {
//           position: absolute;
//           width: 500px; height: 500px;
//           background: radial-gradient(ellipse, rgba(0,160,220,0.06) 0%, transparent 70%);
//           bottom: -100px; left: -80px;
//           border-radius: 50%;
//           filter: blur(80px);
//           pointer-events: none;
//           animation: tmOrb2 28s ease-in-out infinite alternate;
//           z-index: 0;
//         }

//         @keyframes tmOrb1 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(-60px, 50px) scale(1.1); }
//         }

//         @keyframes tmOrb2 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(50px,-40px) scale(1.08); }
//         }

//         .tm-bg-grid {
//           position: absolute;
//           inset: 0;
//           background-image:
//             linear-gradient(rgba(30,80,220,0.025) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(30,80,220,0.025) 1px, transparent 1px);
//           background-size: 60px 60px;
//           pointer-events: none;
//           z-index: 0;
//         }

//         .tm-container {
//           position: relative;
//           z-index: 2;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         .tm-header {
//           display: flex;
//           align-items: flex-end;
//           justify-content: space-between;
//           margin-bottom: 3.5rem;
//           gap: 2rem;
//           flex-wrap: wrap;
//         }

//         .tm-eyebrow {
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
//           margin-bottom: 1.2rem;
//         }

//         .tm-eyebrow-dot {
//           width: 5px; height: 5px;
//           background: #1e50dc;
//           border-radius: 50%;
//           animation: tmPulse 2s ease-in-out infinite;
//         }

//         @keyframes tmPulse {
//           0%,100% { transform: scale(1); opacity: 1; }
//           50%      { transform: scale(1.8); opacity: 0.35; }
//         }

//         .tm-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(2rem, 4vw, 3.2rem);
//           font-weight: 700;
//           color: #0b1838;
//           line-height: 1.1;
//           letter-spacing: -0.02em;
//           margin: 0;
//         }

//         .tm-title em {
//           font-style: italic;
//           font-weight: 400;
//           color: #1e50dc;
//         }

//         .tm-nav {
//           display: flex;
//           align-items: center;
//           gap: 0.8rem;
//           flex-shrink: 0;
//         }

//         .tm-nav-btn {
//           width: 46px; height: 46px;
//           border-radius: 50%;
//           border: 1.5px solid rgba(30,80,220,0.2);
//           background: #ffffff;
//           display: flex; align-items: center; justify-content: center;
//           cursor: pointer;
//           font-size: 1rem;
//           color: #1e50dc;
//           box-shadow: 0 4px 14px rgba(30,80,220,0.08);
//           transition: all 0.3s cubic-bezier(0.34,1.2,0.64,1);
//         }

//         .tm-nav-btn:hover {
//           background: #1e50dc;
//           color: #ffffff;
//           border-color: #1e50dc;
//           transform: scale(1.1);
//           box-shadow: 0 6px 22px rgba(30,80,220,0.3);
//         }

//         .tm-nav-btn:disabled {
//           opacity: 0.35;
//           cursor: not-allowed;
//           transform: none !important;
//           box-shadow: none;
//         }

//         .tm-carousel-wrap {
//           position: relative;
//           overflow: hidden;
//           border-radius: 8px;
//         }

//         .tm-carousel-wrap::before,
//         .tm-carousel-wrap::after {
//           content: '';
//           position: absolute;
//           top: 0; bottom: 0;
//           width: 80px;
//           z-index: 3;
//           pointer-events: none;
//         }

//         .tm-carousel-wrap::before {
//           left: 0;
//           background: linear-gradient(to right, #f0f7ff, transparent);
//         }

//         .tm-carousel-wrap::after {
//           right: 0;
//           background: linear-gradient(to left, #eef4fb, transparent);
//         }

//         .tm-track {
//           display: flex;
//           gap: 1.8rem;
//           transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);
//           will-change: transform;
//           padding: 1rem 0 1.5rem;
//         }

//         .tm-card {
//           min-width: 380px;
//           max-width: 380px;
//           background: #ffffff;
//           border-radius: 22px;
//           padding: 2.4rem;
//           border: 1px solid rgba(30,80,220,0.09);
//           box-shadow:
//             0 2px 8px rgba(30,80,220,0.05),
//             0 12px 36px rgba(30,80,220,0.07),
//             0 32px 60px rgba(30,80,220,0.04);
//           flex-shrink: 0;
//           position: relative;
//           overflow: hidden;
//           transition: transform 0.4s cubic-bezier(0.23,1,0.32,1),
//                       box-shadow 0.4s ease,
//                       border-color 0.3s ease;
//         }

//         .tm-card:hover {
//           transform: translateY(-8px);
//           border-color: rgba(30,80,220,0.18);
//           box-shadow:
//             0 4px 16px rgba(30,80,220,0.08),
//             0 24px 60px rgba(30,80,220,0.12),
//             0 50px 80px rgba(30,80,220,0.06);
//         }

//         .tm-card::before {
//           content: '\u201C';
//           position: absolute;
//           top: 0.5rem; right: 1.8rem;
//           font-family: 'Fraunces', serif;
//           font-size: 8rem;
//           font-weight: 700;
//           color: rgba(30,80,220,0.05);
//           line-height: 1;
//           user-select: none;
//           pointer-events: none;
//           transition: color 0.4s ease;
//         }

//         .tm-card:hover::before {
//           color: rgba(30,80,220,0.09);
//         }

//         .tm-card::after {
//           content: '';
//           position: absolute;
//           bottom: 0; left: 0; right: 0;
//           height: 3px;
//           background: linear-gradient(90deg, #1e50dc, #38a8f5);
//           transform: scaleX(0);
//           transform-origin: left;
//           transition: transform 0.45s cubic-bezier(0.34,1.2,0.64,1);
//           border-radius: 0 0 22px 22px;
//         }

//         .tm-card:hover::after { transform: scaleX(1); }

//         .tm-logo-wrap {
//           background: #f5f8ff;
//           border: 1px solid rgba(30,80,220,0.08);
//           border-radius: 10px;
//           padding: 0.7rem 1.2rem;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 1.6rem;
//           transition: all 0.3s ease;
//         }

//         .tm-card:hover .tm-logo-wrap {
//           background: #eef3ff;
//           border-color: rgba(30,80,220,0.15);
//         }

//         .tm-logo-wrap img {
//           max-height: 36px;
//           max-width: 110px;
//           object-fit: contain;
//           filter: grayscale(0.2);
//           transition: filter 0.3s ease;
//         }

//         .tm-card:hover .tm-logo-wrap img { filter: grayscale(0); }

//         .tm-text {
//           font-size: 0.92rem;
//           line-height: 1.8;
//           color: #4a6a8a;
//           margin-bottom: 2rem;
//           position: relative;
//           z-index: 2;
//           transition: color 0.3s ease;
//         }

//         .tm-card:hover .tm-text { color: #2a4a6a; }

//         .tm-author-block {
//           border-top: 1px solid rgba(30,80,220,0.07);
//           padding-top: 1.2rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           position: relative;
//           z-index: 2;
//         }

//         .tm-author {
//           font-size: 0.9rem;
//           font-weight: 700;
//           color: #0b1838;
//           transition: color 0.3s ease;
//         }

//         .tm-card:hover .tm-author { color: #1e50dc; }

//         .tm-role {
//           font-size: 0.75rem;
//           color: #7a96b8;
//           margin-top: 2px;
//           font-weight: 500;
//         }

//         .tm-author-star {
//           display: flex;
//           gap: 2px;
//           font-size: 0.65rem;
//           color: #f59e0b;
//         }

//         .tm-dots {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           margin-top: 2.5rem;
//         }

//         .tm-dot {
//           width: 7px; height: 7px;
//           border-radius: 50%;
//           background: rgba(30,80,220,0.15);
//           cursor: pointer;
//           transition: all 0.35s cubic-bezier(0.34,1.2,0.64,1);
//           border: none;
//           padding: 0;
//         }

//         .tm-dot.tm-dot-active {
//           background: #1e50dc;
//           width: 24px;
//           border-radius: 4px;
//           box-shadow: 0 2px 8px rgba(30,80,220,0.35);
//         }

//         .tm-reveal {
//           opacity: 1;
//           transform: translateY(0);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .tm-reveal.tm-animate {
//           opacity: 0;
//           transform: translateY(28px);
//         }

//         .tm-reveal.tm-animate.tm-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         @media (max-width: 768px) {
//           .tm-section { padding: 6rem 0 5rem; }
//           .tm-card { min-width: 300px; max-width: 300px; padding: 1.8rem; }
//           .tm-header { flex-direction: column; align-items: flex-start; }
//           .tm-carousel-wrap::before,
//           .tm-carousel-wrap::after { width: 40px; }
//         }

//         @media (max-width: 480px) {
//           .tm-card { min-width: 270px; max-width: 270px; }
//         }
//       </style>

//       <div class="tm-orb-1"></div>
//       <div class="tm-orb-2"></div>
//       <div class="tm-bg-grid"></div>

//       <div class="tm-container">

//         <div class="tm-header tm-reveal">
//           <div class="tm-header-left">
//             <div class="tm-eyebrow">
//               <span class="tm-eyebrow-dot"></span>
//               Testimonials
//             </div>
//             <h2 class="tm-title">What Industry <em>Leaders Say</em></h2>
//           </div>
//           <div class="tm-nav">
//             <button class="tm-nav-btn" id="tmPrev" aria-label="Previous">←</button>
//             <button class="tm-nav-btn" id="tmNext" aria-label="Next">→</button>
//           </div>
//         </div>

//         <div class="tm-carousel-wrap tm-reveal">
//           <div class="tm-track" id="tmTrack">

//             ${tmCard(logo1,
//               "The transaction experts of Fidelitus have done a fabulous job. Thank you for finding the most ideal office space for us.",
//               "Ramesh", "Sr. VP, TATA Power")}

//             ${tmCard(logo2,
//               "Finding AI engineers in Bangalore is hard. HR Labs gave us 5 qualified leads in Week 1. They understand the tech.",
//               "Anita Verma", "CFO – Fintech Firm")}

//             ${tmCard(logo3,
//               "We are working with Fidelitus Facility team since from 5 years. Disciplined service with great team work. Very dedicated and competing team.",
//               "Raghav Suvarna", "Softtek")}

//             ${tmCard(logo4,
//               "Being a startup and more particularly being a Cyber Security services organization our requirement stood unique. The team made sure to check all our boxes.",
//               "Karthik Kannaiah", "Country Director-India, Port53")}

//             ${tmCard(logo5,
//               "Fidelitus Projects delivered our 500-seat center in Whitefield in a record 75 days. The quality is equal to our Tokyo HQ.",
//               "VP Operations", "Major Japanese Auto Firm")}

//             ${tmCard(logo6,
//               "Very quick to understand the requirement just after one call... Patience you demonstrated when our organization took time to take the final call.",
//               "Gnanasekar Velusamy", "VP R&D, Transasia")}

//           </div>
//         </div>

//         <div class="tm-dots" id="tmDots"></div>

//       </div>

//       <script>
//   (function() {
//     function initTM() {
//       const track    = document.getElementById('tmTrack');
//       const prevBtn  = document.getElementById('tmPrev');
//       const nextBtn  = document.getElementById('tmNext');
//       const dotsWrap = document.getElementById('tmDots');
//       if (!track) return;

//       const cards = track.querySelectorAll('.tm-card');
//       const total = cards.length;
//       let current = 0;
//       let cardW   = 0;
//       let gap     = 0;
//       let visible = 1;

//       function getMetrics() {
//         if (!cards[0]) return;

//         /* Read actual rendered values from DOM */
//         cardW = cards[0].getBoundingClientRect().width;

//         /* Read actual gap from computed style */
//         const trackStyle = window.getComputedStyle(track);
//         gap = parseFloat(trackStyle.gap) || parseFloat(trackStyle.columnGap) || 28;

//         const wrapW = track.parentElement.getBoundingClientRect().width;
//         visible = Math.max(1, Math.floor((wrapW + gap) / (cardW + gap)));
//       }

//       function maxIndex() {
//         return Math.max(0, total - visible);
//       }

//       function goTo(idx) {
//         current = Math.max(0, Math.min(idx, maxIndex()));
//         const offset = current * (cardW + gap);
//         track.style.transform = 'translateX(-' + offset + 'px)';
//         updateUI();
//       }

//       function updateUI() {
//         if (prevBtn) prevBtn.disabled = current === 0;
//         if (nextBtn) nextBtn.disabled = current >= maxIndex();
//         const dotBtns = dotsWrap ? dotsWrap.querySelectorAll('.tm-dot') : [];
//         dotBtns.forEach((d, i) => d.classList.toggle('tm-dot-active', i === current));
//       }

//       function buildDots() {
//         if (!dotsWrap) return;
//         dotsWrap.innerHTML = '';
//         const count = maxIndex() + 1;
//         for (let i = 0; i < count; i++) {
//           const d = document.createElement('button');
//           d.className = 'tm-dot' + (i === 0 ? ' tm-dot-active' : '');
//           d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
//           d.addEventListener('click', () => goTo(i));
//           dotsWrap.appendChild(d);
//         }
//       }

//       function setup() {
//         getMetrics();
//         buildDots();
//         goTo(0);
//       }

//       /* Wait for full paint + fonts */
//       setTimeout(setup, 150);

//       prevBtn && prevBtn.addEventListener('click', () => goTo(current - 1));
//       nextBtn && nextBtn.addEventListener('click', () => goTo(current + 1));

//       /* Touch swipe */
//       let startX = 0;
//       track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
//       track.addEventListener('touchend', e => {
//         const diff = startX - e.changedTouches[0].clientX;
//         if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
//       });

//       /* Keyboard */
//       document.addEventListener('keydown', e => {
//         if (e.key === 'ArrowLeft') goTo(current - 1);
//         if (e.key === 'ArrowRight') goTo(current + 1);
//       });

//       /* Resize — recalc everything */
//       let resizeTimer;
//       window.addEventListener('resize', () => {
//         clearTimeout(resizeTimer);
//         resizeTimer = setTimeout(() => {
//           const prevCurrent = current;
//           setup();
//           goTo(Math.min(prevCurrent, maxIndex()));
//         }, 150);
//       });

//       /* Scroll reveal */
//       const reveals = document.querySelectorAll('.tm-reveal');
//       if (!('IntersectionObserver' in window)) return;
//       reveals.forEach(el => el.classList.add('tm-animate'));
//       const obs = new IntersectionObserver((entries) => {
//         entries.forEach((e, i) => {
//           if (e.isIntersecting) {
//             setTimeout(() => e.target.classList.add('tm-in'), i * 120);
//             obs.unobserve(e.target);
//           }
//         });
//       }, { threshold: 0.08 });
//       reveals.forEach(el => obs.observe(el));
//     }

//     if (document.readyState === 'loading') {
//       document.addEventListener('DOMContentLoaded', initTM);
//     } else {
//       setTimeout(initTM, 0);
//     }
//   })();
// </script>

//     </section>
//   `;
// }

// function tmCard(logo, text, author, role) {
//   return `
//     <div class="tm-card">
//       <div class="tm-logo-wrap">
//         <img src="${logo}" alt="${author}" loading="lazy" />
//       </div>
//       <p class="tm-text">"${text}"</p>
//       <div class="tm-author-block">
//         <div>
//           <div class="tm-author">${author}</div>
//           <div class="tm-role">${role}</div>
//         </div>
//         <div class="tm-author-star">★★★★★</div>
//       </div>
//     </div>
//   `;
// }



//========>> Old one



// import logo1 from '../../src/assets/clients/tatapowertr.png'
// import logo2 from '../../src/assets/clients/brigade.png'
// import logo3 from '../../src/assets/clients/Softech.png'
// import logo4 from '../../src/assets/clients/isro.jpeg'
// import logo5 from '../../src/assets/clients/kredbee.png'
// import logo6 from '../../src/assets/clients/prestige.jpeg'



// export function renderTestimonials() {
//   return `
//     <section class="testimonials-section reveal">

//       <style>
//         .testimonials-section {
//           padding: 9rem 0;
//           background: linear-gradient(to bottom, #0a0a1f, #0f0f2d);
//         }

//         .testimonials-container {
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         .testimonials-eyebrow {
//           text-transform: uppercase;
//           letter-spacing: 4px;
//           font-size: 0.75rem;
//           color: var(--color-secondary);
//           margin-bottom: 1rem;
//         }

//         .testimonials-title {
//           font-size: clamp(2.5rem, 4vw, 3.2rem);
//           font-weight: 700;
//           margin-bottom: 4rem;
//         }

//         /* Horizontal Scroll */
//         .testimonial-scroll {
//           display: flex;
//           gap: 2.5rem;
//           overflow-x: auto;
//           scroll-behavior: smooth;
//           padding-bottom: 1rem;
//         }

//         .testimonial-scroll::-webkit-scrollbar {
//           height: 6px;
//         }

//         .testimonial-scroll::-webkit-scrollbar-thumb {
//           background: rgba(255,255,255,0.2);
//           border-radius: 10px;
//         }

//         /* Premium Card */
//         .testimonial-card {
//           min-width: 420px;
//           max-width: 420px;
//           background: rgba(255,255,255,0.04);
//           border: 1px solid var(--color-glass-border);
//           border-radius: 20px;
//           padding: 2.5rem;
//           flex-shrink: 0;
//           backdrop-filter: blur(10px);
//         }

//         /* Logo Wrapper (Fix for Black Logos) */
//         .testimonial-logo-wrapper {
//           background: #ffffff;
//           border-radius: 12px;
//           padding: 1rem;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 1.8rem;
//         }

//         .testimonial-logo-wrapper img {
//           max-height: 40px;
//           max-width: 120px;
//           object-fit: contain;
//         }

//         .testimonial-text {
//           font-size: 1.05rem;
//           line-height: 1.8;
//           color: var(--color-text-muted);
//           margin-bottom: 2rem;
//         }

//         .testimonial-author-block {
//           border-top: 1px solid rgba(255,255,255,0.08);
//           padding-top: 1.2rem;
//         }

//         .testimonial-author {
//           font-size: 0.95rem;
//           font-weight: 600;
//           color: white;
//         }

//         .testimonial-role {
//           font-size: 0.8rem;
//           color: var(--color-secondary);
//           margin-top: 0.4rem;
//         }

//         @media (max-width: 768px) {
//           .testimonial-card {
//             min-width: 300px;
//             max-width: 300px;
//           }
//         }
//       </style>

//       <div class="testimonials-container">

//         <div class="testimonials-eyebrow">TESTIMONIALS</div>
//         <h2 class="testimonials-title">What Industry Leaders Say</h2>

//         <div class="testimonial-scroll">

//           ${card(logo1, "The transaction experts of Fidelitus have done a fabulous job. Thank you for finding the most ideal office space for us.", "Ramesh", "Sr. VP, TATA Power")}

//           ${card(logo2, "Finding AI engineers in Bangalore is hard. HR Labs gave us 5 qualified leads in Week 1. They understand the tech.", "Anita Verma", "CFO – Fintech Firm")}

//           ${card(logo3, "We are working with Fidelitus Facility team since from 5 years. Disciplined service with great team work. Very dedicated and competing team.", "Raghav Suvarna,", "Softtek")}

//           ${card(logo4, "Being a startup and more particularly being a Cyber Security services organization our requirement stood unique. The team made sure to check all our boxes.", " Karthik Kannaiah", "Country Director-India, Port53")}

//           ${card(logo5, "Fidelitus Projects delivered our 500-seat center in Whitefield in a record 75 days. The quality is equal to our Tokyo HQ", "VP Operations", "Major Japanese Auto Firm")}

//           ${card(logo6, "Very quick to understand the requirement just after one call... Patience you demonstrated when our organization took time to take the final call.", "Gnanasekar Velusamy","VP R&D, Transasia")}

//         </div>

//       </div>

//     </section>
//   `;
// }

// function card(logo, text, author, role) {
//   return `
//     <div class="testimonial-card">
//       <div class="testimonial-logo-wrapper">
//         <img src="${logo}" />
//       </div>

//       <div class="testimonial-text">
//         “${text}”
//       </div>
//       <div class="testimonial-author-block">
//         <div class="testimonial-author">${author}</div>
//         <div class="testimonial-role">${role}</div>
//       </div>
//     </div>
//   `;
// }







//=====================>>






// import logo1 from '../../src/assets/clients/bmrcl.jpeg'
// import logo2 from '../../src/assets/clients/brigade.png'
// import logo3 from '../../src/assets/clients/embassy.png'
// import logo4 from '../../src/assets/clients/isro.jpeg'
// import logo5 from '../../src/assets/clients/kredbee.png'
// import logo6 from '../../src/assets/clients/prestige.jpeg'



// export function renderTestimonials() {
//   return `
//     <section class="testimonials-section reveal">

//       <style>
//         .testimonials-section {
//           padding: 9rem 0;
//           background: linear-gradient(to bottom, #0a0a1f, #0f0f2d);
//         }

//         .testimonials-container {
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         .testimonials-eyebrow {
//           text-transform: uppercase;
//           letter-spacing: 4px;
//           font-size: 0.75rem;
//           color: var(--color-secondary);
//           margin-bottom: 1rem;
//         }

//         .testimonials-title {
//           font-size: clamp(2.5rem, 4vw, 3.2rem);
//           font-weight: 700;
//           margin-bottom: 4rem;
//         }

//         /* Horizontal Scroll */
//         .testimonial-scroll {
//           display: flex;
//           gap: 2.5rem;
//           overflow-x: auto;
//           scroll-behavior: smooth;
//           padding-bottom: 1rem;
//         }

//         .testimonial-scroll::-webkit-scrollbar {
//           height: 6px;
//         }

//         .testimonial-scroll::-webkit-scrollbar-thumb {
//           background: rgba(255,255,255,0.2);
//           border-radius: 10px;
//         }

//         /* Premium Card */
//         .testimonial-card {
//           min-width: 420px;
//           max-width: 420px;
//           background: rgba(255,255,255,0.04);
//           border: 1px solid var(--color-glass-border);
//           border-radius: 20px;
//           padding: 2.5rem;
//           flex-shrink: 0;
//           backdrop-filter: blur(10px);
//         }

//         /* Logo Wrapper (Fix for Black Logos) */
//         .testimonial-logo-wrapper {
//           background: #ffffff;
//           border-radius: 12px;
//           padding: 1rem;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 1.8rem;
//         }

//         .testimonial-logo-wrapper img {
//           max-height: 40px;
//           max-width: 120px;
//           object-fit: contain;
//         }

//         .testimonial-text {
//           font-size: 1.05rem;
//           line-height: 1.8;
//           color: var(--color-text-muted);
//           margin-bottom: 2rem;
//         }

//         .testimonial-author-block {
//           border-top: 1px solid rgba(255,255,255,0.08);
//           padding-top: 1.2rem;
//         }

//         .testimonial-author {
//           font-size: 0.95rem;
//           font-weight: 600;
//           color: white;
//         }

//         .testimonial-role {
//           font-size: 0.8rem;
//           color: var(--color-secondary);
//           margin-top: 0.4rem;
//         }

//         @media (max-width: 768px) {
//           .testimonial-card {
//             min-width: 300px;
//             max-width: 300px;
//           }
//         }
//       </style>

//       <div class="testimonials-container">

//         <div class="testimonials-eyebrow">TESTIMONIALS</div>
//         <h2 class="testimonials-title">What Industry Leaders Say</h2>

//         <div class="testimonial-scroll">

//           ${card(logo1, "Fidelitus executed our 300-seat expansion flawlessly. The transaction strategy reduced cost while maintaining Grade-A standards.", "Rohan Mehta", "VP Operations – Technology Enterprise")}

//           ${card(logo2, "Their negotiation strength in a competitive market gave us a measurable financial edge. Highly structured execution.", "Anita Verma", "CFO – Fintech Firm")}

//           ${card(logo3, "From site selection to closure, the process was transparent and predictable. Exactly what institutional boards expect.", "Sanjay Rao", "Director – Global GCC")}

//           ${card(logo4, "700+ transactions is not a marketing line — you can feel the depth of experience in every discussion.", "Karthik Iyer", "Head – Corporate Strategy")}

//           ${card(logo5, "Execution clarity. Timelines respected. Financial discipline maintained. A rare combination in this market.", "Meera Kapoor", "CEO – SaaS Company")}

//           ${card(logo6, "We secured prime commercial real estate faster than anticipated. The governance framework was impressive.", "Arjun Malhotra", "COO – Manufacturing Group")}

//         </div>

//       </div>

//     </section>
//   `;
// }

// function card(logo, text, author, role) {
//   return `
//     <div class="testimonial-card">
//       <div class="testimonial-logo-wrapper">
//         <img src="${logo}" />
//       </div>

//       <div class="testimonial-text">
//         “${text}”
//       </div>
//       <div class="testimonial-author-block">
//         <div class="testimonial-author">${author}</div>
//         <div class="testimonial-role">${role}</div>
//       </div>
//     </div>
//   `;
// }
