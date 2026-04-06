import achut from '../assets/people/achutsir.jpeg'
import srinivas from '../assets/people/srinivassir.jpeg'
import lingaraju from '../assets/people/lingaraju2.png'
import sujith from '../assets/people/sujit.jpeg'
import suhasini from '../assets/people/suhasini.jpeg'
import damodaran from '../assets/people/damodaran.jpeg'
import thanuj from '../assets/people/tanujmadan.jpeg'
import Rajaram from '../assets/people/Rajaram.jpeg'
import Prakash from '../assets/people/Prakash.jpeg'
import paniraj from '../assets/people/paniraj.jpeg'

import pramod from '../assets/people/pramod.png'
import shubhalaxmi from '../assets/people/Shubhalaxmi.png'

export function renderLeadership() {
  return `
    <section id="leadership" class="ldr-section">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,300;1,500&family=Manrope:wght@300;400;500;600;700&display=swap');

        .ldr-section {
          position: relative;
          padding: 9rem 0 6rem;
          background: #fafbfe;
          font-family: 'Manrope', sans-serif;
          overflow: hidden;
        }

        .ldr-section::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 52%;
          background: linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 60%, #1e4d8c 100%);
          clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
          z-index: 0;
        }

        .ldr-section::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 52%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
          z-index: 0;
          pointer-events: none;
        }

        .ldr-dots {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 52%;
          z-index: 1;
          pointer-events: none;
          overflow: hidden;
        }

        .ldr-dot {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.06);
          animation: ldrDotFloat linear infinite;
        }

        .ldr-dot:nth-child(1) { width:280px;height:280px; top:-80px; left:10%;  animation-duration:20s; }
        .ldr-dot:nth-child(2) { width:180px;height:180px; top:30px;  right:15%; animation-duration:26s; animation-delay:-8s; }
        .ldr-dot:nth-child(3) { width:120px;height:120px; top:10px;  left:55%;  animation-duration:18s; animation-delay:-4s; }

        @keyframes ldrDotFloat {
          0%,100% { transform: translateY(0) scale(1); }
          50%      { transform: translateY(20px) scale(1.04); }
        }

        .ldr-container {
          position: relative;
          z-index: 3;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
        }

        .ldr-hero {
          text-align: center;
          padding-bottom: 5rem;
        }

        .ldr-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #7eb8f7;
          margin-bottom: 1.4rem;
        }

        .ldr-tag-dash {
          width: 28px; height: 1px;
          background: #7eb8f7;
          display: inline-block;
        }

        .ldr-hero-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(3rem, 7vw, 5.5rem);
          font-weight: 300;
          color: #ffffff;
          line-height: 1.05;
          margin-bottom: 1.2rem;
          letter-spacing: -0.02em;
        }

        .ldr-hero-title strong {
          font-weight: 700;
          font-style: italic;
          display: block;
          background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ldr-board-label {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          margin: 0 0 2rem;
        }

        .ldr-board-label-text {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #1a3a6b;
          white-space: nowrap;
          background: #e8f0fe;
          border: 1px solid #c5d8f8;
          padding: 5px 14px;
          border-radius: 100px;
        }

        .ldr-board-label-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, #c5d8f8, transparent);
        }

        /* ══ EXECUTIVE CARDS ══ */
        .ldr-exec-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .ldr-exec-card {
          position: relative;
          background: #ffffff;
          border-radius: 20px;
          overflow: hidden;
          text-decoration: none;
          display: block;
          box-shadow:
            0 0 0 1px rgba(20,60,120,0.07),
            0 8px 24px rgba(20,60,120,0.08),
            0 32px 64px rgba(20,60,120,0.1);
          transition: transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease;
        }

        .ldr-exec-card:hover {
          transform: translateY(-8px);
          box-shadow:
            0 0 0 1px rgba(20,60,120,0.1),
            0 16px 40px rgba(20,60,120,0.12),
            0 48px 96px rgba(20,60,120,0.15);
        }

        .ldr-exec-card:nth-child(1) .ldr-exec-stripe { background: linear-gradient(90deg, #0d1f3c, #1e4d8c); }
        .ldr-exec-card:nth-child(2) .ldr-exec-stripe { background: linear-gradient(90deg, #1e4d8c, #2e7dd4); }

        .ldr-exec-stripe { height: 6px; width: 100%; }

        .ldr-exec-body {
          display: flex;
          gap: 1.8rem;
          padding: 2.2rem 2.2rem 2.4rem;
          align-items: flex-start;
        }

        .ldr-exec-photo {
          flex-shrink: 0;
          width: 120px; height: 120px;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(20,60,120,0.15), 0 0 0 3px #f0f5ff;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .ldr-exec-card:hover .ldr-exec-photo {
          transform: scale(1.04);
          box-shadow: 0 8px 24px rgba(20,60,120,0.22), 0 0 0 4px #dce8ff;
        }

        .ldr-exec-photo img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .ldr-exec-card:hover .ldr-exec-photo img { transform: scale(1.06); }

        .ldr-exec-info { flex: 1; min-width: 0; }

        .ldr-exec-role {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #2e7dd4;
          margin-bottom: 0.3rem;
        }

        .ldr-exec-name {
          font-family: 'Fraunces', serif;
          font-size: 1.55rem;
          font-weight: 500;
          color: #0d1f3c;
          margin: 0 0 0.8rem;
          line-height: 1.2;
          transition: color 0.3s ease;
        }

        .ldr-exec-card:hover .ldr-exec-name { color: #1a5da8; }

        .ldr-exec-desc {
          font-size: 0.88rem;
          color: #607a99;
          line-height: 1.75;
          transition: color 0.3s ease;
        }

        .ldr-exec-card:hover .ldr-exec-desc { color: #3a5575; }

        .ldr-exec-footer {
          padding: 0 2.2rem 1.8rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ldr-exec-linkedin {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 600;
          color: #0a66c2;
          background: rgba(10,102,194,0.07);
          border: 1px solid rgba(10,102,194,0.15);
          padding: 5px 12px 5px 8px;
          border-radius: 100px;
          transition: all 0.3s ease;
        }

        .ldr-exec-linkedin:hover {
          background: rgba(10,102,194,0.12);
          border-color: rgba(10,102,194,0.3);
        }

        .ldr-exec-linkedin-icon {
          width: 16px; height: 16px;
          background: #0a66c2;
          border-radius: 3px;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.6rem;
          color: white;
          font-weight: 800;
          font-style: normal;
        }

        /* ══ DIRECTOR CARDS ══ */
        /* ✅ Outer wrapper to allow centering of last row */
        .ldr-dir-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.4rem;
          margin-bottom: 4rem;
        }

        /* ✅ Last 2 cards centered using a sub-row wrapper */
        .ldr-dir-row2 {
          grid-column: 1 / -1;
          display: flex;
          justify-content: center;
          gap: 1.4rem;
        }

        .ldr-dir-row2 .ldr-dir-card {
          width: calc((100% - 1.4rem) / 3);
          max-width: calc((100% - 1.4rem) / 3);
        }

        .ldr-dir-card {
          position: relative;
          background: #ffffff;
          border-radius: 14px;
          overflow: hidden;
          text-decoration: none;
          display: block;
          box-shadow:
            0 0 0 1px rgba(20,60,120,0.06),
            0 4px 12px rgba(20,60,120,0.06),
            0 16px 32px rgba(20,60,120,0.07);
          transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
        }

        .ldr-dir-card:hover {
          transform: translateY(-5px);
          box-shadow:
            0 0 0 1px rgba(20,60,120,0.09),
            0 8px 24px rgba(20,60,120,0.1),
            0 28px 56px rgba(20,60,120,0.11);
        }

        .ldr-dir-body {
          display: flex;
          align-items: center;
          gap: 1.4rem;
          padding: 1.6rem 1.6rem 1.4rem;
        }

        .ldr-dir-photo-wrap {
          flex-shrink: 0;
          width: 100px; height: 100px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid #e8f0fe;
          box-shadow: 0 0 0 4px rgba(43,124,196,0.08);
          transition: all 0.35s ease;
        }

        .ldr-dir-card:hover .ldr-dir-photo-wrap {
          border-color: #c5d8f8;
          box-shadow: 0 0 0 5px rgba(43,124,196,0.14);
          transform: scale(1.06);
        }

        .ldr-dir-photo-wrap img {
          width: 100%; height: 100%;
          object-fit: cover;
          object-position: center top;
          transition: transform 0.4s ease;
        }

        .ldr-dir-card:hover .ldr-dir-photo-wrap img { transform: scale(1.08); }

        .ldr-dir-info { flex: 1; min-width: 0; }

        .ldr-dir-role {
          font-size: 0.58rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #2e7dd4;
          margin-bottom: 3px;
        }

        .ldr-dir-name {
          font-family: 'Fraunces', serif;
          font-size: 1.05rem;
          font-weight: 500;
          color: #0d1f3c;
          margin: 0;
          line-height: 1.3;
          transition: color 0.3s ease;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .ldr-dir-card:hover .ldr-dir-name { color: #1a5da8; }

        .ldr-dir-desc {
          font-size: 0.8rem;
          color: #607a99;
          line-height: 1.65;
          padding: 0 1.6rem 1.2rem;
          border-top: 1px solid #f0f5fc;
          padding-top: 1rem;
          transition: color 0.3s ease;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .ldr-dir-card:hover .ldr-dir-desc { color: #3a5575; }

        .ldr-dir-action {
          padding: 0.8rem 1.6rem 1.2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ldr-dir-action-link {
          font-size: 0.68rem;
          font-weight: 600;
          color: #2e7dd4;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: gap 0.3s ease;
        }

        .ldr-dir-card:hover .ldr-dir-action-link { gap: 8px; }

        /* ══ ADVISOR CARDS ══ */
        /* ✅ Added margin-bottom: 20px gap after advisory section */
        .ldr-adv-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.4rem;
          margin-bottom: 4rem;
        }

        .ldr-adv-card {
          position: relative;
          background: #ffffff;
          border-radius: 14px;
          overflow: hidden;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0;
          border: 1px solid rgba(20,60,120,0.08);
          box-shadow:
            0 4px 12px rgba(20,60,120,0.06),
            0 16px 40px rgba(20,60,120,0.08);
          transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
        }

        .ldr-adv-card:hover {
          transform: translateY(-5px);
          border-color: rgba(20,60,120,0.12);
          box-shadow:
            0 8px 24px rgba(20,60,120,0.1),
            0 28px 60px rgba(20,60,120,0.12);
        }

        .ldr-adv-card::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 50%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
          transition: left 0.6s ease;
          z-index: 1;
        }

        .ldr-adv-card:hover::before { left: 160%; }

        .ldr-adv-card::after {
          content: '';
          position: absolute;
          left: 0; top: 15%; bottom: 15%;
          width: 3px;
          background: linear-gradient(to bottom, #1a3a6b, #2e7dd4);
          border-radius: 0 3px 3px 0;
          transform: scaleY(0);
          transform-origin: center;
          transition: transform 0.4s ease;
        }

        .ldr-adv-card:hover::after { transform: scaleY(1); }

        .ldr-adv-photo {
          width: 100px; height: 100px;
          flex-shrink: 0;
          overflow: hidden;
          margin: 1.4rem 0 1.4rem 1.6rem;
          border-radius: 12px;
          box-shadow: 0 4px 14px rgba(20,60,120,0.12);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .ldr-adv-card:hover .ldr-adv-photo {
          transform: scale(1.04);
          box-shadow: 0 8px 24px rgba(20,60,120,0.18);
        }

        .ldr-adv-photo img {
          width: 100%; height: 100%;
          object-fit: cover;
          object-position: top;
          transition: transform 0.5s ease;
        }

        .ldr-adv-card:hover .ldr-adv-photo img { transform: scale(1.06); }
        .ldr-adv-photo::after { display: none; }

        .ldr-adv-body {
          flex: 1;
          padding: 1.4rem 1.6rem;
          position: relative;
          z-index: 2;
        }

        .ldr-adv-role {
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #2e7dd4;
          margin-bottom: 0.25rem;
        }

        .ldr-adv-name {
          font-family: 'Fraunces', serif;
          font-size: 1.1rem;
          font-weight: 500;
          color: #0d1f3c;
          margin: 0 0 0.5rem;
          line-height: 1.25;
          transition: color 0.3s ease;
        }

        .ldr-adv-card:hover .ldr-adv-name { color: #1a5da8; }

       .ldr-adv-desc {
  font-size: 0.8rem;
  color: #607a99;
  line-height: 1.65;
  transition: color 0.3s ease;

  display: block;          /* ✅ remove flex box clamp */
  overflow: visible;       /* ✅ allow full text */
  white-space: normal;     /* ✅ wrap text properly */
  word-break: break-word;  /* ✅ prevent overflow */
}

        .ldr-adv-card:hover .ldr-adv-desc { color: #3a5575; }

        .ldr-adv-linkedin {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.68rem;
          font-weight: 600;
          color: #2e7dd4;
          margin-top: 0.7rem;
          opacity: 0.7;
          transition: opacity 0.3s ease, gap 0.3s ease;
        }

        .ldr-adv-card:hover .ldr-adv-linkedin { opacity: 1; gap: 7px; }

        /* ══ SCROLL REVEAL ══ */
        .ldr-reveal {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .ldr-reveal.ldr-animate {
          opacity: 0;
          transform: translateY(28px);
        }

        .ldr-reveal.ldr-animate.ldr-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* ══ MOBILE ══ */
        @media (max-width: 900px) {
          .ldr-exec-grid { grid-template-columns: 1fr; }
          .ldr-dir-grid  { grid-template-columns: 1fr 1fr; }
          .ldr-dir-row2  { justify-content: center; }
          .ldr-dir-row2 .ldr-dir-card { width: calc((100% - 1.4rem) / 2); max-width: calc((100% - 1.4rem) / 2); }
          .ldr-adv-grid  { grid-template-columns: 1fr; }
        }

        @media (max-width: 600px) {
          .ldr-section { padding: 7rem 0 4rem; }
          .ldr-dir-grid { grid-template-columns: 1fr; }
          .ldr-dir-row2 { flex-direction: column; }
          .ldr-dir-row2 .ldr-dir-card { width: 100%; max-width: 100%; }
          .ldr-exec-body { flex-direction: column; }
          .ldr-exec-photo { width: 100px; height: 100px; }
          .ldr-adv-photo { width: 100px; height: 100px; }
        }
      </style>

      <div class="ldr-dots">
        <div class="ldr-dot"></div>
        <div class="ldr-dot"></div>
        <div class="ldr-dot"></div>
      </div>

      <div class="ldr-container">

        <div class="ldr-hero ldr-reveal">
          <div class="ldr-tag">
            <span class="ldr-tag-dash"></span>
            The People Behind The Vision
            <span class="ldr-tag-dash"></span>
          </div>
          <h2 class="ldr-hero-title">
            Board of
            <strong>Leadership</strong>
          </h2>
        </div>

        <div class="ldr-board-label ldr-reveal">
          <span class="ldr-board-label-text">Executive Board</span>
          <span class="ldr-board-label-line"></span>
        </div>

        <div class="ldr-exec-grid ldr-reveal">
          <a href="https://www.linkedin.com/in/achuth-gowda-mrics-88b9a26/" target="_blank" class="ldr-exec-card">
            <div class="ldr-exec-stripe"></div>
            <div class="ldr-exec-body">
              <div class="ldr-exec-photo">
                <img src="${achut}" alt="Mr. Achuth Gowda" loading="lazy" />
              </div>
              <div class="ldr-exec-info">
                <div class="ldr-exec-role">Managing Director</div>
                <h3 class="ldr-exec-name">Mr. Achuth Gowda</h3>
                <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Sovereign Shield.</strong> With deep roots in Karnataka's political and bureaucratic landscape, he ensures your entry is frictionless. He unlocks the approvals that others cannot.</p>
              </div>
            </div>
            <div class="ldr-exec-footer">
              <span class="ldr-exec-linkedin">
                <i class="ldr-exec-linkedin-icon">in</i> View Profile
              </span>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/srinivas-katharguppe-subbaramaiah-a192522" target="_blank" class="ldr-exec-card">
            <div class="ldr-exec-stripe"></div>
            <div class="ldr-exec-body">
              <div class="ldr-exec-photo">
                <img src="${srinivas}" alt="Dr. Srinivas" loading="lazy" />
              </div>
              <div class="ldr-exec-info">
                <div class="ldr-exec-role">CEO & Chief Technologist</div>
                <h3 class="ldr-exec-name">Dr. Srinivas</h3>
                <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Practitioner.</strong> A veteran of building GCCs (Aspect, etc.), Dr. Srinivas doesn't speak Real Estate; he speaks AI & Architecture. He ensures your lab is future-ready.</p>
              </div>
            </div>
            <div class="ldr-exec-footer">
              <span class="ldr-exec-linkedin">
                <i class="ldr-exec-linkedin-icon">in</i> View Profile
              </span>
            </div>
          </a>
        </div>

        <div class="ldr-board-label ldr-reveal">
          <span class="ldr-board-label-text">Board of Advisory</span>
          <span class="ldr-board-label-line"></span>
        </div>

        <div class="ldr-adv-grid ldr-reveal">
          ${advCard(damodaran, "Damodaran Subramanian", "Strategic Advisor", "Senior technology leader with 25+ years in aerospace, defence, and semiconductor engineering, driving VLSI and embedded innovation while advancing AI-led transformation and technology-driven GCC models.", "https://www.linkedin.com/in/damodaran-subramanian-a0179014/")}
          ${advCard(thanuj, "Thanuj Madan", "Strategic Advisor", "Global business leader with 20+ years of experience building and scaling technology enterprises across international markets. Expert in cross-border market entry, strategic sales, and GCC expansion.", "https://www.linkedin.com/in/thanuj-madan-b9a377198/")}
          ${advCard(Rajaram, "Mr. Rajaram Munuswamy", "Strategic Advisor", "Global diaspora leader and international relations expert, serving as President of GOPIO France and former Secretary General of GOPIO International, driving entrepreneurship through IFIN Global Group while strengthening Indo-French economic, cultural, and innovation partnerships.", "https://www.linkedin.com/in/rajaram-munuswamy-b2abab51/")}
          ${advCard(Prakash, "Dr. Prakash", "Strategic Advisor", "Former Deputy Commissioner with extensive expertise in government administration and public policy, bringing deep knowledge of regulatory frameworks, revenue systems, and institutional processes to streamline approvals, ensure compliance, and enable seamless establishment and scaling of Global Capability Centers (GCCs).", "https://www.linkedin.com/in/g-c-prakash-630656348/")}
        </div>

        <div class="ldr-board-label ldr-reveal">
          <span class="ldr-board-label-text">Directors</span>
          <span class="ldr-board-label-line"></span>
        </div>

        <!-- ✅ 3 cards in first row, 2 centered in second row -->
        <div class="ldr-dir-grid ldr-reveal">

          ${dirCard(suhasini, "Suhasini Deshpande", "Director", "HR Transformation Leader and GCC Capability Architect with 20+ years of experience in talent acquisition, culture design, and leadership development.", "https://www.linkedin.com/in/suhasini-deshpande-a6639711/")}
          ${dirCard(shubhalaxmi, "ShubaLaxmi P Alva", "Director", "Integrated Facility Management leader experienced in delivering 24/7 enterprise facility services, operational excellence, compliance management, and client-focused service delivery.", "https://www.linkedin.com/in/shubha-laxmi-23b91b24b/")}
          ${dirCard(pramod, "Pramod GP", "Director", "Commercial real estate leader with expertise in transaction advisory, leasing strategy, investment guidance, and delivering data-driven workspace solutions for enterprise growth.", "https://www.linkedin.com/in/pramod-gp-3805a592/")}

          <div class="ldr-dir-row2">
            ${dirCard(lingaraju, "Lingaraju M", "Director", "Versatile IT leader with experience in IT management, systems delivery, and business-oriented technology solutions. Known for implementing robust IT strategies and enabling scalable growth.", "https://www.linkedin.com/in/abhi-raj-0872a0112/")}
            ${dirCard(sujith, "Sujith K V", "Director", "Versatile business leader with experience across sales, operations, management, and digital strategy. Known for launching ventures, driving growth, and building execution models.", "https://www.linkedin.com/in/k-v-sujith-a2a300147/")}
             ${dirCard(paniraj, "Paniraj Halige", "Director", "Specializing in turnkey project execution and corporate workspace development. Plays a key role in business growth and client relationships. Based in Bengaluru, known for delivering high-quality and innovative project solutions.", "https://www.linkedin.com/in/paniraj-gowda-halige-b40b5916/")}
          </div>

        </div>

      </div>

      <script>
        (function() {
          function initLdr() {
            const els = document.querySelectorAll('.ldr-reveal');
            if (!els.length || !('IntersectionObserver' in window)) return;
            els.forEach(el => el.classList.add('ldr-animate'));
            const obs = new IntersectionObserver((entries) => {
              entries.forEach((e, i) => {
                if (e.isIntersecting) {
                  setTimeout(() => e.target.classList.add('ldr-in'), i * 110);
                  obs.unobserve(e.target);
                }
              });
            }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' });
            els.forEach(el => obs.observe(el));
          }
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initLdr);
          } else {
            setTimeout(initLdr, 0);
          }
        })();
      </script>

    </section>
  `;
}

function dirCard(image, name, role, desc, link) {
  return `
    <a href="${link}" target="_blank" class="ldr-dir-card">
      <div class="ldr-dir-body">
        <div class="ldr-dir-photo-wrap">
          <img src="${image}" alt="${name}" loading="lazy" />
        </div>
        <div class="ldr-dir-info">
          <div class="ldr-dir-role">${role}</div>
          <h3 class="ldr-dir-name">${name}</h3>
        </div>
      </div>
      <p class="ldr-dir-desc">${desc}</p>
      <div class="ldr-dir-action">
        <span class="ldr-dir-action-link">View on LinkedIn →</span>
      </div>
    </a>
  `;
}

function advCard(image, name, role, desc, link) {
  return `
    <a href="${link}" target="_blank" class="ldr-adv-card">
      <div class="ldr-adv-photo">
        <img src="${image}" alt="${name}" loading="lazy" />
      </div>
      <div class="ldr-adv-body">
        <div class="ldr-adv-role">${role}</div>
        <h3 class="ldr-adv-name">${name}</h3>
        <p class="ldr-adv-desc">${desc}</p>
        <div class="ldr-adv-linkedin">→ View LinkedIn Profile</div>
      </div>
    </a>
  `;
}










//=======>> adding two more advisories




// import achut from '../assets/people/achutsir.jpeg'
// import srinivas from '../assets/people/srinivassir.jpeg'
// import lingaraju from '../assets/people/lingaraju2.png'
// import sujith from '../assets/people/sujit.jpeg'
// import suhasini from '../assets/people/suhasini.jpeg'
// import damodaran from '../assets/people/damodaran.jpeg'
// import thanuj from '../assets/people/tanujmadan.jpeg'
// import paniraj from '../assets/people/paniraj.jpeg'

// import pramod from '../assets/people/pramod.png'
// import shubhalaxmi from '../assets/people/Shubhalaxmi.png'

// export function renderLeadership() {
//   return `
//     <section id="leadership" class="ldr-section">
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,300;1,500&family=Manrope:wght@300;400;500;600;700&display=swap');

//         .ldr-section {
//           position: relative;
//           padding: 9rem 0 6rem;
//           background: #fafbfe;
//           font-family: 'Manrope', sans-serif;
//           overflow: hidden;
//         }

//         .ldr-section::before {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background: linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 60%, #1e4d8c 100%);
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//         }

//         .ldr-section::after {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//           pointer-events: none;
//         }

//         .ldr-dots {
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           z-index: 1;
//           pointer-events: none;
//           overflow: hidden;
//         }

//         .ldr-dot {
//           position: absolute;
//           border-radius: 50%;
//           background: rgba(255,255,255,0.06);
//           animation: ldrDotFloat linear infinite;
//         }

//         .ldr-dot:nth-child(1) { width:280px;height:280px; top:-80px; left:10%;  animation-duration:20s; }
//         .ldr-dot:nth-child(2) { width:180px;height:180px; top:30px;  right:15%; animation-duration:26s; animation-delay:-8s; }
//         .ldr-dot:nth-child(3) { width:120px;height:120px; top:10px;  left:55%;  animation-duration:18s; animation-delay:-4s; }

//         @keyframes ldrDotFloat {
//           0%,100% { transform: translateY(0) scale(1); }
//           50%      { transform: translateY(20px) scale(1.04); }
//         }

//         .ldr-container {
//           position: relative;
//           z-index: 3;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         .ldr-hero {
//           text-align: center;
//           padding-bottom: 5rem;
//         }

//         .ldr-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 0.68rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #7eb8f7;
//           margin-bottom: 1.4rem;
//         }

//         .ldr-tag-dash {
//           width: 28px; height: 1px;
//           background: #7eb8f7;
//           display: inline-block;
//         }

//         .ldr-hero-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(3rem, 7vw, 5.5rem);
//           font-weight: 300;
//           color: #ffffff;
//           line-height: 1.05;
//           margin-bottom: 1.2rem;
//           letter-spacing: -0.02em;
//         }

//         .ldr-hero-title strong {
//           font-weight: 700;
//           font-style: italic;
//           display: block;
//           background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .ldr-board-label {
//           display: flex;
//           align-items: center;
//           gap: 1.2rem;
//           margin: 0 0 2rem;
//         }

//         .ldr-board-label-text {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #1a3a6b;
//           white-space: nowrap;
//           background: #e8f0fe;
//           border: 1px solid #c5d8f8;
//           padding: 5px 14px;
//           border-radius: 100px;
//         }

//         .ldr-board-label-line {
//           flex: 1;
//           height: 1px;
//           background: linear-gradient(90deg, #c5d8f8, transparent);
//         }

//         /* ══ EXECUTIVE CARDS ══ */
//         .ldr-exec-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.5rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-exec-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 20px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.07),
//             0 8px 24px rgba(20,60,120,0.08),
//             0 32px 64px rgba(20,60,120,0.1);
//           transition: transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover {
//           transform: translateY(-8px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.1),
//             0 16px 40px rgba(20,60,120,0.12),
//             0 48px 96px rgba(20,60,120,0.15);
//         }

//         .ldr-exec-card:nth-child(1) .ldr-exec-stripe { background: linear-gradient(90deg, #0d1f3c, #1e4d8c); }
//         .ldr-exec-card:nth-child(2) .ldr-exec-stripe { background: linear-gradient(90deg, #1e4d8c, #2e7dd4); }

//         .ldr-exec-stripe { height: 6px; width: 100%; }

//         .ldr-exec-body {
//           display: flex;
//           gap: 1.8rem;
//           padding: 2.2rem 2.2rem 2.4rem;
//           align-items: flex-start;
//         }

//         .ldr-exec-photo {
//           flex-shrink: 0;
//           width: 120px; height: 120px;
//           border-radius: 16px;
//           overflow: hidden;
//           box-shadow: 0 4px 12px rgba(20,60,120,0.15), 0 0 0 3px #f0f5ff;
//           transition: transform 0.4s ease, box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo {
//           transform: scale(1.04);
//           box-shadow: 0 8px 24px rgba(20,60,120,0.22), 0 0 0 4px #dce8ff;
//         }

//         .ldr-exec-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.5s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo img { transform: scale(1.06); }

//         .ldr-exec-info { flex: 1; min-width: 0; }

//         .ldr-exec-role {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.3rem;
//         }

//         .ldr-exec-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.55rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.8rem;
//           line-height: 1.2;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-name { color: #1a5da8; }

//         .ldr-exec-desc {
//           font-size: 0.88rem;
//           color: #607a99;
//           line-height: 1.75;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-desc { color: #3a5575; }

//         .ldr-exec-footer {
//           padding: 0 2.2rem 1.8rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-exec-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 0.72rem;
//           font-weight: 600;
//           color: #0a66c2;
//           background: rgba(10,102,194,0.07);
//           border: 1px solid rgba(10,102,194,0.15);
//           padding: 5px 12px 5px 8px;
//           border-radius: 100px;
//           transition: all 0.3s ease;
//         }

//         .ldr-exec-linkedin:hover {
//           background: rgba(10,102,194,0.12);
//           border-color: rgba(10,102,194,0.3);
//         }

//         .ldr-exec-linkedin-icon {
//           width: 16px; height: 16px;
//           background: #0a66c2;
//           border-radius: 3px;
//           display: inline-flex; align-items: center; justify-content: center;
//           font-size: 0.6rem;
//           color: white;
//           font-weight: 800;
//           font-style: normal;
//         }

//         /* ══ DIRECTOR CARDS ══ */
//         /* ✅ Outer wrapper to allow centering of last row */
//         .ldr-dir-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 1.4rem;
//           margin-bottom: 4rem;
//         }

//         /* ✅ Last 2 cards centered using a sub-row wrapper */
//         .ldr-dir-row2 {
//           grid-column: 1 / -1;
//           display: flex;
//           justify-content: center;
//           gap: 1.4rem;
//         }

//         .ldr-dir-row2 .ldr-dir-card {
//           width: calc((100% - 1.4rem) / 3);
//           max-width: calc((100% - 1.4rem) / 3);
//         }

//         .ldr-dir-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 14px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.06),
//             0 4px 12px rgba(20,60,120,0.06),
//             0 16px 32px rgba(20,60,120,0.07);
//           transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
//         }

//         .ldr-dir-card:hover {
//           transform: translateY(-5px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.09),
//             0 8px 24px rgba(20,60,120,0.1),
//             0 28px 56px rgba(20,60,120,0.11);
//         }

//         .ldr-dir-body {
//           display: flex;
//           align-items: center;
//           gap: 1.4rem;
//           padding: 1.6rem 1.6rem 1.4rem;
//         }

//         .ldr-dir-photo-wrap {
//           flex-shrink: 0;
//           width: 100px; height: 100px;
//           border-radius: 50%;
//           overflow: hidden;
//           border: 3px solid #e8f0fe;
//           box-shadow: 0 0 0 4px rgba(43,124,196,0.08);
//           transition: all 0.35s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-photo-wrap {
//           border-color: #c5d8f8;
//           box-shadow: 0 0 0 5px rgba(43,124,196,0.14);
//           transform: scale(1.06);
//         }

//         .ldr-dir-photo-wrap img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           object-position: center top;
//           transition: transform 0.4s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-photo-wrap img { transform: scale(1.08); }

//         .ldr-dir-info { flex: 1; min-width: 0; }

//         .ldr-dir-role {
//           font-size: 0.58rem;
//           font-weight: 700;
//           letter-spacing: 0.16em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 3px;
//         }

//         .ldr-dir-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.05rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0;
//           line-height: 1.3;
//           transition: color 0.3s ease;
//           white-space: nowrap;
//           overflow: hidden;
//           text-overflow: ellipsis;
//         }

//         .ldr-dir-card:hover .ldr-dir-name { color: #1a5da8; }

//         .ldr-dir-desc {
//           font-size: 0.8rem;
//           color: #607a99;
//           line-height: 1.65;
//           padding: 0 1.6rem 1.2rem;
//           border-top: 1px solid #f0f5fc;
//           padding-top: 1rem;
//           transition: color 0.3s ease;
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         .ldr-dir-card:hover .ldr-dir-desc { color: #3a5575; }

//         .ldr-dir-action {
//           padding: 0.8rem 1.6rem 1.2rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-dir-action-link {
//           font-size: 0.68rem;
//           font-weight: 600;
//           color: #2e7dd4;
//           display: flex;
//           align-items: center;
//           gap: 4px;
//           transition: gap 0.3s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-action-link { gap: 8px; }

//         /* ══ ADVISOR CARDS ══ */
//         /* ✅ Added margin-bottom: 20px gap after advisory section */
//         .ldr-adv-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.4rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-adv-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 14px;
//           overflow: hidden;
//           text-decoration: none;
//           display: flex;
//           align-items: center;
//           gap: 0;
//           border: 1px solid rgba(20,60,120,0.08);
//           box-shadow:
//             0 4px 12px rgba(20,60,120,0.06),
//             0 16px 40px rgba(20,60,120,0.08);
//           transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
//         }

//         .ldr-adv-card:hover {
//           transform: translateY(-5px);
//           border-color: rgba(20,60,120,0.12);
//           box-shadow:
//             0 8px 24px rgba(20,60,120,0.1),
//             0 28px 60px rgba(20,60,120,0.12);
//         }

//         .ldr-adv-card::before {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 50%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
//           transition: left 0.6s ease;
//           z-index: 1;
//         }

//         .ldr-adv-card:hover::before { left: 160%; }

//         .ldr-adv-card::after {
//           content: '';
//           position: absolute;
//           left: 0; top: 15%; bottom: 15%;
//           width: 3px;
//           background: linear-gradient(to bottom, #1a3a6b, #2e7dd4);
//           border-radius: 0 3px 3px 0;
//           transform: scaleY(0);
//           transform-origin: center;
//           transition: transform 0.4s ease;
//         }

//         .ldr-adv-card:hover::after { transform: scaleY(1); }

//         .ldr-adv-photo {
//           width: 100px; height: 100px;
//           flex-shrink: 0;
//           overflow: hidden;
//           margin: 1.4rem 0 1.4rem 1.6rem;
//           border-radius: 12px;
//           box-shadow: 0 4px 14px rgba(20,60,120,0.12);
//           transition: transform 0.4s ease, box-shadow 0.4s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-photo {
//           transform: scale(1.04);
//           box-shadow: 0 8px 24px rgba(20,60,120,0.18);
//         }

//         .ldr-adv-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           object-position: top;
//           transition: transform 0.5s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-photo img { transform: scale(1.06); }
//         .ldr-adv-photo::after { display: none; }

//         .ldr-adv-body {
//           flex: 1;
//           padding: 1.4rem 1.6rem;
//           position: relative;
//           z-index: 2;
//         }

//         .ldr-adv-role {
//           font-size: 0.6rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.25rem;
//         }

//         .ldr-adv-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.1rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.5rem;
//           line-height: 1.25;
//           transition: color 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-name { color: #1a5da8; }

//         .ldr-adv-desc {
//           font-size: 0.8rem;
//           color: #607a99;
//           line-height: 1.65;
//           transition: color 0.3s ease;
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         .ldr-adv-card:hover .ldr-adv-desc { color: #3a5575; }

//         .ldr-adv-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 4px;
//           font-size: 0.68rem;
//           font-weight: 600;
//           color: #2e7dd4;
//           margin-top: 0.7rem;
//           opacity: 0.7;
//           transition: opacity 0.3s ease, gap 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-linkedin { opacity: 1; gap: 7px; }

//         /* ══ SCROLL REVEAL ══ */
//         .ldr-reveal {
//           opacity: 1;
//           transform: translateY(0);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .ldr-reveal.ldr-animate {
//           opacity: 0;
//           transform: translateY(28px);
//         }

//         .ldr-reveal.ldr-animate.ldr-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* ══ MOBILE ══ */
//         @media (max-width: 900px) {
//           .ldr-exec-grid { grid-template-columns: 1fr; }
//           .ldr-dir-grid  { grid-template-columns: 1fr 1fr; }
//           .ldr-dir-row2  { justify-content: center; }
//           .ldr-dir-row2 .ldr-dir-card { width: calc((100% - 1.4rem) / 2); max-width: calc((100% - 1.4rem) / 2); }
//           .ldr-adv-grid  { grid-template-columns: 1fr; }
//         }

//         @media (max-width: 600px) {
//           .ldr-section { padding: 7rem 0 4rem; }
//           .ldr-dir-grid { grid-template-columns: 1fr; }
//           .ldr-dir-row2 { flex-direction: column; }
//           .ldr-dir-row2 .ldr-dir-card { width: 100%; max-width: 100%; }
//           .ldr-exec-body { flex-direction: column; }
//           .ldr-exec-photo { width: 100px; height: 100px; }
//           .ldr-adv-photo { width: 100px; height: 100px; }
//         }
//       </style>

//       <div class="ldr-dots">
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//       </div>

//       <div class="ldr-container">

//         <div class="ldr-hero ldr-reveal">
//           <div class="ldr-tag">
//             <span class="ldr-tag-dash"></span>
//             The People Behind The Vision
//             <span class="ldr-tag-dash"></span>
//           </div>
//           <h2 class="ldr-hero-title">
//             Board of
//             <strong>Leadership</strong>
//           </h2>
//         </div>

//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Executive Board</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-exec-grid ldr-reveal">
//           <a href="https://www.linkedin.com/in/achuth-gowda-mrics-88b9a26/" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${achut}" alt="Mr. Achuth Gowda" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">Managing Director</div>
//                 <h3 class="ldr-exec-name">Mr. Achuth Gowda</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Sovereign Shield.</strong> With deep roots in Karnataka's political and bureaucratic landscape, he ensures your entry is frictionless. He unlocks the approvals that others cannot.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//           <a href="https://www.linkedin.com/in/srinivas-katharguppe-subbaramaiah-a192522" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${srinivas}" alt="Dr. Srinivas" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">CEO & Chief Technologist</div>
//                 <h3 class="ldr-exec-name">Dr. Srinivas</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Practitioner.</strong> A veteran of building GCCs (Aspect, etc.), Dr. Srinivas doesn't speak Real Estate; he speaks AI & Architecture. He ensures your lab is future-ready.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>
//         </div>

//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Board of Advisory123</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-adv-grid ldr-reveal">
//           ${advCard(damodaran, "Damodaran Subramanian", "Strategic Advisor", "Senior technology leader with 25+ years in aerospace, defence, and semiconductor engineering, driving VLSI and embedded innovation while advancing AI-led transformation and technology-driven GCC models.", "https://www.linkedin.com/in/damodaran-subramanian-a0179014/")}
//           ${advCard(thanuj, "Thanuj Madan", "Strategic Advisor", "Global business leader with 20+ years of experience building and scaling technology enterprises across international markets. Expert in cross-border market entry, strategic sales, and GCC expansion.", "https://www.linkedin.com/in/thanuj-madan-b9a377198/")}
//         </div>

//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Directors123</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <!-- ✅ 3 cards in first row, 2 centered in second row -->
//         <div class="ldr-dir-grid ldr-reveal">

//           ${dirCard(suhasini, "Suhasini Deshpande", "Director", "HR Transformation Leader and GCC Capability Architect with 20+ years of experience in talent acquisition, culture design, and leadership development.", "https://www.linkedin.com/in/suhasini-deshpande-a6639711/")}
//           ${dirCard(shubhalaxmi, "ShubaLaxmi P Alva", "Director", "Integrated Facility Management leader experienced in delivering 24/7 enterprise facility services, operational excellence, compliance management, and client-focused service delivery.", "https://www.linkedin.com/in/shubha-laxmi-23b91b24b/")}
//           ${dirCard(pramod, "Pramod GP", "Director", "Commercial real estate leader with expertise in transaction advisory, leasing strategy, investment guidance, and delivering data-driven workspace solutions for enterprise growth.", "https://www.linkedin.com/in/pramod-gp-3805a592/")}

//           <div class="ldr-dir-row2">
//             ${dirCard(lingaraju, "Lingaraju M", "Director", "Versatile IT leader with experience in IT management, systems delivery, and business-oriented technology solutions. Known for implementing robust IT strategies and enabling scalable growth.", "https://www.linkedin.com/in/abhi-raj-0872a0112/")}
//             ${dirCard(sujith, "Sujith K V", "Director", "Versatile business leader with experience across sales, operations, management, and digital strategy. Known for launching ventures, driving growth, and building execution models.", "https://www.linkedin.com/in/k-v-sujith-a2a300147/")}
//              ${dirCard(paniraj, "Paniraj Halige", "Director", "Specializing in turnkey project execution and corporate workspace development. Plays a key role in business growth and client relationships. Based in Bengaluru, known for delivering high-quality and innovative project solutions.", "https://www.linkedin.com/in/paniraj-gowda-halige-b40b5916/")}
//           </div>

//         </div>

//       </div>

//       <script>
//         (function() {
//           function initLdr() {
//             const els = document.querySelectorAll('.ldr-reveal');
//             if (!els.length || !('IntersectionObserver' in window)) return;
//             els.forEach(el => el.classList.add('ldr-animate'));
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('ldr-in'), i * 110);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' });
//             els.forEach(el => obs.observe(el));
//           }
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initLdr);
//           } else {
//             setTimeout(initLdr, 0);
//           }
//         })();
//       </script>

//     </section>
//   `;
// }

// function dirCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-dir-card">
//       <div class="ldr-dir-body">
//         <div class="ldr-dir-photo-wrap">
//           <img src="${image}" alt="${name}" loading="lazy" />
//         </div>
//         <div class="ldr-dir-info">
//           <div class="ldr-dir-role">${role}</div>
//           <h3 class="ldr-dir-name">${name}</h3>
//         </div>
//       </div>
//       <p class="ldr-dir-desc">${desc}</p>
//       <div class="ldr-dir-action">
//         <span class="ldr-dir-action-link">View on LinkedIn →</span>
//       </div>
//     </a>
//   `;
// }

// function advCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-adv-card">
//       <div class="ldr-adv-photo">
//         <img src="${image}" alt="${name}" loading="lazy" />
//       </div>
//       <div class="ldr-adv-body">
//         <div class="ldr-adv-role">${role}</div>
//         <h3 class="ldr-adv-name">${name}</h3>
//         <p class="ldr-adv-desc">${desc}</p>
//         <div class="ldr-adv-linkedin">→ View LinkedIn Profile</div>
//       </div>
//     </a>
//   `;
// }








//=======>> Old one 


// import achut from '../assets/people/achutsir.jpeg'
// import srinivas from '../assets/people/srinivassir.jpeg'
// import lingaraju from '../assets/people/lingaraju2.png'
// import sujith from '../assets/people/sujit.jpeg'
// import suhasini from '../assets/people/suhasini.jpeg'
// import damodaran from '../assets/people/damodaran.jpeg'
// import thanuj from '../assets/people/tanujmadan.jpeg'

// import pramod from '../assets/people/pramod.png'
// import shubhalaxmi from '../assets/people/Shubhalaxmi.png'

// export function renderLeadership() {
//   return `
//     <section id="leadership" class="ldr-section">
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,300;1,500&family=Manrope:wght@300;400;500;600;700&display=swap');

//         .ldr-section {
//           position: relative;
//           padding: 9rem 0 6rem;
//           background: #fafbfe;
//           font-family: 'Manrope', sans-serif;
//           overflow: hidden;
//         }

//         .ldr-section::before {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background: linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 60%, #1e4d8c 100%);
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//         }

//         .ldr-section::after {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//           pointer-events: none;
//         }

//         .ldr-dots {
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           z-index: 1;
//           pointer-events: none;
//           overflow: hidden;
//         }

//         .ldr-dot {
//           position: absolute;
//           border-radius: 50%;
//           background: rgba(255,255,255,0.06);
//           animation: ldrDotFloat linear infinite;
//         }

//         .ldr-dot:nth-child(1) { width:280px;height:280px; top:-80px; left:10%;  animation-duration:20s; }
//         .ldr-dot:nth-child(2) { width:180px;height:180px; top:30px;  right:15%; animation-duration:26s; animation-delay:-8s; }
//         .ldr-dot:nth-child(3) { width:120px;height:120px; top:10px;  left:55%;  animation-duration:18s; animation-delay:-4s; }

//         @keyframes ldrDotFloat {
//           0%,100% { transform: translateY(0) scale(1); }
//           50%      { transform: translateY(20px) scale(1.04); }
//         }

//         .ldr-container {
//           position: relative;
//           z-index: 3;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         .ldr-hero {
//           text-align: center;
//           padding-bottom: 5rem;
//         }

//         .ldr-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 0.68rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #7eb8f7;
//           margin-bottom: 1.4rem;
//         }

//         .ldr-tag-dash {
//           width: 28px; height: 1px;
//           background: #7eb8f7;
//           display: inline-block;
//         }

//         .ldr-hero-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(3rem, 7vw, 5.5rem);
//           font-weight: 300;
//           color: #ffffff;
//           line-height: 1.05;
//           margin-bottom: 1.2rem;
//           letter-spacing: -0.02em;
//         }

//         .ldr-hero-title strong {
//           font-weight: 700;
//           font-style: italic;
//           display: block;
//           background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .ldr-hero-sub {
//           color: rgba(180,210,255,0.7);
//           font-size: 0.95rem;
//           max-width: 500px;
//           margin: 0 auto;
//           line-height: 1.7;
//           font-weight: 300;
//         }

//         .ldr-board-label {
//           display: flex;
//           align-items: center;
//           gap: 1.2rem;
//           margin: 0 0 2rem;
//         }

//         .ldr-board-label-text {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #1a3a6b;
//           white-space: nowrap;
//           background: #e8f0fe;
//           border: 1px solid #c5d8f8;
//           padding: 5px 14px;
//           border-radius: 100px;
//         }

//         .ldr-board-label-line {
//           flex: 1;
//           height: 1px;
//           background: linear-gradient(90deg, #c5d8f8, transparent);
//         }

//         /* ══ EXECUTIVE CARDS ══ */
//         .ldr-exec-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.5rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-exec-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 20px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.07),
//             0 8px 24px rgba(20,60,120,0.08),
//             0 32px 64px rgba(20,60,120,0.1);
//           transition: transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover {
//           transform: translateY(-8px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.1),
//             0 16px 40px rgba(20,60,120,0.12),
//             0 48px 96px rgba(20,60,120,0.15);
//         }

//         .ldr-exec-card:nth-child(1) .ldr-exec-stripe { background: linear-gradient(90deg, #0d1f3c, #1e4d8c); }
//         .ldr-exec-card:nth-child(2) .ldr-exec-stripe { background: linear-gradient(90deg, #1e4d8c, #2e7dd4); }

//         .ldr-exec-stripe {
//           height: 6px;
//           width: 100%;
//         }

//         .ldr-exec-body {
//           display: flex;
//           gap: 1.8rem;
//           padding: 2.2rem 2.2rem 2.4rem;
//           align-items: flex-start;
//         }

//         /* ✅ EXEC PHOTO: 120x120 */
//         .ldr-exec-photo {
//           flex-shrink: 0;
//           width: 120px; height: 120px;
//           border-radius: 16px;
//           overflow: hidden;
//           box-shadow:
//             0 4px 12px rgba(20,60,120,0.15),
//             0 0 0 3px #f0f5ff;
//           transition: transform 0.4s ease, box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo {
//           transform: scale(1.04);
//           box-shadow:
//             0 8px 24px rgba(20,60,120,0.22),
//             0 0 0 4px #dce8ff;
//         }

//         .ldr-exec-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.5s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo img { transform: scale(1.06); }

//         .ldr-exec-info { flex: 1; min-width: 0; }

//         .ldr-exec-role {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.3rem;
//         }

//         .ldr-exec-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.55rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.8rem;
//           line-height: 1.2;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-name { color: #1a5da8; }

//         .ldr-exec-desc {
//           font-size: 0.88rem;
//           color: #607a99;
//           line-height: 1.75;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-desc { color: #3a5575; }

//         .ldr-exec-footer {
//           padding: 0 2.2rem 1.8rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-exec-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 0.72rem;
//           font-weight: 600;
//           color: #0a66c2;
//           background: rgba(10,102,194,0.07);
//           border: 1px solid rgba(10,102,194,0.15);
//           padding: 5px 12px 5px 8px;
//           border-radius: 100px;
//           transition: all 0.3s ease;
//         }

//         .ldr-exec-linkedin:hover {
//           background: rgba(10,102,194,0.12);
//           border-color: rgba(10,102,194,0.3);
//         }

//         .ldr-exec-linkedin-icon {
//           width: 16px; height: 16px;
//           background: #0a66c2;
//           border-radius: 3px;
//           display: inline-flex; align-items: center; justify-content: center;
//           font-size: 0.6rem;
//           color: white;
//           font-weight: 800;
//           font-style: normal;
//         }

//         /* ══ DIRECTOR CARDS ══ */
//         .ldr-dir-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 1.4rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-dir-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 14px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.06),
//             0 4px 12px rgba(20,60,120,0.06),
//             0 16px 32px rgba(20,60,120,0.07);
//           transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
//         }

//         .ldr-dir-card:hover {
//           transform: translateY(-5px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.09),
//             0 8px 24px rgba(20,60,120,0.1),
//             0 28px 56px rgba(20,60,120,0.11);
//         }

//         .ldr-dir-body {
//           display: flex;
//           align-items: center;
//           gap: 1.4rem;
//           padding: 1.6rem 1.6rem 1.4rem;
//         }

//         /* ✅ DIR PHOTO: 100x100 */
//         .ldr-dir-photo-wrap {
//           flex-shrink: 0;
//           width: 100px; height: 100px;
//           border-radius: 50%;
//           overflow: hidden;
//           border: 3px solid #e8f0fe;
//           box-shadow: 0 0 0 4px rgba(43,124,196,0.08);
//           transition: all 0.35s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-photo-wrap {
//           border-color: #c5d8f8;
//           box-shadow: 0 0 0 5px rgba(43,124,196,0.14);
//           transform: scale(1.06);
//         }

//         .ldr-dir-photo-wrap img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           object-position: center top;
//           transition: transform 0.4s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-photo-wrap img { transform: scale(1.08); }

//         .ldr-dir-info { flex: 1; min-width: 0; }

//         .ldr-dir-role {
//           font-size: 0.58rem;
//           font-weight: 700;
//           letter-spacing: 0.16em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 3px;
//         }

//         .ldr-dir-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.05rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0;
//           line-height: 1.3;
//           transition: color 0.3s ease;
//           white-space: nowrap;
//           overflow: hidden;
//           text-overflow: ellipsis;
//         }

//         .ldr-dir-card:hover .ldr-dir-name { color: #1a5da8; }

//         .ldr-dir-desc {
//           font-size: 0.8rem;
//           color: #607a99;
//           line-height: 1.65;
//           padding: 0 1.6rem 1.2rem;
//           border-top: 1px solid #f0f5fc;
//           padding-top: 1rem;
//           transition: color 0.3s ease;
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         .ldr-dir-card:hover .ldr-dir-desc { color: #3a5575; }

//         .ldr-dir-action {
//           padding: 0.8rem 1.6rem 1.2rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-dir-action-link {
//           font-size: 0.68rem;
//           font-weight: 600;
//           color: #2e7dd4;
//           display: flex;
//           align-items: center;
//           gap: 4px;
//           transition: gap 0.3s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-action-link { gap: 8px; }

//         /* ══ ADVISOR CARDS ══ */
//         .ldr-adv-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.4rem;
//         }

//         .ldr-adv-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 14px;
//           overflow: hidden;
//           text-decoration: none;
//           display: flex;
//           align-items: center;
//           gap: 0;
//           border: 1px solid rgba(20,60,120,0.08);
//           box-shadow:
//             0 4px 12px rgba(20,60,120,0.06),
//             0 16px 40px rgba(20,60,120,0.08);
//           transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
//         }

//         .ldr-adv-card:hover {
//           transform: translateY(-5px);
//           border-color: rgba(20,60,120,0.12);
//           box-shadow:
//             0 8px 24px rgba(20,60,120,0.1),
//             0 28px 60px rgba(20,60,120,0.12);
//         }

//         .ldr-adv-card::before {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 50%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
//           transition: left 0.6s ease;
//           z-index: 1;
//         }

//         .ldr-adv-card:hover::before { left: 160%; }

//         .ldr-adv-card::after {
//           content: '';
//           position: absolute;
//           left: 0; top: 15%; bottom: 15%;
//           width: 3px;
//           background: linear-gradient(to bottom, #1a3a6b, #2e7dd4);
//           border-radius: 0 3px 3px 0;
//           transform: scaleY(0);
//           transform-origin: center;
//           transition: transform 0.4s ease;
//         }

//         .ldr-adv-card:hover::after { transform: scaleY(1); }

//         /* ✅ ADV PHOTO: 100x100 */
//         .ldr-adv-photo {
//           width: 100px; height: 100px;
//           flex-shrink: 0;
//           overflow: hidden;
//           margin: 1.4rem 0 1.4rem 1.6rem;
//           border-radius: 12px;
//           box-shadow: 0 4px 14px rgba(20,60,120,0.12);
//           transition: transform 0.4s ease, box-shadow 0.4s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-photo {
//           transform: scale(1.04);
//           box-shadow: 0 8px 24px rgba(20,60,120,0.18);
//         }

//         .ldr-adv-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           object-position: top;
//           transition: transform 0.5s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-photo img { transform: scale(1.06); }

//         .ldr-adv-photo::after { display: none; }

//         .ldr-adv-body {
//           flex: 1;
//           padding: 1.4rem 1.6rem;
//           position: relative;
//           z-index: 2;
//         }

//         .ldr-adv-role {
//           font-size: 0.6rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.25rem;
//         }

//         .ldr-adv-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.1rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.5rem;
//           line-height: 1.25;
//           transition: color 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-name { color: #1a5da8; }

//         .ldr-adv-desc {
//           font-size: 0.8rem;
//           color: #607a99;
//           line-height: 1.65;
//           transition: color 0.3s ease;
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         .ldr-adv-card:hover .ldr-adv-desc { color: #3a5575; }

//         .ldr-adv-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 4px;
//           font-size: 0.68rem;
//           font-weight: 600;
//           color: #2e7dd4;
//           margin-top: 0.7rem;
//           opacity: 0.7;
//           transition: opacity 0.3s ease, gap 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-linkedin { opacity: 1; gap: 7px; }

//         /* ══ SCROLL REVEAL ══ */
//         .ldr-reveal {
//           opacity: 1;
//           transform: translateY(0);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .ldr-reveal.ldr-animate {
//           opacity: 0;
//           transform: translateY(28px);
//         }

//         .ldr-reveal.ldr-animate.ldr-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* ══ MOBILE ══ */
//         @media (max-width: 900px) {
//           .ldr-exec-grid { grid-template-columns: 1fr; }
//           .ldr-dir-grid  { grid-template-columns: 1fr 1fr; }
//           .ldr-adv-grid  { grid-template-columns: 1fr; }
//         }

//         @media (max-width: 600px) {
//           .ldr-section { padding: 7rem 0 4rem; }
//           .ldr-dir-grid { grid-template-columns: 1fr; }
//           .ldr-exec-body { flex-direction: column; }
//           .ldr-exec-photo { width: 100px; height: 100px; }
//           .ldr-adv-photo { width: 100px; height: 100px; }
//         }
//       </style>

//       <div class="ldr-dots">
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//       </div>

//       <div class="ldr-container">

//         <div class="ldr-hero ldr-reveal">
//           <div class="ldr-tag">
//             <span class="ldr-tag-dash"></span>
//             The People Behind The Vision
//             <span class="ldr-tag-dash"></span>
//           </div>
//           <h2 class="ldr-hero-title">
//             Board of
//             <strong>Leadership</strong>
//           </h2>
//         </div>

//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Executive Board</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-exec-grid ldr-reveal">

//           <a href="https://www.linkedin.com/in/achuth-gowda-mrics-88b9a26/" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${achut}" alt="Mr. Achuth Gowda" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">Managing Director</div>
//                 <h3 class="ldr-exec-name">Mr. Achuth Gowda</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Sovereign Shield.</strong> With deep roots in Karnataka's political and bureaucratic landscape, he ensures your entry is frictionless. He unlocks the approvals that others cannot.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//           <a href="https://www.linkedin.com/in/srinivas-katharguppe-subbaramaiah-a192522" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${srinivas}" alt="Dr. Srinivas" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">CEO & Chief Technologist</div>
//                 <h3 class="ldr-exec-name">Dr. Srinivas</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Practitioner.</strong> A veteran of building GCCs (Aspect, etc.), Dr. Srinivas doesn't speak Real Estate; he speaks AI & Architecture. He ensures your lab is future-ready.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//         </div>

//            <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Board of Advisory</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-adv-grid ldr-reveal">
//           ${advCard(damodaran, "Damodaran Subramanian", "Strategic Advisor", "Senior technology leader with 25+ years in aerospace, defence, and semiconductor engineering, driving VLSI and embedded innovation while advancing AI-led transformation and technology-driven GCC models.", "https://www.linkedin.com/in/damodaran-subramanian-a0179014")}
//           ${advCard(thanuj, "Thanuj Madan", "Strategic Advisor", "Global business leader with 20+ years of experience building and scaling technology enterprises across international markets. Expert in cross-border market entry, strategic sales, and GCC expansion.", "https://www.linkedin.com/in/thanuj-madan-b9a377198/")}
//         </div>

//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Directors</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-dir-grid ldr-reveal">
//           ${dirCard(suhasini, "Suhasini Deshpande", "Director", "HR Transformation Leader and GCC Capability Architect with 20+ years of experience in talent acquisition, culture design, and leadership development.", "https://www.linkedin.com/in/suhasini-deshpande-a6639711/")}
//           ${dirCard(shubhalaxmi, "ShubaLaxmi P Alva", "Director", "Integrated Facility Management leader experienced in delivering 24/7 enterprise facility services, operational excellence, compliance management, and client-focused service delivery", "https://www.linkedin.com/in/shubha-laxmi-23b91b24b/")}
//           ${dirCard(pramod, "Pramod GP", "Director", "Commercial real estate leader with expertise in transaction advisory, leasing strategy, investment guidance, and delivering data-driven workspace solutions for enterprise growth.", "https://www.linkedin.com/in/pramod-gp-3805a592/")}
//           ${dirCard(lingaraju, "Lingaraju M", "Director", "Versatile IT leader with experience in IT management, systems delivery, and business-oriented technology solutions. Known for implementing robust IT strategies and enabling scalable growth.", "https://www.linkedin.com/in/abhi-raj-0872a0112/")}
//           ${dirCard(sujith, "Sujith K V", "Director", "Versatile business leader with experience across sales, operations, management, and digital strategy. Known for launching ventures, driving growth, and building execution models.", "https://www.linkedin.com/in/k-v-sujith-a2a300147")}
//         </div>

//       </div>

//       <script>
//         (function() {
//           function initLdr() {
//             const els = document.querySelectorAll('.ldr-reveal');
//             if (!els.length || !('IntersectionObserver' in window)) return;
//             els.forEach(el => el.classList.add('ldr-animate'));
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('ldr-in'), i * 110);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' });
//             els.forEach(el => obs.observe(el));
//           }
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initLdr);
//           } else {
//             setTimeout(initLdr, 0);
//           }
//         })();
//       </script>

//     </section>
//   `;
// }

// function dirCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-dir-card">
//       <div class="ldr-dir-body">
//         <div class="ldr-dir-photo-wrap">
//           <img src="${image}" alt="${name}" loading="lazy" />
//         </div>
//         <div class="ldr-dir-info">
//           <div class="ldr-dir-role">${role}</div>
//           <h3 class="ldr-dir-name">${name}</h3>
//         </div>
//       </div>
//       <p class="ldr-dir-desc">${desc}</p>
//       <div class="ldr-dir-action">
//         <span class="ldr-dir-action-link">View on LinkedIn →</span>
//       </div>
//     </a>
//   `;
// }

// function advCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-adv-card">
//       <div class="ldr-adv-photo">
//         <img src="${image}" alt="${name}" loading="lazy" />
//       </div>
//       <div class="ldr-adv-body">
//         <div class="ldr-adv-role">${role}</div>
//         <h3 class="ldr-adv-name">${name}</h3>
//         <p class="ldr-adv-desc">${desc}</p>
//         <div class="ldr-adv-linkedin">→ View LinkedIn Profile</div>
//       </div>
//     </a>
//   `;
// }










//===============>>> Old one without shubha and pramod




// import achut from '../assets/people/achutsir.jpeg'
// import srinivas from '../assets/people/srinivassir.jpeg'
// import lingaraju from '../assets/people/lingaraju2.png'
// import sujith from '../assets/people/sujit.jpeg'
// import suhasini from '../assets/people/suhasini.jpeg'
// import damodaran from '../assets/people/damodaran.jpeg'
// import thanuj from '../assets/people/tanujmadan.jpeg'

// export function renderLeadership() {
//   return `
//     <section id="leadership" class="ldr-section">
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,300;1,500&family=Manrope:wght@300;400;500;600;700&display=swap');

//         .ldr-section {
//           position: relative;
//           padding: 9rem 0 6rem;
//           background: #fafbfe;
//           font-family: 'Manrope', sans-serif;
//           overflow: hidden;
//         }

//         .ldr-section::before {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background: linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 60%, #1e4d8c 100%);
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//         }

//         .ldr-section::after {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//           pointer-events: none;
//         }

//         .ldr-dots {
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           z-index: 1;
//           pointer-events: none;
//           overflow: hidden;
//         }

//         .ldr-dot {
//           position: absolute;
//           border-radius: 50%;
//           background: rgba(255,255,255,0.06);
//           animation: ldrDotFloat linear infinite;
//         }

//         .ldr-dot:nth-child(1) { width:280px;height:280px; top:-80px; left:10%;  animation-duration:20s; }
//         .ldr-dot:nth-child(2) { width:180px;height:180px; top:30px;  right:15%; animation-duration:26s; animation-delay:-8s; }
//         .ldr-dot:nth-child(3) { width:120px;height:120px; top:10px;  left:55%;  animation-duration:18s; animation-delay:-4s; }

//         @keyframes ldrDotFloat {
//           0%,100% { transform: translateY(0) scale(1); }
//           50%      { transform: translateY(20px) scale(1.04); }
//         }

//         .ldr-container {
//           position: relative;
//           z-index: 3;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         .ldr-hero {
//           text-align: center;
//           padding-bottom: 5rem;
//         }

//         .ldr-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 0.68rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #7eb8f7;
//           margin-bottom: 1.4rem;
//         }

//         .ldr-tag-dash {
//           width: 28px; height: 1px;
//           background: #7eb8f7;
//           display: inline-block;
//         }

//         .ldr-hero-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(3rem, 7vw, 5.5rem);
//           font-weight: 300;
//           color: #ffffff;
//           line-height: 1.05;
//           margin-bottom: 1.2rem;
//           letter-spacing: -0.02em;
//         }

//         .ldr-hero-title strong {
//           font-weight: 700;
//           font-style: italic;
//           display: block;
//           background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .ldr-hero-sub {
//           color: rgba(180,210,255,0.7);
//           font-size: 0.95rem;
//           max-width: 500px;
//           margin: 0 auto;
//           line-height: 1.7;
//           font-weight: 300;
//         }

//         .ldr-board-label {
//           display: flex;
//           align-items: center;
//           gap: 1.2rem;
//           margin: 0 0 2rem;
//         }

//         .ldr-board-label-text {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #1a3a6b;
//           white-space: nowrap;
//           background: #e8f0fe;
//           border: 1px solid #c5d8f8;
//           padding: 5px 14px;
//           border-radius: 100px;
//         }

//         .ldr-board-label-line {
//           flex: 1;
//           height: 1px;
//           background: linear-gradient(90deg, #c5d8f8, transparent);
//         }

//         /* ══ EXECUTIVE CARDS ══ */
//         .ldr-exec-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.5rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-exec-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 20px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.07),
//             0 8px 24px rgba(20,60,120,0.08),
//             0 32px 64px rgba(20,60,120,0.1);
//           transition: transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover {
//           transform: translateY(-8px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.1),
//             0 16px 40px rgba(20,60,120,0.12),
//             0 48px 96px rgba(20,60,120,0.15);
//         }

//         .ldr-exec-card:nth-child(1) .ldr-exec-stripe { background: linear-gradient(90deg, #0d1f3c, #1e4d8c); }
//         .ldr-exec-card:nth-child(2) .ldr-exec-stripe { background: linear-gradient(90deg, #1e4d8c, #2e7dd4); }

//         .ldr-exec-stripe {
//           height: 6px;
//           width: 100%;
//         }

//         .ldr-exec-body {
//           display: flex;
//           gap: 1.8rem;
//           padding: 2.2rem 2.2rem 2.4rem;
//           align-items: flex-start;
//         }

//         /* ✅ EXEC PHOTO: 120x120 */
//         .ldr-exec-photo {
//           flex-shrink: 0;
//           width: 120px; height: 120px;
//           border-radius: 16px;
//           overflow: hidden;
//           box-shadow:
//             0 4px 12px rgba(20,60,120,0.15),
//             0 0 0 3px #f0f5ff;
//           transition: transform 0.4s ease, box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo {
//           transform: scale(1.04);
//           box-shadow:
//             0 8px 24px rgba(20,60,120,0.22),
//             0 0 0 4px #dce8ff;
//         }

//         .ldr-exec-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.5s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo img { transform: scale(1.06); }

//         .ldr-exec-info { flex: 1; min-width: 0; }

//         .ldr-exec-role {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.3rem;
//         }

//         .ldr-exec-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.55rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.8rem;
//           line-height: 1.2;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-name { color: #1a5da8; }

//         .ldr-exec-desc {
//           font-size: 0.88rem;
//           color: #607a99;
//           line-height: 1.75;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-desc { color: #3a5575; }

//         .ldr-exec-footer {
//           padding: 0 2.2rem 1.8rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-exec-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 0.72rem;
//           font-weight: 600;
//           color: #0a66c2;
//           background: rgba(10,102,194,0.07);
//           border: 1px solid rgba(10,102,194,0.15);
//           padding: 5px 12px 5px 8px;
//           border-radius: 100px;
//           transition: all 0.3s ease;
//         }

//         .ldr-exec-linkedin:hover {
//           background: rgba(10,102,194,0.12);
//           border-color: rgba(10,102,194,0.3);
//         }

//         .ldr-exec-linkedin-icon {
//           width: 16px; height: 16px;
//           background: #0a66c2;
//           border-radius: 3px;
//           display: inline-flex; align-items: center; justify-content: center;
//           font-size: 0.6rem;
//           color: white;
//           font-weight: 800;
//           font-style: normal;
//         }

//         /* ══ DIRECTOR CARDS ══ */
//         .ldr-dir-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 1.4rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-dir-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 14px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.06),
//             0 4px 12px rgba(20,60,120,0.06),
//             0 16px 32px rgba(20,60,120,0.07);
//           transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
//         }

//         .ldr-dir-card:hover {
//           transform: translateY(-5px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.09),
//             0 8px 24px rgba(20,60,120,0.1),
//             0 28px 56px rgba(20,60,120,0.11);
//         }

//         .ldr-dir-body {
//           display: flex;
//           align-items: center;
//           gap: 1.4rem;
//           padding: 1.6rem 1.6rem 1.4rem;
//         }

//         /* ✅ DIR PHOTO: 100x100 */
//         .ldr-dir-photo-wrap {
//           flex-shrink: 0;
//           width: 100px; height: 100px;
//           border-radius: 50%;
//           overflow: hidden;
//           border: 3px solid #e8f0fe;
//           box-shadow: 0 0 0 4px rgba(43,124,196,0.08);
//           transition: all 0.35s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-photo-wrap {
//           border-color: #c5d8f8;
//           box-shadow: 0 0 0 5px rgba(43,124,196,0.14);
//           transform: scale(1.06);
//         }

//         .ldr-dir-photo-wrap img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           object-position: center top;
//           transition: transform 0.4s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-photo-wrap img { transform: scale(1.08); }

//         .ldr-dir-info { flex: 1; min-width: 0; }

//         .ldr-dir-role {
//           font-size: 0.58rem;
//           font-weight: 700;
//           letter-spacing: 0.16em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 3px;
//         }

//         .ldr-dir-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.05rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0;
//           line-height: 1.3;
//           transition: color 0.3s ease;
//           white-space: nowrap;
//           overflow: hidden;
//           text-overflow: ellipsis;
//         }

//         .ldr-dir-card:hover .ldr-dir-name { color: #1a5da8; }

//         .ldr-dir-desc {
//           font-size: 0.8rem;
//           color: #607a99;
//           line-height: 1.65;
//           padding: 0 1.6rem 1.2rem;
//           border-top: 1px solid #f0f5fc;
//           padding-top: 1rem;
//           transition: color 0.3s ease;
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         .ldr-dir-card:hover .ldr-dir-desc { color: #3a5575; }

//         .ldr-dir-action {
//           padding: 0.8rem 1.6rem 1.2rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-dir-action-link {
//           font-size: 0.68rem;
//           font-weight: 600;
//           color: #2e7dd4;
//           display: flex;
//           align-items: center;
//           gap: 4px;
//           transition: gap 0.3s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-action-link { gap: 8px; }

//         /* ══ ADVISOR CARDS ══ */
//         .ldr-adv-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.4rem;
//         }

//         .ldr-adv-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 14px;
//           overflow: hidden;
//           text-decoration: none;
//           display: flex;
//           align-items: center;
//           gap: 0;
//           border: 1px solid rgba(20,60,120,0.08);
//           box-shadow:
//             0 4px 12px rgba(20,60,120,0.06),
//             0 16px 40px rgba(20,60,120,0.08);
//           transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
//         }

//         .ldr-adv-card:hover {
//           transform: translateY(-5px);
//           border-color: rgba(20,60,120,0.12);
//           box-shadow:
//             0 8px 24px rgba(20,60,120,0.1),
//             0 28px 60px rgba(20,60,120,0.12);
//         }

//         .ldr-adv-card::before {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 50%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
//           transition: left 0.6s ease;
//           z-index: 1;
//         }

//         .ldr-adv-card:hover::before { left: 160%; }

//         .ldr-adv-card::after {
//           content: '';
//           position: absolute;
//           left: 0; top: 15%; bottom: 15%;
//           width: 3px;
//           background: linear-gradient(to bottom, #1a3a6b, #2e7dd4);
//           border-radius: 0 3px 3px 0;
//           transform: scaleY(0);
//           transform-origin: center;
//           transition: transform 0.4s ease;
//         }

//         .ldr-adv-card:hover::after { transform: scaleY(1); }

//         /* ✅ ADV PHOTO: 100x100 */
//         .ldr-adv-photo {
//           width: 100px; height: 100px;
//           flex-shrink: 0;
//           overflow: hidden;
//           margin: 1.4rem 0 1.4rem 1.6rem;
//           border-radius: 12px;
//           box-shadow: 0 4px 14px rgba(20,60,120,0.12);
//           transition: transform 0.4s ease, box-shadow 0.4s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-photo {
//           transform: scale(1.04);
//           box-shadow: 0 8px 24px rgba(20,60,120,0.18);
//         }

//         .ldr-adv-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           object-position: top;
//           transition: transform 0.5s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-photo img { transform: scale(1.06); }

//         .ldr-adv-photo::after { display: none; }

//         .ldr-adv-body {
//           flex: 1;
//           padding: 1.4rem 1.6rem;
//           position: relative;
//           z-index: 2;
//         }

//         .ldr-adv-role {
//           font-size: 0.6rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.25rem;
//         }

//         .ldr-adv-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.1rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.5rem;
//           line-height: 1.25;
//           transition: color 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-name { color: #1a5da8; }

//         .ldr-adv-desc {
//           font-size: 0.8rem;
//           color: #607a99;
//           line-height: 1.65;
//           transition: color 0.3s ease;
//           display: -webkit-box;
//           -webkit-line-clamp: 3;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         .ldr-adv-card:hover .ldr-adv-desc { color: #3a5575; }

//         .ldr-adv-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 4px;
//           font-size: 0.68rem;
//           font-weight: 600;
//           color: #2e7dd4;
//           margin-top: 0.7rem;
//           opacity: 0.7;
//           transition: opacity 0.3s ease, gap 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-linkedin { opacity: 1; gap: 7px; }

//         /* ══ SCROLL REVEAL ══ */
//         .ldr-reveal {
//           opacity: 1;
//           transform: translateY(0);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .ldr-reveal.ldr-animate {
//           opacity: 0;
//           transform: translateY(28px);
//         }

//         .ldr-reveal.ldr-animate.ldr-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* ══ MOBILE ══ */
//         @media (max-width: 900px) {
//           .ldr-exec-grid { grid-template-columns: 1fr; }
//           .ldr-dir-grid  { grid-template-columns: 1fr 1fr; }
//           .ldr-adv-grid  { grid-template-columns: 1fr; }
//         }

//         @media (max-width: 600px) {
//           .ldr-section { padding: 7rem 0 4rem; }
//           .ldr-dir-grid { grid-template-columns: 1fr; }
//           .ldr-exec-body { flex-direction: column; }
//           .ldr-exec-photo { width: 100px; height: 100px; }
//           .ldr-adv-photo { width: 100px; height: 100px; }
//         }
//       </style>

//       <div class="ldr-dots">
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//       </div>

//       <div class="ldr-container">

//         <div class="ldr-hero ldr-reveal">
//           <div class="ldr-tag">
//             <span class="ldr-tag-dash"></span>
//             The People Behind The Vision
//             <span class="ldr-tag-dash"></span>
//           </div>
//           <h2 class="ldr-hero-title">
//             Board of
//             <strong>Leadership</strong>
//           </h2>
//         </div>

//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Executive Board</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-exec-grid ldr-reveal">

//           <a href="https://www.linkedin.com/in/achuth-gowda-mrics-88b9a26/" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${achut}" alt="Mr. Achuth Gowda" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">Managing Director</div>
//                 <h3 class="ldr-exec-name">Mr. Achuth Gowda</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Sovereign Shield.</strong> With deep roots in Karnataka's political and bureaucratic landscape, he ensures your entry is frictionless. He unlocks the approvals that others cannot.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//           <a href="https://www.linkedin.com/in/srinivas-katharguppe-subbaramaiah-a192522" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${srinivas}" alt="Dr. Srinivas" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">CEO & Chief Technologist</div>
//                 <h3 class="ldr-exec-name">Dr. Srinivas</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Practitioner.</strong> A veteran of building GCCs (Aspect, etc.), Dr. Srinivas doesn't speak Real Estate; he speaks AI & Architecture. He ensures your lab is future-ready.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//         </div>

//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Directors</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-dir-grid ldr-reveal">
//           ${dirCard(lingaraju, "Lingaraju M", "Director", "Versatile IT leader with experience in IT management, systems delivery, and business-oriented technology solutions. Known for implementing robust IT strategies and enabling scalable growth.", "https://www.linkedin.com/in/abhi-raj-0872a0112/")}
//           ${dirCard(sujith, "Sujith K V", "Director", "Versatile business leader with experience across sales, operations, management, and digital strategy. Known for launching ventures, driving growth, and building execution models.", "https://www.linkedin.com/in/k-v-sujith-a2a300147")}
//           ${dirCard(suhasini, "Suhasini Deshpande", "Director", "HR Transformation Leader and GCC Capability Architect with 20+ years of experience in talent acquisition, culture design, and leadership development.", "https://www.linkedin.com/in/suhasini-deshpande-a6639711/")}
//         </div>

//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Board of Advisory</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-adv-grid ldr-reveal">
//           ${advCard(damodaran, "Damodaran Subramanian", "Strategic Advisor", "Senior technology leader with 25+ years in aerospace, defence, and semiconductor engineering, driving VLSI and embedded innovation while advancing AI-led transformation and technology-driven GCC models.", "https://www.linkedin.com/in/damodaran-subramanian-a0179014")}
//           ${advCard(thanuj, "Thanuj Madan", "Strategic Advisor", "Global business leader with 20+ years of experience building and scaling technology enterprises across international markets. Expert in cross-border market entry, strategic sales, and GCC expansion.", "https://www.linkedin.com/in/thanuj-madan-b9a377198/")}
//         </div>

//       </div>

//       <script>
//         (function() {
//           function initLdr() {
//             const els = document.querySelectorAll('.ldr-reveal');
//             if (!els.length || !('IntersectionObserver' in window)) return;
//             els.forEach(el => el.classList.add('ldr-animate'));
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('ldr-in'), i * 110);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' });
//             els.forEach(el => obs.observe(el));
//           }
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initLdr);
//           } else {
//             setTimeout(initLdr, 0);
//           }
//         })();
//       </script>

//     </section>
//   `;
// }

// function dirCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-dir-card">
//       <div class="ldr-dir-body">
//         <div class="ldr-dir-photo-wrap">
//           <img src="${image}" alt="${name}" loading="lazy" />
//         </div>
//         <div class="ldr-dir-info">
//           <div class="ldr-dir-role">${role}</div>
//           <h3 class="ldr-dir-name">${name}</h3>
//         </div>
//       </div>
//       <p class="ldr-dir-desc">${desc}</p>
//       <div class="ldr-dir-action">
//         <span class="ldr-dir-action-link">View on LinkedIn →</span>
//       </div>
//     </a>
//   `;
// }

// function advCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-adv-card">
//       <div class="ldr-adv-photo">
//         <img src="${image}" alt="${name}" loading="lazy" />
//       </div>
//       <div class="ldr-adv-body">
//         <div class="ldr-adv-role">${role}</div>
//         <h3 class="ldr-adv-name">${name}</h3>
//         <p class="ldr-adv-desc">${desc}</p>
//         <div class="ldr-adv-linkedin">→ View LinkedIn Profile</div>
//       </div>
//     </a>
//   `;
// }



//======>> Old one


// import achut from '../assets/people/achutsir.jpeg'
// import srinivas from '../assets/people/srinivassir.jpeg'
// import lingaraju from '../assets/people/lingaraju2.png'
// import sujith from '../assets/people/sujit.jpeg'
// import suhasini from '../assets/people/suhasini.jpeg'
// import damodaran from '../assets/people/damodaran.jpeg'
// import thanuj from '../assets/people/tanujmadan.jpeg'

// export function renderLeadership() {
//   return `
//     <section id="leadership" class="ldr-section">
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,300;1,500&family=Manrope:wght@300;400;500;600;700&display=swap');

//         /* ══ SECTION ══ */
//         .ldr-section {
//           position: relative;
//           padding: 9rem 0 6rem;
//           background: #fafbfe;
//           font-family: 'Manrope', sans-serif;
//           overflow: hidden;
//         }

//         /* ══ DIAGONAL BACKGROUND STRIPE ══ */
//         .ldr-section::before {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background: linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 60%, #1e4d8c 100%);
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//         }

//         /* ══ NOISE TEXTURE OVERLAY ══ */
//         .ldr-section::after {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//           pointer-events: none;
//         }

//         /* ══ FLOATING DOTS ══ */
//         .ldr-dots {
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           z-index: 1;
//           pointer-events: none;
//           overflow: hidden;
//         }

//         .ldr-dot {
//           position: absolute;
//           border-radius: 50%;
//           background: rgba(255,255,255,0.06);
//           animation: ldrDotFloat linear infinite;
//         }

//         .ldr-dot:nth-child(1) { width:280px;height:280px; top:-80px; left:10%;  animation-duration:20s; }
//         .ldr-dot:nth-child(2) { width:180px;height:180px; top:30px;  right:15%; animation-duration:26s; animation-delay:-8s; }
//         .ldr-dot:nth-child(3) { width:120px;height:120px; top:10px;  left:55%;  animation-duration:18s; animation-delay:-4s; }

//         @keyframes ldrDotFloat {
//           0%,100% { transform: translateY(0) scale(1); }
//           50%      { transform: translateY(20px) scale(1.04); }
//         }

//         /* ══ CONTAINER ══ */
//         .ldr-container {
//           position: relative;
//           z-index: 3;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         /* ══ HERO HEADER ══ */
//         .ldr-hero {
//           text-align: center;
//           padding-bottom: 5rem;
//         }

//         .ldr-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 0.68rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #7eb8f7;
//           margin-bottom: 1.4rem;
//         }

//         .ldr-tag-dash {
//           width: 28px; height: 1px;
//           background: #7eb8f7;
//           display: inline-block;
//         }

//         .ldr-hero-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(3rem, 7vw, 5.5rem);
//           font-weight: 300;
//           color: #ffffff;
//           line-height: 1.05;
//           margin-bottom: 1.2rem;
//           letter-spacing: -0.02em;
//         }

//         .ldr-hero-title strong {
//           font-weight: 700;
//           font-style: italic;
//           display: block;
//           background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .ldr-hero-sub {
//           color: rgba(180,210,255,0.7);
//           font-size: 0.95rem;
//           max-width: 500px;
//           margin: 0 auto;
//           line-height: 1.7;
//           font-weight: 300;
//         }

//         /* ══ BOARD LABEL ══ */
//         .ldr-board-label {
//           display: flex;
//           align-items: center;
//           gap: 1.2rem;
//           margin: 0 0 2rem;
//         }

//         .ldr-board-label-text {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #1a3a6b;
//           white-space: nowrap;
//           background: #e8f0fe;
//           border: 1px solid #c5d8f8;
//           padding: 5px 14px;
//           border-radius: 100px;
//         }

//         .ldr-board-label-line {
//           flex: 1;
//           height: 1px;
//           background: linear-gradient(90deg, #c5d8f8, transparent);
//         }

//         /* ══ EXECUTIVE CARDS — HORIZONTAL LAYOUT ══ */
//         .ldr-exec-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.5rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-exec-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 20px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.07),
//             0 8px 24px rgba(20,60,120,0.08),
//             0 32px 64px rgba(20,60,120,0.1);
//           transition: transform 0.4s cubic-bezier(0.23,1,0.32,1),
//                       box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover {
//           transform: translateY(-8px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.1),
//             0 16px 40px rgba(20,60,120,0.12),
//             0 48px 96px rgba(20,60,120,0.15);
//         }

//         /* Colored top stripe per card */
//         .ldr-exec-card:nth-child(1) .ldr-exec-stripe { background: linear-gradient(90deg, #0d1f3c, #1e4d8c); }
//         .ldr-exec-card:nth-child(2) .ldr-exec-stripe { background: linear-gradient(90deg, #1e4d8c, #2e7dd4); }

//         .ldr-exec-stripe {
//           height: 6px;
//           width: 100%;
//         }

//         .ldr-exec-body {
//           display: flex;
//           gap: 1.6rem;
//           padding: 2rem 2rem 2.2rem;
//           align-items: flex-start;
//         }

//         .ldr-exec-photo {
//           flex-shrink: 0;
//           width: 96px; height: 96px;
//           border-radius: 16px;
//           overflow: hidden;
//           box-shadow:
//             0 4px 12px rgba(20,60,120,0.15),
//             0 0 0 3px #f0f5ff;
//           transition: transform 0.4s ease, box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo {
//           transform: scale(1.04);
//           box-shadow:
//             0 8px 24px rgba(20,60,120,0.22),
//             0 0 0 4px #dce8ff;
//         }

//         .ldr-exec-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.5s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo img {
//           transform: scale(1.06);
//         }

//         .ldr-exec-info { flex: 1; min-width: 0; }

//         .ldr-exec-role {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.3rem;
//         }

//         .ldr-exec-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.45rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.8rem;
//           line-height: 1.2;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-name { color: #1a5da8; }

//         .ldr-exec-desc {
//           font-size: 0.85rem;
//           color: #607a99;
//           line-height: 1.75;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-desc { color: #3a5575; }

//         .ldr-exec-footer {
//           padding: 0 2rem 1.6rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-exec-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 0.72rem;
//           font-weight: 600;
//           color: #0a66c2;
//           background: rgba(10,102,194,0.07);
//           border: 1px solid rgba(10,102,194,0.15);
//           padding: 5px 12px 5px 8px;
//           border-radius: 100px;
//           transition: all 0.3s ease;
//         }

//         .ldr-exec-linkedin:hover {
//           background: rgba(10,102,194,0.12);
//           border-color: rgba(10,102,194,0.3);
//         }

//         .ldr-exec-linkedin-icon {
//           width: 16px; height: 16px;
//           background: #0a66c2;
//           border-radius: 3px;
//           display: inline-flex; align-items: center; justify-content: center;
//           font-size: 0.6rem;
//           color: white;
//           font-weight: 800;
//           font-style: normal;
//         }

      
//        /* ══ DIRECTOR CARDS — COMPACT HORIZONTAL ══ */
// .ldr-dir-grid {
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 1.4rem;
//   margin-bottom: 4rem;
// }

// .ldr-dir-card {
//   position: relative;
//   background: #ffffff;
//   border-radius: 14px;
//   overflow: hidden;
//   text-decoration: none;
//   display: block;
//   box-shadow:
//     0 0 0 1px rgba(20,60,120,0.06),
//     0 4px 12px rgba(20,60,120,0.06),
//     0 16px 32px rgba(20,60,120,0.07);
//   transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
// }

// .ldr-dir-card:hover {
//   transform: translateY(-5px);
//   box-shadow:
//     0 0 0 1px rgba(20,60,120,0.09),
//     0 8px 24px rgba(20,60,120,0.1),
//     0 28px 56px rgba(20,60,120,0.11);
// }

// .ldr-dir-body {
//   display: flex;
//   align-items: center;
//   gap: 1.4rem;
//   padding: 1.3rem 1.5rem;
// }

// .ldr-dir-photo-wrap {
//   flex-shrink: 0;
//   width: 84px;
//   height: 84px;
//   border-radius: 50%;
//   overflow: hidden;
//   border: 3px solid #e8f0fe;
//   box-shadow: 0 0 0 4px rgba(43,124,196,0.08);
//   transition: all 0.35s ease;
// }

// .ldr-dir-card:hover .ldr-dir-photo-wrap {
//   border-color: #c5d8f8;
//   box-shadow: 0 0 0 4px rgba(43,124,196,0.12);
//   transform: scale(1.06);
// }

// .ldr-dir-photo-wrap img {
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   object-position: center top;
// }

// .ldr-dir-card:hover .ldr-dir-photo-wrap img {
//   transform: scale(1.08);
// }

// .ldr-dir-info { flex: 1; min-width: 0; }

// .ldr-dir-role {
//   font-size: 0.58rem;
//   font-weight: 700;
//   letter-spacing: 0.16em;
//   text-transform: uppercase;
//   color: #2e7dd4;
//   margin-bottom: 1px;
// }

// .ldr-dir-name {
//   font-family: 'Fraunces', serif;
//   font-size: 0.95rem;
//   font-weight: 500;
//   color: #0d1f3c;
//   margin: 0;
//   line-height: 1.3;
//   transition: color 0.3s ease;
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
// }

// .ldr-dir-card:hover .ldr-dir-name { color: #1a5da8; }

// .ldr-dir-desc {
//   font-size: 0.78rem;
//   color: #607a99;
//   line-height: 1.65;
//   padding: 0 1.4rem 1.1rem;
//   border-top: 1px solid #f0f5fc;
//   padding-top: 0.9rem;
//   transition: color 0.3s ease;
//   display: -webkit-box;
//   -webkit-line-clamp: 3;
//   -webkit-box-orient: vertical;
//   overflow: hidden;
// }

// .ldr-dir-card:hover .ldr-dir-desc { color: #3a5575; }

// .ldr-dir-action {
//   padding: 0.7rem 1.4rem 1.1rem;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
// }

// .ldr-dir-action-link {
//   font-size: 0.68rem;
//   font-weight: 600;
//   color: #2e7dd4;
//   display: flex;
//   align-items: center;
//   gap: 4px;
//   transition: gap 0.3s ease;
// }

// .ldr-dir-card:hover .ldr-dir-action-link { gap: 8px; }

// .ldr-dir-tag {
//   font-size: 0.58rem;
//   font-weight: 700;
//   letter-spacing: 0.1em;
//   text-transform: uppercase;
//   color: #8aabcf;
//   background: #f0f5fb;
//   padding: 2px 8px;
//   border-radius: 100px;
// }

// /* ══ ADVISOR CARDS — COMPACT STANDARD ══ */
// .ldr-adv-grid {
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 1.4rem;
// }

// .ldr-adv-card {
//   position: relative;
//   background: #ffffff;
//   border-radius: 14px;
//   overflow: hidden;
//   text-decoration: none;
//   display: flex;
//   align-items: center;
//   gap: 0;
//   border: 1px solid rgba(20,60,120,0.08);
//   box-shadow:
//     0 4px 12px rgba(20,60,120,0.06),
//     0 16px 40px rgba(20,60,120,0.08);
//   transition: transform 0.35s cubic-bezier(0.23,1,0.32,1), box-shadow 0.35s ease;
// }

// .ldr-adv-card:hover {
//   transform: translateY(-5px);
//   border-color: rgba(20,60,120,0.12);
//   box-shadow:
//     0 8px 24px rgba(20,60,120,0.1),
//     0 28px 60px rgba(20,60,120,0.12);
// }

// /* Sheen sweep */
// .ldr-adv-card::before {
//   content: '';
//   position: absolute;
//   top: 0; left: -100%;
//   width: 50%; height: 100%;
//   background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
//   transition: left 0.6s ease;
//   z-index: 1;
// }

// .ldr-adv-card:hover::before { left: 160%; }

// /* Left accent bar */
// .ldr-adv-card::after {
//   content: '';
//   position: absolute;
//   left: 0; top: 15%; bottom: 15%;
//   width: 3px;
//   background: linear-gradient(to bottom, #1a3a6b, #2e7dd4);
//   border-radius: 0 3px 3px 0;
//   transform: scaleY(0);
//   transform-origin: center;
//   transition: transform 0.4s ease;
// }

// .ldr-adv-card:hover::after { transform: scaleY(1); }

// .ldr-adv-photo {
//   width: 90px;
//   height: 90px;
//   flex-shrink: 0;
//   overflow: hidden;
//   margin: 1.2rem 0 1.2rem 1.4rem;
//   border-radius: 12px;
//   box-shadow: 0 4px 14px rgba(20,60,120,0.12);
//   transition: transform 0.4s ease, box-shadow 0.4s ease;
// }

// .ldr-adv-card:hover .ldr-adv-photo {
//   transform: scale(1.04);
//   box-shadow: 0 8px 24px rgba(20,60,120,0.18);
// }

// .ldr-adv-photo img {
//   width: 100%; height: 100%;
//   object-fit: cover;
//   object-position: top;
//   transition: transform 0.5s ease;
//   filter: none;
// }

// .ldr-adv-card:hover .ldr-adv-photo img { transform: scale(1.06); }

// /* Remove the old right-fade pseudo since card is now light */
// .ldr-adv-photo::after { display: none; }

// .ldr-adv-body {
//   flex: 1;
//   padding: 1.2rem 1.4rem;
//   position: relative;
//   z-index: 2;
// }

// .ldr-adv-role {
//   font-size: 0.6rem;
//   font-weight: 700;
//   letter-spacing: 0.18em;
//   text-transform: uppercase;
//   color: #2e7dd4;
//   margin-bottom: 0.25rem;
// }

// .ldr-adv-name {
//   font-family: 'Fraunces', serif;
//   font-size: 1.05rem;
//   font-weight: 500;
//   color: #0d1f3c;
//   margin: 0 0 0.5rem;
//   line-height: 1.25;
//   transition: color 0.3s ease;
// }

// .ldr-adv-card:hover .ldr-adv-name { color: #1a5da8; }

// .ldr-adv-desc {
//   font-size: 0.78rem;
//   color: #607a99;
//   line-height: 1.65;
//   transition: color 0.3s ease;
//   display: -webkit-box;
//   -webkit-line-clamp: 3;
//   -webkit-box-orient: vertical;
//   overflow: hidden;
// }

// .ldr-adv-card:hover .ldr-adv-desc { color: #3a5575; }

// .ldr-adv-linkedin {
//   display: inline-flex;
//   align-items: center;
//   gap: 4px;
//   font-size: 0.68rem;
//   font-weight: 600;
//   color: #2e7dd4;
//   margin-top: 0.7rem;
//   opacity: 0.7;
//   transition: opacity 0.3s ease, gap 0.3s ease;
// }

// .ldr-adv-card:hover .ldr-adv-linkedin {
//   opacity: 1;
//   gap: 7px;
// }
//         /* ══ MOBILE ══ */
//         @media (max-width: 900px) {
//           .ldr-exec-grid { grid-template-columns: 1fr; }
//           .ldr-dir-grid  { grid-template-columns: 1fr 1fr; }
//           .ldr-adv-grid  { grid-template-columns: 1fr; }
//         }

//         @media (max-width: 600px) {
//           .ldr-section { padding: 7rem 0 4rem; }
//           .ldr-dir-grid { grid-template-columns: 1fr; }
//           .ldr-exec-body { flex-direction: column; }
//           .ldr-exec-photo { width: 80px; height: 80px; }
//           .ldr-adv-photo { width: 100px; }
//         }
//       </style>

//       <!-- Floating background dots -->
//       <div class="ldr-dots">
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//       </div>

//       <div class="ldr-container">

//         <!-- ── Hero Header ── -->
//         <div class="ldr-hero ldr-reveal">
//           <div class="ldr-tag">
//             <span class="ldr-tag-dash"></span>
//             The People Behind The Vision
//             <span class="ldr-tag-dash"></span>
//           </div>
//           <h2 class="ldr-hero-title">
//             Board of
//             <strong>Leadership</strong>
//           </h2>
//         </div>

//         <!-- ── Executive Board ── -->
//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Executive Board</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-exec-grid ldr-reveal">

//           <a href="https://www.linkedin.com/in/achuth-gowda-mrics-88b9a26/" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${achut}" alt="Mr. Achuth Gowda" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">Managing Director</div>
//                 <h3 class="ldr-exec-name">Mr. Achuth Gowda</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Sovereign Shield.</strong> With deep roots in Karnataka's political and bureaucratic landscape, he ensures your entry is frictionless. He unlocks the approvals that others cannot.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//           <a href="https://www.linkedin.com/in/srinivas-katharguppe-subbaramaiah-a192522" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${srinivas}" alt="Dr. Srinivas" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">CEO & Chief Technologist</div>
//                 <h3 class="ldr-exec-name">Dr. Srinivas</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Practitioner.</strong> A veteran of building GCCs (Aspect, etc.), Dr. Srinivas doesn't speak Real Estate; he speaks AI & Architecture. He ensures your lab is future-ready.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//         </div>

//         <!-- ── Directors ── -->
//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Directors</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-dir-grid ldr-reveal">
//           ${dirCard(lingaraju, "Lingaraju M", "Director", "Versatile IT leader with experience in IT management, systems delivery, and business-oriented technology solutions. Known for implementing robust IT strategies and enabling scalable growth.", "https://www.linkedin.com/in/abhi-raj-0872a0112/")}
//           ${dirCard(sujith, "Sujith K V", "Director", "Versatile business leader with experience across sales, operations, management, and digital strategy. Known for launching ventures, driving growth, and building execution models.", "https://www.linkedin.com/in/k-v-sujith-a2a300147")}
//           ${dirCard(suhasini, "Suhasini Deshpande", "Director", "HR Transformation Leader and GCC Capability Architect with 20+ years of experience in talent acquisition, culture design, and leadership development.", "https://www.linkedin.com/in/suhasini-deshpande-a6639711/")}
//         </div>

//         <!-- ── Advisory ── -->
//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Board of Advisory</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-adv-grid ldr-reveal">
//           ${advCard(damodaran, "Damodaran Subramanian", "Strategic Advisor", "Senior technology leader with 25+ years in aerospace, defence, and semiconductor engineering, driving VLSI and embedded innovation while advancing AI-led transformation and technology-driven GCC models.", "https://www.linkedin.com/in/damodaran-subramanian-a0179014")}
//           ${advCard(thanuj, "Thanuj Madan", "Strategic Advisor", "Global business leader with 20+ years of experience building and scaling technology enterprises across international markets. Expert in cross-border market entry, strategic sales, and GCC expansion.", "https://www.linkedin.com/in/thanuj-madan-b9a377198/")}
//         </div>

//       </div>

//       <script>
//         (function() {
//           function initLdr() {
//             const els = document.querySelectorAll('.ldr-reveal');
//             if (!els.length || !('IntersectionObserver' in window)) return;
//             els.forEach(el => el.classList.add('ldr-animate'));
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('ldr-in'), i * 110);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' });
//             els.forEach(el => obs.observe(el));
//           }
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initLdr);
//           } else {
//             setTimeout(initLdr, 0);
//           }
//         })();
//       </script>

//     </section>
//   `;
// }

// /* ── Director card ── */
// function dirCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-dir-card">
//       <div class="ldr-dir-body">
//         <div class="ldr-dir-photo-wrap">
//           <img src="${image}" alt="${name}" loading="lazy" />
//         </div>
//         <div class="ldr-dir-info">
//           <div class="ldr-dir-role">${role}</div>
//           <h3 class="ldr-dir-name">${name}</h3>
//         </div>
//       </div>
//       <p class="ldr-dir-desc">${desc}</p>
//       <div class="ldr-dir-action">
//         <span class="ldr-dir-action-link">View on LinkedIn →</span>
//       </div>
//     </a>
//   `;
// }

// /* ── Advisor card ── */
// function advCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-adv-card">
//       <div class="ldr-adv-photo">
//         <img src="${image}" alt="${name}" loading="lazy" />
//       </div>
//       <div class="ldr-adv-body">
//         <div class="ldr-adv-role">${role}</div>
//         <h3 class="ldr-adv-name">${name}</h3>
//         <p class="ldr-adv-desc">${desc}</p>
//         <div class="ldr-adv-linkedin">→ View LinkedIn Profile</div>
//       </div>
//     </a>
//   `;
// }








//=======>> Old1


// import achut from '../assets/people/achutsir.jpeg'
// import srinivas from '../assets/people/srinivassir.jpeg'
// import lingaraju from '../assets/people/lingaraju2.png'
// import sujith from '../assets/people/sujit.jpeg'
// import suhasini from '../assets/people/suhasini.jpeg'
// import damodaran from '../assets/people/damodaran.jpeg'
// import thanuj from '../assets/people/tanujmadan.jpeg'

// export function renderLeadership() {
//   return `
//     <section id="leadership" class="ldr-section">
//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,300;1,500&family=Manrope:wght@300;400;500;600;700&display=swap');

//         /* ══ SECTION ══ */
//         .ldr-section {
//           position: relative;
//           padding: 9rem 0 6rem;
//           background: #fafbfe;
//           font-family: 'Manrope', sans-serif;
//           overflow: hidden;
//         }

//         /* ══ DIAGONAL BACKGROUND STRIPE ══ */
//         .ldr-section::before {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background: linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 60%, #1e4d8c 100%);
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//         }

//         /* ══ NOISE TEXTURE OVERLAY ══ */
//         .ldr-section::after {
//           content: '';
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
//           clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
//           z-index: 0;
//           pointer-events: none;
//         }

//         /* ══ FLOATING DOTS ══ */
//         .ldr-dots {
//           position: absolute;
//           top: 0; left: 0; right: 0;
//           height: 52%;
//           z-index: 1;
//           pointer-events: none;
//           overflow: hidden;
//         }

//         .ldr-dot {
//           position: absolute;
//           border-radius: 50%;
//           background: rgba(255,255,255,0.06);
//           animation: ldrDotFloat linear infinite;
//         }

//         .ldr-dot:nth-child(1) { width:280px;height:280px; top:-80px; left:10%;  animation-duration:20s; }
//         .ldr-dot:nth-child(2) { width:180px;height:180px; top:30px;  right:15%; animation-duration:26s; animation-delay:-8s; }
//         .ldr-dot:nth-child(3) { width:120px;height:120px; top:10px;  left:55%;  animation-duration:18s; animation-delay:-4s; }

//         @keyframes ldrDotFloat {
//           0%,100% { transform: translateY(0) scale(1); }
//           50%      { transform: translateY(20px) scale(1.04); }
//         }

//         /* ══ CONTAINER ══ */
//         .ldr-container {
//           position: relative;
//           z-index: 3;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         /* ══ HERO HEADER ══ */
//         .ldr-hero {
//           text-align: center;
//           padding-bottom: 5rem;
//         }

//         .ldr-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 0.68rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #7eb8f7;
//           margin-bottom: 1.4rem;
//         }

//         .ldr-tag-dash {
//           width: 28px; height: 1px;
//           background: #7eb8f7;
//           display: inline-block;
//         }

//         .ldr-hero-title {
//           font-family: 'Fraunces', serif;
//           font-size: clamp(3rem, 7vw, 5.5rem);
//           font-weight: 300;
//           color: #ffffff;
//           line-height: 1.05;
//           margin-bottom: 1.2rem;
//           letter-spacing: -0.02em;
//         }

//         .ldr-hero-title strong {
//           font-weight: 700;
//           font-style: italic;
//           display: block;
//           background: linear-gradient(90deg, #7eb8f7, #b8d9ff);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .ldr-hero-sub {
//           color: rgba(180,210,255,0.7);
//           font-size: 0.95rem;
//           max-width: 500px;
//           margin: 0 auto;
//           line-height: 1.7;
//           font-weight: 300;
//         }

//         /* ══ BOARD LABEL ══ */
//         .ldr-board-label {
//           display: flex;
//           align-items: center;
//           gap: 1.2rem;
//           margin: 0 0 2rem;
//         }

//         .ldr-board-label-text {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.25em;
//           text-transform: uppercase;
//           color: #1a3a6b;
//           white-space: nowrap;
//           background: #e8f0fe;
//           border: 1px solid #c5d8f8;
//           padding: 5px 14px;
//           border-radius: 100px;
//         }

//         .ldr-board-label-line {
//           flex: 1;
//           height: 1px;
//           background: linear-gradient(90deg, #c5d8f8, transparent);
//         }

//         /* ══ EXECUTIVE CARDS — HORIZONTAL LAYOUT ══ */
//         .ldr-exec-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.5rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-exec-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 20px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.07),
//             0 8px 24px rgba(20,60,120,0.08),
//             0 32px 64px rgba(20,60,120,0.1);
//           transition: transform 0.4s cubic-bezier(0.23,1,0.32,1),
//                       box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover {
//           transform: translateY(-8px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.1),
//             0 16px 40px rgba(20,60,120,0.12),
//             0 48px 96px rgba(20,60,120,0.15);
//         }

//         /* Colored top stripe per card */
//         .ldr-exec-card:nth-child(1) .ldr-exec-stripe { background: linear-gradient(90deg, #0d1f3c, #1e4d8c); }
//         .ldr-exec-card:nth-child(2) .ldr-exec-stripe { background: linear-gradient(90deg, #1e4d8c, #2e7dd4); }

//         .ldr-exec-stripe {
//           height: 6px;
//           width: 100%;
//         }

//         .ldr-exec-body {
//           display: flex;
//           gap: 1.6rem;
//           padding: 2rem 2rem 2.2rem;
//           align-items: flex-start;
//         }

//         .ldr-exec-photo {
//           flex-shrink: 0;
//           width: 96px; height: 96px;
//           border-radius: 16px;
//           overflow: hidden;
//           box-shadow:
//             0 4px 12px rgba(20,60,120,0.15),
//             0 0 0 3px #f0f5ff;
//           transition: transform 0.4s ease, box-shadow 0.4s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo {
//           transform: scale(1.04);
//           box-shadow:
//             0 8px 24px rgba(20,60,120,0.22),
//             0 0 0 4px #dce8ff;
//         }

//         .ldr-exec-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.5s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-photo img {
//           transform: scale(1.06);
//         }

//         .ldr-exec-info { flex: 1; min-width: 0; }

//         .ldr-exec-role {
//           font-size: 0.65rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.3rem;
//         }

//         .ldr-exec-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.45rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.8rem;
//           line-height: 1.2;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-name { color: #1a5da8; }

//         .ldr-exec-desc {
//           font-size: 0.85rem;
//           color: #607a99;
//           line-height: 1.75;
//           transition: color 0.3s ease;
//         }

//         .ldr-exec-card:hover .ldr-exec-desc { color: #3a5575; }

//         .ldr-exec-footer {
//           padding: 0 2rem 1.6rem;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-exec-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 0.72rem;
//           font-weight: 600;
//           color: #0a66c2;
//           background: rgba(10,102,194,0.07);
//           border: 1px solid rgba(10,102,194,0.15);
//           padding: 5px 12px 5px 8px;
//           border-radius: 100px;
//           transition: all 0.3s ease;
//         }

//         .ldr-exec-linkedin:hover {
//           background: rgba(10,102,194,0.12);
//           border-color: rgba(10,102,194,0.3);
//         }

//         .ldr-exec-linkedin-icon {
//           width: 16px; height: 16px;
//           background: #0a66c2;
//           border-radius: 3px;
//           display: inline-flex; align-items: center; justify-content: center;
//           font-size: 0.6rem;
//           color: white;
//           font-weight: 800;
//           font-style: normal;
//         }

//         /* ══ DIRECTOR CARDS — COMPACT VERTICAL ══ */
//         .ldr-dir-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 1.4rem;
//           margin-bottom: 4rem;
//         }

//         .ldr-dir-card {
//           position: relative;
//           background: #ffffff;
//           border-radius: 18px;
//           overflow: hidden;
//           text-decoration: none;
//           display: block;
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.06),
//             0 6px 20px rgba(20,60,120,0.07),
//             0 24px 48px rgba(20,60,120,0.08);
//           transition: transform 0.4s cubic-bezier(0.23,1,0.32,1),
//                       box-shadow 0.4s ease;
//         }

//         .ldr-dir-card:hover {
//           transform: translateY(-7px);
//           box-shadow:
//             0 0 0 1px rgba(20,60,120,0.1),
//             0 12px 32px rgba(20,60,120,0.11),
//             0 40px 80px rgba(20,60,120,0.12);
//         }

//         /* Photo area with overlay */
//         .ldr-dir-photo-wrap {
//           position: relative;
//           height: 180px;
//           overflow: hidden;
//           background: linear-gradient(135deg, #e8f0fe, #c5d8f8);
//         }

//         .ldr-dir-photo-wrap img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           object-position: top;
//           transition: transform 0.5s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-photo-wrap img {
//           transform: scale(1.06);
//         }

//         /* gradient fade at bottom of photo */
//         .ldr-dir-photo-wrap::after {
//           content: '';
//           position: absolute;
//           bottom: 0; left: 0; right: 0;
//           height: 60%;
//           background: linear-gradient(to top, rgba(255,255,255,0.95), transparent);
//         }

//         .ldr-dir-body {
//           padding: 0.8rem 1.5rem 1.6rem;
//         }

//         .ldr-dir-role {
//           font-size: 0.62rem;
//           font-weight: 700;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           color: #2e7dd4;
//           margin-bottom: 0.2rem;
//         }

//         .ldr-dir-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.15rem;
//           font-weight: 500;
//           color: #0d1f3c;
//           margin: 0 0 0.7rem;
//           line-height: 1.25;
//           transition: color 0.3s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-name { color: #1a5da8; }

//         .ldr-dir-desc {
//           font-size: 0.8rem;
//           color: #607a99;
//           line-height: 1.7;
//           transition: color 0.3s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-desc { color: #3a5575; }

//         /* Bottom action strip */
//         .ldr-dir-action {
//           margin-top: 1.2rem;
//           padding-top: 1rem;
//           border-top: 1px solid #eef3fb;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//         }

//         .ldr-dir-action-link {
//           font-size: 0.72rem;
//           font-weight: 600;
//           color: #2e7dd4;
//           display: flex;
//           align-items: center;
//           gap: 4px;
//           transition: gap 0.3s ease;
//         }

//         .ldr-dir-card:hover .ldr-dir-action-link { gap: 8px; }

//         .ldr-dir-tag {
//           font-size: 0.6rem;
//           font-weight: 700;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//           color: #8aabcf;
//           background: #f0f5fb;
//           padding: 3px 8px;
//           border-radius: 100px;
//         }

//         /* ══ ADVISOR CARDS — WIDE HORIZONTAL ══ */
//         .ldr-adv-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.5rem;
//         }

//         .ldr-adv-card {
//           position: relative;
//           background: linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 100%);
//           border-radius: 20px;
//           overflow: hidden;
//           text-decoration: none;
//           display: flex;
//           align-items: stretch;
//           box-shadow:
//             0 8px 24px rgba(13,31,60,0.2),
//             0 32px 64px rgba(13,31,60,0.25);
//           transition: transform 0.4s cubic-bezier(0.23,1,0.32,1),
//                       box-shadow 0.4s ease;
//         }

//         .ldr-adv-card:hover {
//           transform: translateY(-7px);
//           box-shadow:
//             0 16px 40px rgba(13,31,60,0.28),
//             0 48px 80px rgba(13,31,60,0.3);
//         }

//         /* Sheen sweep */
//         .ldr-adv-card::before {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 50%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
//           transition: left 0.7s ease;
//           z-index: 1;
//         }

//         .ldr-adv-card:hover::before { left: 160%; }

//         .ldr-adv-photo {
//           width: 140px;
//           flex-shrink: 0;
//           overflow: hidden;
//           position: relative;
//         }

//         .ldr-adv-photo img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           object-position: top;
//           filter: brightness(0.85) saturate(0.9);
//           transition: filter 0.4s ease, transform 0.5s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-photo img {
//           filter: brightness(0.95) saturate(1);
//           transform: scale(1.04);
//         }

//         /* right fade on photo */
//         .ldr-adv-photo::after {
//           content: '';
//           position: absolute;
//           top: 0; right: 0; bottom: 0;
//           width: 50%;
//           background: linear-gradient(to right, transparent, #0d1f3c);
//         }

//         .ldr-adv-body {
//           flex: 1;
//           padding: 2rem 2rem 2rem 1.5rem;
//           position: relative;
//           z-index: 2;
//         }

//         .ldr-adv-role {
//           font-size: 0.62rem;
//           font-weight: 700;
//           letter-spacing: 0.2em;
//           text-transform: uppercase;
//           color: #7eb8f7;
//           margin-bottom: 0.4rem;
//         }

//         .ldr-adv-name {
//           font-family: 'Fraunces', serif;
//           font-size: 1.3rem;
//           font-weight: 500;
//           color: #ffffff;
//           margin: 0 0 0.8rem;
//           line-height: 1.2;
//           transition: color 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-name { color: #b8d9ff; }

//         .ldr-adv-desc {
//           font-size: 0.82rem;
//           color: rgba(180,210,255,0.65);
//           line-height: 1.7;
//           transition: color 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-desc { color: rgba(180,210,255,0.85); }

//         .ldr-adv-linkedin {
//           display: inline-flex;
//           align-items: center;
//           gap: 5px;
//           font-size: 0.7rem;
//           font-weight: 600;
//           color: #7eb8f7;
//           margin-top: 1.2rem;
//           opacity: 0.7;
//           transition: opacity 0.3s ease;
//         }

//         .ldr-adv-card:hover .ldr-adv-linkedin { opacity: 1; }

//         /* ══ SCROLL REVEAL ══ */
//         .ldr-reveal {
//           opacity: 1;
//           transform: translateY(0);
//           transition: opacity 0.65s ease, transform 0.65s ease;
//         }

//         .ldr-reveal.ldr-animate {
//           opacity: 0;
//           transform: translateY(30px);
//         }

//         .ldr-reveal.ldr-animate.ldr-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* ══ MOBILE ══ */
//         @media (max-width: 900px) {
//           .ldr-exec-grid { grid-template-columns: 1fr; }
//           .ldr-dir-grid  { grid-template-columns: 1fr 1fr; }
//           .ldr-adv-grid  { grid-template-columns: 1fr; }
//         }

//         @media (max-width: 600px) {
//           .ldr-section { padding: 7rem 0 4rem; }
//           .ldr-dir-grid { grid-template-columns: 1fr; }
//           .ldr-exec-body { flex-direction: column; }
//           .ldr-exec-photo { width: 80px; height: 80px; }
//           .ldr-adv-photo { width: 100px; }
//         }
//       </style>

//       <!-- Floating background dots -->
//       <div class="ldr-dots">
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//         <div class="ldr-dot"></div>
//       </div>

//       <div class="ldr-container">

//         <!-- ── Hero Header ── -->
//         <div class="ldr-hero ldr-reveal">
//           <div class="ldr-tag">
//             <span class="ldr-tag-dash"></span>
//             The People Behind The Vision
//             <span class="ldr-tag-dash"></span>
//           </div>
//           <h2 class="ldr-hero-title">
//             Board of
//             <strong>Leadership</strong>
//           </h2>
//           <p class="ldr-hero-sub">
//             Seasoned executives, technologists, and operators — united by a single mandate: make your GCC unstoppable.
//           </p>
//         </div>

//         <!-- ── Executive Board ── -->
//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Executive Board</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-exec-grid ldr-reveal">

//           <a href="https://www.linkedin.com/in/achuth-gowda-mrics-88b9a26/" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${achut}" alt="Mr. Achuth Gowda" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">Managing Director</div>
//                 <h3 class="ldr-exec-name">Mr. Achuth Gowda</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Sovereign Shield.</strong> With deep roots in Karnataka's political and bureaucratic landscape, he ensures your entry is frictionless. He unlocks the approvals that others cannot.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//           <a href="https://www.linkedin.com/in/srinivas-katharguppe-subbaramaiah-a192522" target="_blank" class="ldr-exec-card">
//             <div class="ldr-exec-stripe"></div>
//             <div class="ldr-exec-body">
//               <div class="ldr-exec-photo">
//                 <img src="${srinivas}" alt="Dr. Srinivas" loading="lazy" />
//               </div>
//               <div class="ldr-exec-info">
//                 <div class="ldr-exec-role">CEO & Chief Technologist</div>
//                 <h3 class="ldr-exec-name">Dr. Srinivas</h3>
//                 <p class="ldr-exec-desc"><strong style="color:#0d1f3c;">The Practitioner.</strong> A veteran of building GCCs (Aspect, etc.), Dr. Srinivas doesn't speak Real Estate; he speaks AI & Architecture. He ensures your lab is future-ready.</p>
//               </div>
//             </div>
//             <div class="ldr-exec-footer">
//               <span class="ldr-exec-linkedin">
//                 <i class="ldr-exec-linkedin-icon">in</i> View Profile
//               </span>
//             </div>
//           </a>

//         </div>

//         <!-- ── Directors ── -->
//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Directors</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-dir-grid ldr-reveal">
//           ${dirCard(lingaraju, "Lingaraju M", "Director", "Versatile IT leader with experience in IT management, systems delivery, and business-oriented technology solutions. Known for implementing robust IT strategies and enabling scalable growth.", "https://www.linkedin.com/in/abhi-raj-0872a0112/")}
//           ${dirCard(sujith, "Sujith K V", "Director", "Versatile business leader with experience across sales, operations, management, and digital strategy. Known for launching ventures, driving growth, and building execution models.", "https://www.linkedin.com/in/k-v-sujith-a2a300147")}
//           ${dirCard(suhasini, "Suhasini Deshpande", "Director", "HR Transformation Leader and GCC Capability Architect with 20+ years of experience in talent acquisition, culture design, and leadership development.", "https://www.linkedin.com/")}
//         </div>

//         <!-- ── Advisory ── -->
//         <div class="ldr-board-label ldr-reveal">
//           <span class="ldr-board-label-text">Board of Advisory</span>
//           <span class="ldr-board-label-line"></span>
//         </div>

//         <div class="ldr-adv-grid ldr-reveal">
//           ${advCard(damodaran, "Damodaran Subramanian", "Strategic Advisor", "Senior technology leader with 25+ years in aerospace, defence, and semiconductor engineering, driving VLSI and embedded innovation while advancing AI-led transformation and technology-driven GCC models.", "https://www.linkedin.com/in/damodaran-subramanian-a0179014")}
//           ${advCard(thanuj, "Thanuj Madan", "Strategic Advisor", "Global business leader with 20+ years of experience building and scaling technology enterprises across international markets. Expert in cross-border market entry, strategic sales, and GCC expansion.", "https://www.linkedin.com/in/thanuj-madan-b9a377198")}
//         </div>

//       </div>

//       <script>
//         (function() {
//           function initLdr() {
//             const els = document.querySelectorAll('.ldr-reveal');
//             if (!els.length || !('IntersectionObserver' in window)) return;
//             els.forEach(el => el.classList.add('ldr-animate'));
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('ldr-in'), i * 110);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' });
//             els.forEach(el => obs.observe(el));
//           }
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initLdr);
//           } else {
//             setTimeout(initLdr, 0);
//           }
//         })();
//       </script>

//     </section>
//   `;
// }

// /* ── Director card ── */
// function dirCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-dir-card">
//       <div class="ldr-dir-photo-wrap">
//         <img src="${image}" alt="${name}" loading="lazy" />
//       </div>
//       <div class="ldr-dir-body">
//         <div class="ldr-dir-role">${role}</div>
//         <h3 class="ldr-dir-name">${name}</h3>
//         <p class="ldr-dir-desc">${desc}</p>
//         <div class="ldr-dir-action">
//           <span class="ldr-dir-action-link">View on LinkedIn →</span>
//           <span class="ldr-dir-tag">Leadership</span>
//         </div>
//       </div>
//     </a>
//   `;
// }

// /* ── Advisor card ── */
// function advCard(image, name, role, desc, link) {
//   return `
//     <a href="${link}" target="_blank" class="ldr-adv-card">
//       <div class="ldr-adv-photo">
//         <img src="${image}" alt="${name}" loading="lazy" />
//       </div>
//       <div class="ldr-adv-body">
//         <div class="ldr-adv-role">${role}</div>
//         <h3 class="ldr-adv-name">${name}</h3>
//         <p class="ldr-adv-desc">${desc}</p>
//         <div class="ldr-adv-linkedin">↗ View LinkedIn Profile</div>
//       </div>
//     </a>
//   `;
// }


//========>>> black

// import achut from '../assets/people/achutsir.jpeg'
// import srinivas from '../assets/people/srinivassir.jpeg'
// import lingaraju from '../assets/people/lingaraju2.png'
// import sujith from '../assets/people/sujit.jpeg'
// import suhasini from '../assets/people/suhasini.jpeg'
// import damodaran from '../assets/people/damodaran.jpeg'
// import thanuj from '../assets/people/tanujmadan.jpeg'

// export function renderLeadership() {
//   return `
//     <section id="leadership" class="leadership-section">
//       <style>
//         .leadership-section {
//           padding: 5rem 0;
//           background: linear-gradient(to bottom, #0a0a1f, #0f0f2d);
//         }

//         .leadership-section h2 {
//           font-size: clamp(1.8rem, 5vw, 2.5rem);
//           margin-bottom: 3rem;
//           text-align: center;
//         }

//         .leadership-grid-large {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//           gap: 2rem;
//           margin-bottom: 4rem;
//         }

//         .leadership-grid-small {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
//           gap: 1.5rem;
//         }

//         .leader-card-link {
//           text-decoration: none;
//           display: block;
//         }

//         .leader-card {
//           padding: 2rem;
//           border-radius: 16px;
//           transition: 0.3s ease;
//         }

//         .leader-card:hover {
//           transform: translateY(-5px);
//         }

//         .leader-header {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           margin-bottom: 1rem;
//         }

//         .leader-avatar-large {
//           width: 90px;
//           height: 90px;
//           border-radius: 50%;
//           overflow: hidden;
//           flex-shrink: 0;
//         }

//         .leader-avatar-small {
//           width: 60px;
//           height: 60px;
//           border-radius: 50%;
//           overflow: hidden;
//           flex-shrink: 0;
//         }

//         .leader-avatar-large img,
//         .leader-avatar-small img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .leader-name-large {
//           font-size: 1.4rem;
//           margin: 0;
//         }

//         .leader-name-small {
//           font-size: 1.1rem;
//           margin: 0;
//         }

//         .leader-role {
//           color: var(--color-primary);
//           font-size: 0.95rem;
//           margin-top: 4px;
//         }

//         .leader-desc {
//           color: var(--color-text-muted);
//           font-size: 0.95rem;
//           line-height: 1.6;
//         }

//         /* MOBILE OPTIMIZATION */
//         @media (max-width: 768px) {
//           .leadership-section {
//             padding: 4rem 1.2rem;
//           }

//           .leader-card {
//             padding: 1.5rem;
//           }

//           .leader-header {
//             flex-direction: row;
//             align-items: center;
//           }

//           .leader-name-large {
//             font-size: 1.2rem;
//           }

//           .leader-desc {
//             font-size: 0.9rem;
//           }
//         }
//       </style>

//       <div class="container">
//         <h2>Board of Leadership</h2>

//         <div class="leadership-grid-large">
//         ${leaderCard(achut, "Mr. Achuth Gowda", "Managing Director",
//           `<strong style="color: #ffffff; font-weight: bold;">The Sovereign Shield.</strong> With deep roots in Karnataka's political and bureaucratic landscape, Mr.Achuth Gowda ensures your entry is frictionless. He unlocks the approvals that others cannot.`,
//           "https://www.linkedin.com/in/achuth-gowda-mrics-88b9a26/",
//           "var(--color-secondary)"
//         )}

//           ${leaderCard(srinivas, "Dr. Srinivas", "CEO & Chief Technologist",
//             `<strong style="color: #ffffff; font-weight: bold;">The Practitioner.</strong>A veteran of building GCCs (Aspect, etc.), Dr. Srinivas doesn't speak Real Estate; he speaks AI & Architecture. He ensures your lab is future-ready.`,
//             "https://www.linkedin.com/in/srinivas-katharguppe-subbaramaiah-a192522",
//             "var(--color-primary)"
//           )}
//         </div>

//         <div class="leadership-grid-small">
//           ${leaderCard(lingaraju, "Lingaraju M", "Director",
//             "Versatile IT leader with experience in IT management, systems delivery, and business-oriented technology solutions. Known for implementing robust IT strategies, optimising infrastructure, and enabling scalable growth.",
//             "https://www.linkedin.com/in/abhi-raj-0872a0112/",
//             "var(--color-primary)", true)}

//           ${leaderCard(sujith, "Sujith K V", "Director",
//             "Versatile business leader with experience across sales, operations, management, and digital strategy. Known for launching ventures, driving growth, and building execution models that support scalable expansion.",
//             "https://www.linkedin.com/in/k-v-sujith-a2a300147",
//             "var(--color-primary)", true)}

//           ${leaderCard(suhasini, "Suhasini Deshpande", "Director",
//             "HR Transformation Leader and GCC Capability Architect with 20+ years of experience in talent acquisition, culture design, and leadership development. Builds workforce platforms that power sustainable global growth.",
//             "https://www.linkedin.com/",
//             "var(--color-primary)", true)}
//         </div>

//         <h2 style="margin-top:4rem;">Board of Advisory</h2>

//         <div class="leadership-grid-large">
//           ${leaderCard(damodaran, "Damodaran Subramanian", "Advisor",
//             "Senior technology leader with 25+ years in aerospace, defence, and semiconductor engineering, driving VLSI and embedded innovation while advancing AI-led transformation and technology-driven GCC models.",
//             "https://www.linkedin.com/in/damodaran-subramanian-a0179014",
//             "var(--color-secondary)"
//           )}

//           ${leaderCard(thanuj, "Thanuj Madan", "Advisor",
//             "Global business leader with 20+ years of experience building and scaling technology enterprises across international markets. Expert in cross-border market entry, strategic sales, government engagement, and enabling GCC expansion.",
//             "https://www.linkedin.com/in/thanuj-madan-b9a377198",
//             "var(--color-primary)"
//           )}
//         </div>
//       </div>
//     </section>
//   `
// }

// /* Reusable Leader Card */
// function leaderCard(image, name, role, desc, link, borderColor, small = false) {
//   return `
//     <a href="${link}" target="_blank" class="leader-card-link">
//       <div class="glass-card leader-card" style="border-left:4px solid ${borderColor};">
//         <div class="leader-header">
//           <div class="${small ? "leader-avatar-small" : "leader-avatar-large"}">
//             <img src="${image}" alt="${name}" />
//           </div>
//           <div>
//             <h3 class="${small ? "leader-name-small" : "leader-name-large"}">${name}</h3>
//             <p class="leader-role">${role}</p>
//           </div>
//         </div>
//         <p class="leader-desc">${desc}</p>
//       </div>
//     </a>
//   `
// }
