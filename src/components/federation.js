//Projects
import logo1 from '../../src/assets/clients/Softech.png'
import logo2 from '../../src/assets/clients/honda_pro.jpeg'
import logo3 from '../../src/assets/clients/wep.png'
import logo4 from '../../src/assets/clients/toyota_pro.png'
import logo6 from '../../src/assets/clients/prestige.jpeg'
import logo66 from '../../src/assets/clients/dynpro.png'
import logo67 from '../../src/assets/clients/relliance_pro.png'
import logo68 from '../../src/assets/clients/tata_electronics.png'
import logo69 from '../../src/assets/clients/thirdwavecofeeproj.jpg'
import logo70 from '../../src/assets/clients/williams_pro.png'

//hr
import logo7 from '../../src/assets/clients/airtel.png'
import logo8 from '../../src/assets/clients/bluetech.png'
import logo9 from '../../src/assets/clients/kotak.png'
import logo10 from '../../src/assets/clients/lkq.png'
import logo77 from '../../src/assets/clients/visionethr.png'
import logo78 from '../../src/assets/clients/celtonhr.jpeg'
import logo79 from '../../src/assets/clients/ultravoilettehr.jpg'
import logo80 from '../../src/assets/clients/tadamobilityhr.png'
import logo81 from '../../src/assets/clients/tatahelathhr.png'
import logo82 from '../../src/assets/clients/aitech_logohr.png'

//fms
import logo11 from '../../src/assets/clients/harmanfms.png'
import logo12 from '../../src/assets/clients/Arisfms.png'
import logo13 from '../../src/assets/clients/Softech.png'
import logo14 from '../../src/assets/clients/lkq.png'
import logo5 from '../../src/assets/clients/bgs_pro.png'
import logo55 from '../../src/assets/clients/wiprofms.png'
import logo56 from '../../src/assets/clients/rakutenfms.png'
import logo57 from '../../src/assets/clients/brilliofms.png'
import logo58 from '../../src/assets/clients/moralglobalfms.png'
import logo59 from '../../src/assets/clients/netrodynefms1.jpg'
import logo60 from '../../src/assets/clients/ecofy.png'

//transaction
import logo15 from '../../src/assets/clients/boschtr.png'
import logo16 from '../../src/assets/clients/tata.png'
import logo17 from '../../src/assets/clients/DASSAULT_SYSTEMS.png'
import logo18 from '../../src/assets/clients/mashrek.jpeg'
import logo19 from '../../src/assets/clients/Softech.png'
import logo20 from '../../src/assets/clients/MTS.png'
import logo21 from '../../src/assets/clients/APOLLO _TYRES.png'
import logo22 from '../../src/assets/clients/ARROW_ELECTRONICS.png'
import logo23 from '../../src/assets/clients/MTS.png'
import logo24 from '../../src/assets/clients/kpi.png'

//fts
import fts1 from '../../src/assets/clients/festofts.png'
import fts2 from '../../src/assets/clients/forsacfts.png'
import fts3 from '../../src/assets/clients/himalayafts1.png'
import fts4 from '../../src/assets/clients/kemwellfts.jpg'
import fts5 from '../../src/assets/clients/RVITFTS.png'
import fts6 from '../../src/assets/clients/scopemetalsfts.jpg'
import fts7 from '../../src/assets/clients/suprajithfts.jpg'

export function renderFederation() {
  return `
    <section id="federation" class="fed-section">

      <style>
        /* ══ SECTION ══ */
        .fed-section {
          padding: 6rem 0;
          background: linear-gradient(160deg, #f0f7ff 0%, #f8faff 50%, #eef4fb 100%);
          position: relative;
          overflow: hidden;
          font-family: 'Manrope', sans-serif;
        }

        .fed-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(30,80,220,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,80,220,0.025) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
          z-index: 0;
        }

        /* ══ CONTAINER ══ */
        .fed-container {
          position: relative;
          z-index: 2;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ══ HEADER ══ */
        .fed-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .fed-eyebrow {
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

        .fed-eyebrow-dot {
          width: 5px; height: 5px;
          background: #1e50dc;
          border-radius: 50%;
          animation: fedPulse 2s ease-in-out infinite;
        }

        @keyframes fedPulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.8); opacity: 0.35; }
        }

        .fed-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          color: #0b1838;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 0.6rem;
        }

        .fed-title em {
          font-style: italic;
          font-weight: 400;
          color: #1e50dc;
        }

        .fed-subtitle {
          font-size: 0.9rem;
          color: #6a86a8;
        }

        /* ══ CARD ══ */
        .fed-card {
          background: #ffffff;
          border: 1px solid rgba(30,80,220,0.1);
          border-radius: 24px;
          box-shadow:
            0 4px 16px rgba(30,80,220,0.06),
            0 20px 60px rgba(30,80,220,0.08);
          overflow: hidden;
          min-height: 500px;
        }

        /* ══ TAB BAR ══ */
        .fed-tab-bar {
          display: flex;
          background: #f5f8ff;
          border-bottom: 1px solid rgba(30,80,220,0.08);
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }

        .fed-tab-bar::-webkit-scrollbar { display: none; }

        .fed-tab-btn {
          flex-shrink: 0;
          padding: 1.1rem 1.6rem;
          background: transparent;
          border: none;
          border-bottom: 3px solid transparent;
          color: #9ab0cc;
          cursor: pointer;
          font-family: 'Manrope', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          white-space: nowrap;
          transition: color 0.25s ease, background 0.25s ease, border-color 0.25s ease;
        }

        .fed-tab-btn:hover {
          color: #3a6aaa;
          background: rgba(30,80,220,0.03);
        }

        .fed-tab-btn.active {
          color: #1e50dc;
          background: rgba(30,80,220,0.04);
          font-weight: 700;
          border-bottom-color: #1e50dc;
        }

        /* ══ TAB CONTENT ══ */
        .fed-tab-content {
          display: none;
          padding: 2.5rem 2.8rem;
          animation: fedFadeIn 0.4s ease;
        }

        .fed-tab-content.active {
          display: block;
        }

        @keyframes fedFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ══ CLIENT STRIP HEADER ══ */
        .fed-strip-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .fed-strip-label {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #6a86a8;
          margin: 0;
        }

        .fed-strip-stat {
          font-size: 0.82rem;
          font-weight: 700;
          border-radius: 100px;
          padding: 4px 14px;
          background: rgba(30,80,220,0.07);
          border: 1px solid rgba(30,80,220,0.12);
        }

        .fed-strip-stat.blue   { color: #1e50dc; }
        .fed-strip-stat.teal   { color: rgb(8,174,204); background: rgba(8,174,204,0.07); border-color: rgba(8,174,204,0.15); }
        .fed-strip-stat.purple { color: rgb(113,71,212); background: rgba(113,71,212,0.07); border-color: rgba(113,71,212,0.15); }
        .fed-strip-stat.sky    { color: rgb(29,161,212); background: rgba(29,161,212,0.07); border-color: rgba(29,161,212,0.15); }

        .fed-divider {
          height: 1px;
          background: rgba(30,80,220,0.08);
          margin-bottom: 2rem;
        }

        /* ══ LOGO GRID ══ */
        .projects-logo-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.2rem;
          align-items: center;
          margin-bottom: 3rem;
        }

        .project-logo-card {
          height: 80px;
          padding: 0.7rem;
          border-radius: 12px;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.28s cubic-bezier(0.23,1,0.32,1);
          box-shadow:
            0 2px 8px rgba(30,80,220,0.06),
            0 4px 16px rgba(30,80,220,0.06);
          border: 1px solid rgba(30,80,220,0.07);
        }

        .project-logo-card:hover {
          transform: translateY(-4px);
          box-shadow:
            0 6px 20px rgba(30,80,220,0.1),
            0 12px 32px rgba(30,80,220,0.09);
          border-color: rgba(30,80,220,0.14);
        }

        .project-logo-img {
          max-height: 52px;
          max-width: 100%;
          object-fit: contain;
          display: block;
        }

        /* ══ CASE STUDY GRID ══ */
        .fed-case-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        /* ══ CASE STUDY LEFT ══ */
        .fed-case-title {
          font-family: 'Fraunces', serif;
          font-size: 1.8rem;
          font-weight: 600;
          margin-bottom: 0.4rem;
          line-height: 1.2;
        }

        .fed-case-sector {
          font-size: 0.82rem;
          font-weight: 600;
          color: #6a86a8;
          margin-bottom: 1.6rem;
        }

        .fed-case-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .fed-case-list li {
          font-size: 0.88rem;
          color: #4a6a8a;
          line-height: 1.7;
          padding: 0.75rem 0.6rem;
          border-bottom: 1px solid rgba(30,80,220,0.05);
          transition: background 0.2s ease;
          border-radius: 6px;
        }

        .fed-case-list li:last-child { border-bottom: none; }
        .fed-case-list li:hover { background: rgba(30,80,220,0.03); }

        .fed-case-list li strong {
          color: #0b1838;
          font-weight: 600;
        }

        /* ══ IMPACT CARD ══ */
        .fed-impact-card {
          background: #f5f8ff;
          border: 1px solid rgba(30,80,220,0.1);
          padding: 2.2rem;
          border-radius: 18px;
          box-shadow: 0 4px 20px rgba(30,80,220,0.07);
          position: relative;
          overflow: hidden;
        }

        .fed-impact-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          border-radius: 18px 18px 0 0;
        }

        .fed-impact-card.blue::before   { background: linear-gradient(90deg, #1e50dc, #38a8f5); }
        .fed-impact-card.sky::before    { background: linear-gradient(90deg, rgb(29,161,212), #38a8f5); }
        .fed-impact-card.purple::before { background: linear-gradient(90deg, rgb(113,71,212), #7eb8f7); }
        .fed-impact-card.teal::before   { background: linear-gradient(90deg, rgb(8,174,204), #38a8f5); }

        .fed-impact-label {
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .fed-impact-quote {
          font-style: italic;
          font-size: 0.92rem;
          color: #3a5878;
          line-height: 1.75;
          margin-bottom: 1rem;
        }

        .fed-impact-author {
          font-weight: 700;
          font-size: 0.82rem;
          color: #0b1838;
          margin-bottom: 1.6rem;
        }

        .fed-impact-divider {
          height: 1px;
          background: rgba(30,80,220,0.1);
          margin-bottom: 1.4rem;
        }

        .fed-impact-stat {
          font-family: 'Fraunces', serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: #0b1838;
          line-height: 1.1;
        }

        /* ══ RESPONSIVE ══ */

        /* Tablet — 1024px */
        @media (max-width: 1024px) {
          .projects-logo-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        /* Tablet — 768px */
        @media (max-width: 768px) {
          .fed-section { padding: 5rem 0; }

          .fed-tab-content {
            padding: 2rem 1.6rem;
          }

          .projects-logo-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 0.9rem;
          }

          .project-logo-card {
            height: 70px;
            padding: 0.6rem;
          }

          .project-logo-img {
            max-height: 44px;
          }

          .fed-case-grid {
            grid-template-columns: 1fr;
            gap: 1.8rem;
          }

          .fed-case-title {
            font-size: 1.5rem;
          }

          .fed-tab-btn {
            padding: 0.9rem 1.1rem;
            font-size: 0.76rem;
          }
        }

        /* Mobile — 480px */
        @media (max-width: 480px) {
          .fed-section { padding: 4rem 0; }

          .fed-card {
            border-radius: 16px;
          }

          .fed-tab-content {
            padding: 1.6rem 1.2rem;
          }

          .fed-tab-btn {
            padding: 0.85rem 0.9rem;
            font-size: 0.7rem;
          }

          .projects-logo-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.8rem;
          }

          .project-logo-card {
            height: 64px;
            padding: 0.5rem;
            border-radius: 10px;
          }

          .project-logo-img {
            max-height: 38px;
          }

          .fed-case-title { font-size: 1.3rem; }
          .fed-impact-card { padding: 1.6rem; }
          .fed-impact-stat { font-size: 1.4rem; }

          .fed-strip-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.6rem;
          }
        }

        /* Very small — 360px */
        @media (max-width: 360px) {
          .projects-logo-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .fed-tab-btn {
            padding: 0.8rem 0.7rem;
            font-size: 0.65rem;
          }
        }
      </style>

      <div class="fed-container">

        <!-- Header -->
        <div class="fed-header reveal">
          <div class="fed-eyebrow">
            <span class="fed-eyebrow-dot"></span>
            Full-Stack Federation
          </div>
          <h2 class="fed-title">The <em>Federation</em></h2>
          <p class="fed-subtitle">The Integrated Power of Fidelitus Corp. Explore our specialized spokes.</p>
        </div>

        <!-- Card -->
        <div class="fed-card reveal">

          <!-- Tab Bar -->
          <div class="fed-tab-bar">
            <button class="fed-tab-btn" onclick="openFedTab(event, 'tr')">Fidelitus Transaction</button>
            <button class="fed-tab-btn active" onclick="openFedTab(event, 'projects')">Fidelitus Projects</button>
            <button class="fed-tab-btn" onclick="openFedTab(event, 'fm')">Fidelitus FMS</button>
            <button class="fed-tab-btn" onclick="openFedTab(event, 'hrlabs')">HR Labs</button>
            <button class="fed-tab-btn" onclick="openFedTab(event, 'fts')">FTS</button>
          </div>

           <!-- ══ TRANSACTION TAB ══ -->
          <div id="tr" class="fed-tab-content active">
            <div class="fed-strip-header">
              <h4 class="fed-strip-label">Strategic Real Estate Clients</h4>
              <span class="fed-strip-stat sky">700+ Transactions Closed</span>
            </div>
            <div class="fed-divider"></div>
            <div class="projects-logo-grid">
              <div class="project-logo-card"><img src="${logo15}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo16}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo17}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo18}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo19}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo20}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo21}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo22}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo23}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo24}" class="project-logo-img" /></div>
            </div>
            <div class="fed-case-grid">
              <div>
                <h3 class="fed-case-title" style="color:rgb(29,161,212);">TATA Power</h3>
                <p class="fed-case-sector">Energy / Manufacturing Sector</p>
                <ul class="fed-case-list">
                  <li>🔹 <strong>Challenge:</strong> TATA Power needed the ideal office space in Bangalore for their expanding operations — fast, in a competitive real estate market.</li>
                  <li>🔹 <strong>Solution:</strong> Fidelitus Transactions deployed its site selection team, identifying and negotiating premium properties aligned with technical and strategic requirements.</li>
                  <li>🔹 <strong>Result:</strong> Ideal office space secured with full end-to-end transaction management.</li>
                  <li>🔹 <strong>GCC Relevance:</strong> Demonstrates Fidelitus's ability to source and negotiate premium corporate real estate for large MNCs — the critical first step in any GCC setup.</li>
                </ul>
              </div>
              <div class="fed-impact-card sky">
                <div class="fed-impact-label" style="color:rgb(29,161,212);">Client Impact</div>
                <p class="fed-impact-quote">"The transaction experts of Fidelitus have done a fabulous job. Thank you for finding the most ideal office space for us."</p>
                <div class="fed-impact-author">— Ramesh, Sr. VP, TATA Power</div>
                <div class="fed-impact-divider"></div>
                <div class="fed-impact-stat">700+ Transactions Closed</div>
              </div>
            </div>
          </div>


          <!-- ══ PROJECTS TAB ══ -->
          <div id="projects" class="fed-tab-content">
            <div class="fed-strip-header">
              <h4 class="fed-strip-label">Representative Enterprise Clients</h4>
              <span class="fed-strip-stat blue">5M+ Sq.ft Corporate Space Delivered</span>
            </div>
            <div class="fed-divider"></div>
            <div class="projects-logo-grid">
              <div class="project-logo-card"><img src="${logo1}"  class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo2}"  class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo3}"  class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo4}"  class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo6}"  class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo66}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo67}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo68}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo69}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo70}" class="project-logo-img" /></div>
            </div>
            <div class="fed-case-grid">
              <div>
                <h3 class="fed-case-title" style="color:var(--color-secondary);">Japanese Auto Firm</h3>
                <p class="fed-case-sector">Automotive / Manufacturing</p>
                <ul class="fed-case-list">
                  <li>🔹 <strong>Challenge:</strong> A major Japanese automotive company needed a 500-seat center in Whitefield, Bangalore — built to Tokyo HQ standards, in record time.</li>
                  <li>🔹 <strong>Solution:</strong> Full turnkey execution — site analysis, government liaison, HVAC, electrical, networking, interior build-out. Delivered in 75 days.</li>
                  <li>🔹 <strong>GCC Relevance:</strong> Proof of GCC-grade infrastructure delivery at international quality benchmarks.</li>
                </ul>
              </div>
              <div class="fed-impact-card blue">
                <div class="fed-impact-label" style="color:#1e50dc;">Client Impact</div>
                <p class="fed-impact-quote">"Fidelitus Projects delivered our 500-seat center in Whitefield in a record 75 days. The quality equals our Tokyo HQ."</p>
                <div class="fed-impact-author">— VP Operations, Major Japanese Auto Firm</div>
                <div class="fed-impact-divider"></div>
                <div class="fed-impact-stat">5M+ Sq.ft Space Delivered</div>
              </div>
            </div>
          </div>

         

          <!-- ══ FMS TAB ══ -->
          <div id="fm" class="fed-tab-content">
            <div class="fed-strip-header">
              <h4 class="fed-strip-label">Managed Facility Clients</h4>
              <span class="fed-strip-stat purple">99.5% SLA Compliance</span>
            </div>
            <div class="fed-divider"></div>
            <div class="projects-logo-grid">
              <div class="project-logo-card"><img src="${logo11}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo12}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo5}"  class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo14}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo55}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo56}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo57}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo58}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo59}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo60}" class="project-logo-img" /></div>
            </div>
            <div class="fed-case-grid">
              <div>
                <h3 class="fed-case-title" style="color:rgb(113,71,212);">Softtek</h3>
                <p class="fed-case-sector">IT Services</p>
                <ul class="fed-case-list">
                  <li>🔹 <strong>Challenge:</strong> Softtek (global IT services) needed reliable, long-term facility management for their India operations.</li>
                  <li>🔹 <strong>Solution:</strong> Fidelitus FM provided 5 years of continuous service: security, housekeeping, asset management, engineering operations. Zero downtime.</li>
                  <li>🔹 <strong>GCC Relevance:</strong> Long-term operational reliability is essential for GCC "Operate" phase — proven 99.5% SLA over multi-year engagement.</li>
                </ul>
              </div>
              <div class="fed-impact-card purple">
                <div class="fed-impact-label" style="color:rgb(113,71,212);">Client Impact</div>
                <p class="fed-impact-quote">"We are working with Fidelitus Facility team since from 5 years. Disciplined service with great team work. Very dedicated and competing team."</p>
                <div class="fed-impact-author">— Raghav Suvarna, Softtek</div>
                <div class="fed-impact-divider"></div>
                <div class="fed-impact-stat">99.5% SLA Compliance</div>
              </div>
            </div>
          </div>

          <!-- ══ HR LABS TAB ══ -->
          <div id="hrlabs" class="fed-tab-content">
            <div class="fed-strip-header">
              <h4 class="fed-strip-label">Trusted Talent Partners</h4>
              <span class="fed-strip-stat blue">50,000+ Candidates Sourced</span>
            </div>
            <div class="fed-divider"></div>
            <div class="projects-logo-grid">
              <div class="project-logo-card"><img src="${logo77}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo78}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo79}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo80}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo81}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${logo82}" class="project-logo-img" /></div>
            </div>
            <div class="fed-case-grid">
              <div>
                <h3 class="fed-case-title" style="color:var(--color-primary);">Nordic Fintech</h3>
                <p class="fed-case-sector">Fintech / AI Engineering</p>
                <ul class="fed-case-list">
                  <li>🔹 <strong>Challenge:</strong> A Nordic fintech unicorn struggled to find qualified AI engineers in Bangalore's hyper-competitive talent market.</li>
                  <li>🔹 <strong>Solution:</strong> HR Labs activated its Ghost Hiring methodology — sourcing specialized AI/ML candidates before the client's Indian entity was formally established. 5 qualified leads delivered in Week 1.</li>
                  <li>🔹 <strong>GCC Relevance:</strong> Ghost Hiring — sourcing "Day 0" leadership before entity exists — is a core GCCaaS capability.</li>
                </ul>
              </div>
              <div class="fed-impact-card blue">
                <div class="fed-impact-label" style="color:#1e50dc;">Client Impact</div>
                <p class="fed-impact-quote">"Finding AI engineers in Bangalore is hard. HR Labs gave us 5 qualified leads in Week 1. They understand the tech."</p>
                <div class="fed-impact-author">— CTO, Nordic Fintech Unicorn</div>
                <div class="fed-impact-divider"></div>
                <div class="fed-impact-stat">50,000+ Candidates Sourced</div>
              </div>
            </div>
          </div>

          <!-- ══ FTS TAB ══ -->
          <div id="fts" class="fed-tab-content">
            <div class="fed-strip-header">
              <h4 class="fed-strip-label">Technology & Services Clients</h4>
              <span class="fed-strip-stat teal">200+ Technology Engagements</span>
            </div>
            <div class="fed-divider"></div>
            <div class="projects-logo-grid">
              <div class="project-logo-card"><img src="${fts1}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${fts2}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${fts3}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${fts4}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${fts5}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${fts6}" class="project-logo-img" /></div>
              <div class="project-logo-card"><img src="${fts7}" class="project-logo-img" /></div>
            </div>
            <div class="fed-case-grid">
              <div>
                <h3 class="fed-case-title" style="color:rgb(8,174,204);">Global Retail Technology Client</h3>
                <p class="fed-case-sector">Retail / Technology Infrastructure</p>
                <ul class="fed-case-list">
                  <li>🔹 <strong>Challenge:</strong> Global retail enterprise required reliable IT infrastructure operations and managed technical services across India locations.</li>
                  <li>🔹 <strong>Solution:</strong> Fidelitus Technology Services deployed integrated technical support teams covering network operations, hardware lifecycle management, and system reliability monitoring.</li>
                  <li>🔹 <strong>Result:</strong> Continuous uptime across multi-site operations with proactive monitoring and support coverage.</li>
                  <li>🔹 <strong>GCC Relevance:</strong> FTS ensures operational continuity of digital infrastructure — a critical backbone for Global Capability Centers.</li>
                </ul>
              </div>
              <div class="fed-impact-card teal">
                <div class="fed-impact-label" style="color:rgb(8,174,204);">Client Impact</div>
                <p class="fed-impact-quote">"The Fidelitus technology team ensures our systems run continuously without disruption. Reliable and highly responsive."</p>
                <div class="fed-impact-author">— Global IT Operations Head</div>
                <div class="fed-impact-divider"></div>
                <div class="fed-impact-stat">200+ Technology Engagements</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <script>
        (function() {
          function openFedTab(evt, tabId) {
            const section = evt.target.closest('#federation');
            if (!section) return;
            section.querySelectorAll('.fed-tab-content').forEach(t => t.classList.remove('active'));
            section.querySelectorAll('.fed-tab-btn').forEach(b => b.classList.remove('active'));
            const tab = section.querySelector('#' + tabId);
            if (tab) tab.classList.add('active');
            evt.target.classList.add('active');
          }
          window.openFedTab = openFedTab;
        })();
      </script>

    </section>
  `;
}






//====>> Old one


// //Projects

// import logo1 from '../../src/assets/clients/Softech.png'
// import logo2 from '../../src/assets/clients/honda_pro.jpeg'
// import logo3 from '../../src/assets/clients/wep.png'
// import logo4 from '../../src/assets/clients/toyota_pro.png'
// import logo6 from '../../src/assets/clients/prestige.jpeg'
// import logo66 from '../../src/assets/clients/dynpro.png'
// import logo67 from '../../src/assets/clients/relliance_pro.png'
// import logo68 from '../../src/assets/clients/tata_electronics.png'
// import logo69 from '../../src/assets/clients/thirdwavecofeeproj.jpg'
// import logo70 from '../../src/assets/clients/williams_pro.png'


// //hr
// import logo7 from '../../src/assets/clients/airtel.png'
// import logo8 from '../../src/assets/clients/bluetech.png'
// import logo9 from '../../src/assets/clients/kotak.png'
// import logo10 from '../../src/assets/clients/lkq.png'

// import logo77 from '../../src/assets/clients/visionethr.png'
// import logo78 from '../../src/assets/clients/celtonhr.jpeg'
// import logo79 from '../../src/assets/clients/ultravoilettehr.jpg'
// import logo80 from '../../src/assets/clients/tadamobilityhr.png'
// import logo81 from '../../src/assets/clients/tatahelathhr.png'
// import logo82 from '../../src/assets/clients/aitech_logohr.png'
// // import logo82 from '../../src/assets/clients/arisuniternhr.jpg'
// // import logo83 from '../../src/assets/clients/LDRA.jpeg'



// //fms
// import logo11 from '../../src/assets/clients/harmanfms.png'
// import logo12 from '../../src/assets/clients/Arisfms.png'
// import logo13 from '../../src/assets/clients/Softech.png'
// import logo14 from '../../src/assets/clients/lkq.png'
// import logo5 from '../../src/assets/clients/bgs_pro.png'
// import logo55 from '../../src/assets/clients/wiprofms.png'
// import logo56 from '../../src/assets/clients/rakutenfms.png'
// import logo57 from '../../src/assets/clients/brilliofms.png'
// import logo58 from '../../src/assets/clients/moralglobalfms.png'
// import logo59 from '../../src/assets/clients/netrodynefms1.jpg'
// import logo60 from '../../src/assets/clients/ecofy.png'



// //transaction
// import logo15 from '../../src/assets/clients/boschtr.png'
// import logo16 from '../../src/assets/clients/tata.png'
// import logo17 from '../../src/assets/clients/DASSAULT_SYSTEMS.png'
// import logo18 from '../../src/assets/clients/mashrek.jpeg'
// import logo19 from '../../src/assets/clients/Softech.png'
// import logo20 from '../../src/assets/clients/MTS.png'

// import logo21 from '../../src/assets/clients/APOLLO _TYRES.png'
// import logo22 from '../../src/assets/clients/ARROW_ELECTRONICS.png'
// import logo23 from '../../src/assets/clients/MTS.png'
// import logo24 from '../../src/assets/clients/kpi.png'



// //fts
// import fts1 from '../../src/assets/clients/festofts.png'
// import fts2 from '../../src/assets/clients/forsacfts.png'
// import fts3 from '../../src/assets/clients/himalayafts1.png'
// import fts4 from '../../src/assets/clients/kemwellfts.jpg'
// import fts5 from '../../src/assets/clients/RVITFTS.png'
// import fts6 from '../../src/assets/clients/scopemetalsfts.jpg'
// import fts7 from '../../src/assets/clients/suprajithfts.jpg'




// //
// // import logo21 from '../../src/assets/clients/APOLLO _TYRES.png'
// // import logo22 from '../../src/assets/clients/ARROW_ELECTRONICS.png'
// // import logo23 from '../../src/assets/clients/MTS.png'
// // import logo24 from '../../src/assets/clients/kpi.png'



// export function renderFederation() {
//   return `
//     <section id="federation" style="padding: 6rem 0;">
//       <div class="container">
//         <div style="text-align: center; margin-bottom: 4rem;" class="reveal">
//           <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">The Federation</h2>
//           <p style="color: var(--color-text-muted);">The Integrated Power of Fidelitus Corp. Explore our specialized spokes.</p>
//         </div>

//         <div class="glass-card reveal" style="min-height: 500px;">
//           <!-- Tabs Navigation -->
//           <div style="display: flex; border-bottom: 1px solid var(--color-glass-border); margin-bottom: 2rem; overflow-x: auto;">
//           <button class="fed-tab-btn" onclick="openFedTab(event, 'tr')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">Fidelitus Transaction</button>
//             <button class="fed-tab-btn active" onclick="openFedTab(event, 'projects')" style="padding: 1rem 2rem; background: transparent; border: none; color: white; cursor: pointer; border-bottom: 2px solid var(--color-secondary); font-size: 1.1rem; white-space: nowrap;">Fidelitus Projects</button>
//             <button class="fed-tab-btn" onclick="openFedTab(event, 'fm')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">Fidelitus FMS</button>
//             <button class="fed-tab-btn" onclick="openFedTab(event, 'hrlabs')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">HR Labs</button>
//             <button class="fed-tab-btn" onclick="openFedTab(event, 'fts')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">FTS</button>
//           </div>



// <!-- Tab Content: Fidelitus Transaction -->
// <div id="tr" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Strategic Real Estate Clients
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color:rgb(29, 161, 212);
//       ">
//         700+ Transactions Closed
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo15}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo16}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo17}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo18}" alt="ISRO" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo19}" alt="KreditBee" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo20}" alt="KreditBee" class="project-logo-img" />
//       </div>

//         <div class="project-logo-card">
//         <img src="${logo21}" alt="KreditBee" class="project-logo-img" />
//       </div>

//         <div class="project-logo-card">
//         <img src="${logo22}" alt="KreditBee" class="project-logo-img" />
//       </div>

//         <div class="project-logo-card">
//         <img src="${logo23}" alt="KreditBee" class="project-logo-img" />
//       </div>

//         <div class="project-logo-card">
//         <img src="${logo24}" alt="KreditBee" class="project-logo-img" />
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color:rgb(29, 161, 212);
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         TATA Power
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Energy / Manufacturing Sector
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Challenge:</strong>
//           TATA Power needed the ideal office space in Bangalore for their expanding operations — fast, in a competitive real estate market.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Solution:</strong>
//           Fidelitus Transactions deployed its site selection team, identifying and negotiating premium properties aligned with technical and strategic requirements.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Result:</strong>
//           Ideal office space secured with full end-to-end transaction management.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">GCC Relevance:</strong>
//           Demonstrates Fidelitus's ability to source and negotiate premium corporate real estate for large MNCs — the critical first step in any GCC setup.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color:rgb(38, 154, 199);
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "The transaction experts of Fidelitus have done a fabulous job. Thank you for finding the most ideal office space for us."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: black;
//       ">
//         — Ramesh, Sr. VP, TATA Power
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: black;
//         ">
//           700+ Transactions Closed
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//         </div>

//       </div>

//     </div>

//   </div>

// </div>






// <!-- Tab Content: Fidelitus Projects -->
// <div id="projects" class="fed-tab-content" style="display: block; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Representative Enterprise Clients
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: var(--color-secondary);
//       ">
//         5M+ Sq.ft Corporate Space Delivered
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo1}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo2}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo3}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo4}" alt="ISRO" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo6}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo66}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo67}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo68}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo69}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo70}" alt="Prestige Group" class="project-logo-img" />
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: var(--color-secondary);
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Japanese Auto Firm
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Automotive / Manufacturing
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Challenge:</strong>
//           A major Japanese automotive company needed a 500-seat center in Whitefield, Bangalore — built to Tokyo HQ standards, in record time.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Solution:</strong>
//           Full turnkey execution — site analysis, government liaison, HVAC, electrical, networking, interior build-out. Delivered in 75 days.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">GCC Relevance:</strong>
//           Proof of GCC-grade infrastructure delivery at international quality benchmarks.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: var(--color-secondary);
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "Fidelitus Projects delivered our 500-seat center in Whitefield in a record 75 days. The quality equals our Tokyo HQ."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: black;
//       ">
//         — VP Operations, Major Japanese Auto Firm
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: black;
//         ">
//           5M+ Sq.ft Space Delivered
//         </div>
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- STYLES -->
//   <!-- ===================== -->

//   <style>

//     .projects-logo-grid {
//       display: grid;
//       grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//       gap: 1.5rem;
//       align-items: center;
//     }

//     .project-logo-card {
//       height: 90px;
//       padding: 0.6rem;
//       border-radius: 14px;
//       background: #ffffff;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       transition: all 0.25s ease;
//       box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//     }

//     .project-logo-card:hover {
//       transform: translateY(-4px);
//       box-shadow: 0 8px 20px rgba(0,0,0,0.25);
//     }

//     .project-logo-img {
//       max-height: 60px;
//       max-width: 100%;
//       object-fit: contain;
//       display: block;
//     }

//   </style>

// </div>

     
// <!-- Tab Content: Fidelitus FMS -->
// <div id="fm" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Managed Facility Clients
//       </h4>

//          <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//       color:rgb(113, 71, 212);
//       ">
//         99.5% SLA Compliance
//       </div>
//     </div>


   

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo11}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo12}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo5}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo14}" alt="ISRO" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo55}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo56}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo57}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo58}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo59}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo60}" alt="Embassy" class="project-logo-img" />
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color:rgb(113, 71, 212);
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//        Softtek
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         IT Services
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Challenge:</strong>
//          Softtek (global IT services) needed reliable, long-term facility management for their India operations.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Solution:</strong>
//           Fidelitus FM provided 5 years of continuous service: security, housekeeping, asset management, engineering operations. Zero downtime.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">GCC Relevance:</strong>
//           Long-term operational reliability is essential for GCC "Operate" phase — proven 99.5% SLA over multi-year engagement.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color:rgb(113, 71, 212);
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "We are working with Fidelitus Facility team since from 5 years. Disciplined service with great team work. Very dedicated and competing team."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: black;
//       ">
//         — Raghav Suvarna, Softtek
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: black;
//         ">
//           99.5% SLA Compliance
//         </div>
//       </div>

//     </div>

//   </div>

// </div>

// <!-- Tab Content: HR Labs -->
// <div id="hrlabs" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Trusted Talent Partners
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: var(--color-primary);
//       ">
//         50,000+ Candidates Sourced
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">
     

//           <div class="project-logo-card">
//         <img src="${logo77}" alt="KreditBee" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo78}" alt="KreditBee" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo79}" alt="KreditBee" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo80}" alt="KreditBee" class="project-logo-img" />
//       </div>


//           <div class="project-logo-card">
//         <img src="${logo81}" alt="KreditBee" class="project-logo-img" />
//       </div>
//             <div class="project-logo-card">
//         <img src="${logo82}" alt="KreditBee" class="project-logo-img" />
//       </div>
//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: var(--color-primary);
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Nordic Fintech
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Fintech / AI Engineering
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Challenge:</strong>
//           A Nordic fintech unicorn struggled to find qualified AI engineers in Bangalore's hyper-competitive talent market.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Solution:</strong>
//           HR Labs activated its Ghost Hiring methodology — sourcing specialized AI/ML candidates before the client’s Indian entity was formally established. 5 qualified leads delivered in Week 1.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">GCC Relevance:</strong>
//           Ghost Hiring — sourcing "Day 0" leadership before entity exists — is a core GCCaaS capability.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: var(--color-primary);
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "Finding AI engineers in Bangalore is hard. HR Labs gave us 5 qualified leads in Week 1. They understand the tech."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: black;
//       ">
//         — CTO, Nordic Fintech Unicorn
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: black;
//         ">
//          50,000+ Candidates Sourced
//         </div>

    

//       </div>

//     </div>

//   </div>

// </div>

//          <!-- Tab Content: FTS -->
// <div id="fts" class="fed-tab-content" style="display:none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom:4rem;">

//     <!-- Header -->
//     <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2rem; flex-wrap:wrap; gap:1rem;">

//       <h4 style="
//         font-size:0.95rem;
//         letter-spacing:2px;
//         text-transform:uppercase;
//         color:var(--color-text-muted);
//         margin:0;
//       ">
//         Technology & Services Clients
//       </h4>

//       <div style="
//         font-size:0.85rem;
//         font-weight:600;
//         color:rgb(8,174,204);
//       ">
//         200+ Technology Engagements
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height:1px;
//       background:var(--color-glass-border);
//       opacity:0.6;
//       margin-bottom:2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${fts1}" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${fts2}" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${fts3}" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${fts4}" class="project-logo-img" />
//       </div>

//          <div class="project-logo-card">
//         <img src="${fts5}" class="project-logo-img" />
//       </div>

//          <div class="project-logo-card">
//         <img src="${fts6}" class="project-logo-img" />
//       </div>

//          <div class="project-logo-card">
//         <img src="${fts7}" class="project-logo-img" />
//       </div>


//     </div>

//   </div>


//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:2.5rem;">

//     <div>

//       <h3 style="
//         color:rgb(8,174,204);
//         margin-bottom:1rem;
//         font-size:1.8rem;
//       ">
//         Global Retail Technology Client
//       </h3>

//       <p style="
//         color:var(--color-text-muted);
//         margin-bottom:2rem;
//         font-weight:500;
//       ">
//         Retail / Technology Infrastructure
//       </p>

//       <ul style="color:var(--color-text-muted); list-style:none; padding-left:0; margin-bottom:2rem;">

//         <li style="margin-bottom:1rem;">
//           🔹 <strong style="color:black;">Challenge:</strong>
//           Global retail enterprise required reliable IT infrastructure operations and managed technical services across India locations.
//         </li>

//         <li style="margin-bottom:1rem;">
//           🔹 <strong style="color:black;">Solution:</strong>
//           Fidelitus Technology Services deployed integrated technical support teams covering network operations, hardware lifecycle management, and system reliability monitoring.
//         </li>

//         <li style="margin-bottom:1rem;">
//           🔹 <strong style="color:black;">Result:</strong>
//           Continuous uptime across multi-site operations with proactive monitoring and support coverage.
//         </li>

//         <li style="margin-bottom:1rem;">
//           🔹 <strong style="color:black;">GCC Relevance:</strong>
//           FTS ensures operational continuity of digital infrastructure — a critical backbone for Global Capability Centers.
//         </li>

//       </ul>

//     </div>


//     <!-- Impact Card -->

//     <div style="
//       background:rgba(255,255,255,0.04);
//       border:1px solid var(--color-glass-border);
//       padding:2.5rem;
//       border-radius:16px;
//       backdrop-filter:blur(8px);
//     ">

//       <h4 style="
//         color:rgb(8,174,204);
//         margin-bottom:1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style:italic;
//         margin-bottom:1.2rem;
//         line-height:1.6;
//       ">
//         "The Fidelitus technology team ensures our systems run continuously without disruption. Reliable and highly responsive."
//       </p>

//       <div style="
//         font-weight:600;
//         font-size:0.9rem;
//         color:black;
//       ">
//         — Global IT Operations Head
//       </div>

//       <div style="
//         margin-top:2rem;
//         border-top:1px solid var(--color-glass-border);
//         padding-top:1.5rem;
//       ">

//         <div style="
//           font-size:1.5rem;
//           font-weight:700;
//           color:black;
//         ">
//           200+ Technology Engagements
//         </div>
//       </div>

//     </div>

//   </div>

// </div>
//         </div>
//       </div>
//     </section>
//   `;
// }










//==================>> Old one 

// //Projects

// import logo1 from '../../src/assets/clients/Softech.png'
// import logo2 from '../../src/assets/clients/honda_pro.jpeg'
// import logo3 from '../../src/assets/clients/wep.png'
// import logo4 from '../../src/assets/clients/toyota_pro.png'
// import logo6 from '../../src/assets/clients/prestige.jpeg'
// import logo66 from '../../src/assets/clients/dynpro.png'
// import logo67 from '../../src/assets/clients/relliance_pro.png'
// import logo68 from '../../src/assets/clients/tata_electronics.png'
// import logo69 from '../../src/assets/clients/thirdwavecofeeproj.jpg'
// import logo70 from '../../src/assets/clients/williams_pro.png'


// //hr
// import logo7 from '../../src/assets/clients/airtel.png'
// import logo8 from '../../src/assets/clients/bluetech.png'
// import logo9 from '../../src/assets/clients/kotak.png'
// import logo10 from '../../src/assets/clients/lkq.png'

// import logo77 from '../../src/assets/clients/visionethr.png'
// import logo78 from '../../src/assets/clients/celtonhr.jpeg'
// import logo79 from '../../src/assets/clients/ultravoilettehr.jpg'
// import logo80 from '../../src/assets/clients/tadamobilityhr.png'
// import logo81 from '../../src/assets/clients/tatahelathhr.png'
// import logo82 from '../../src/assets/clients/aitech_logohr.png'
// // import logo82 from '../../src/assets/clients/arisuniternhr.jpg'
// // import logo83 from '../../src/assets/clients/LDRA.jpeg'



// //fms
// import logo11 from '../../src/assets/clients/harmanfms.png'
// import logo12 from '../../src/assets/clients/Arisfms.png'
// import logo13 from '../../src/assets/clients/Softech.png'
// import logo14 from '../../src/assets/clients/lkq.png'
// import logo5 from '../../src/assets/clients/bgs_pro.png'
// import logo55 from '../../src/assets/clients/wiprofms.png'
// import logo56 from '../../src/assets/clients/rakutenfms.png'
// import logo57 from '../../src/assets/clients/brilliofms.png'
// import logo58 from '../../src/assets/clients/moralglobalfms.png'
// import logo59 from '../../src/assets/clients/netrodynefms1.jpg'
// import logo60 from '../../src/assets/clients/ecofy.png'



// //transaction
// import logo15 from '../../src/assets/clients/boschtr.png'
// import logo16 from '../../src/assets/clients/tata.png'
// import logo17 from '../../src/assets/clients/DASSAULT_SYSTEMS.png'
// import logo18 from '../../src/assets/clients/mashrek.jpeg'
// import logo19 from '../../src/assets/clients/Softech.png'
// import logo20 from '../../src/assets/clients/MTS.png'

// import logo21 from '../../src/assets/clients/APOLLO _TYRES.png'
// import logo22 from '../../src/assets/clients/ARROW_ELECTRONICS.png'
// import logo23 from '../../src/assets/clients/MTS.png'
// import logo24 from '../../src/assets/clients/kpi.png'



// //fts
// import fts1 from '../../src/assets/clients/festofts.png'
// import fts2 from '../../src/assets/clients/forsacfts.png'
// import fts3 from '../../src/assets/clients/himalayafts1.png'
// import fts4 from '../../src/assets/clients/kemwellfts.jpg'
// import fts5 from '../../src/assets/clients/RVITFTS.png'
// import fts6 from '../../src/assets/clients/scopemetalsfts.jpg'
// import fts7 from '../../src/assets/clients/suprajithfts.jpg'




// //
// // import logo21 from '../../src/assets/clients/APOLLO _TYRES.png'
// // import logo22 from '../../src/assets/clients/ARROW_ELECTRONICS.png'
// // import logo23 from '../../src/assets/clients/MTS.png'
// // import logo24 from '../../src/assets/clients/kpi.png'



// export function renderFederation() {
//   return `
//     <section id="federation" style="padding: 6rem 0;">
//       <div class="container">
//         <div style="text-align: center; margin-bottom: 4rem;" class="reveal">
//           <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">The Federation</h2>
//           <p style="color: var(--color-text-muted);">The Integrated Power of Fidelitus Corp. Explore our specialized spokes.</p>
//         </div>

//         <div class="glass-card reveal" style="min-height: 500px;">
//           <!-- Tabs Navigation -->
//           <div style="display: flex; border-bottom: 1px solid var(--color-glass-border); margin-bottom: 2rem; overflow-x: auto;">
//           <button class="fed-tab-btn" onclick="openFedTab(event, 'tr')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">Fidelitus Transaction</button>
//             <button class="fed-tab-btn active" onclick="openFedTab(event, 'projects')" style="padding: 1rem 2rem; background: transparent; border: none; color: white; cursor: pointer; border-bottom: 2px solid var(--color-secondary); font-size: 1.1rem; white-space: nowrap;">Fidelitus Projects</button>
//             <button class="fed-tab-btn" onclick="openFedTab(event, 'fm')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">Fidelitus FMS</button>
//             <button class="fed-tab-btn" onclick="openFedTab(event, 'hrlabs')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">HR Labs</button>
//             <button class="fed-tab-btn" onclick="openFedTab(event, 'fts')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">FTS</button>
//           </div>



// <!-- Tab Content: Fidelitus Transaction -->
// <div id="tr" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Strategic Real Estate Clients
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: #ff3b2f;
//       ">
//         700+ Transactions Closed
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo15}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo16}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo17}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo18}" alt="ISRO" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo19}" alt="KreditBee" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo20}" alt="KreditBee" class="project-logo-img" />
//       </div>

//         <div class="project-logo-card">
//         <img src="${logo21}" alt="KreditBee" class="project-logo-img" />
//       </div>

//         <div class="project-logo-card">
//         <img src="${logo22}" alt="KreditBee" class="project-logo-img" />
//       </div>

//         <div class="project-logo-card">
//         <img src="${logo23}" alt="KreditBee" class="project-logo-img" />
//       </div>

//         <div class="project-logo-card">
//         <img src="${logo24}" alt="KreditBee" class="project-logo-img" />
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: #ff3b2f;
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Large Energy Enterprise
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Energy / Manufacturing Sector
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Challenge:</strong>
//           A major energy enterprise required a Grade-A office space in Bangalore within tight timelines and a competitive real estate market.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Solution:</strong>
//           Fidelitus Transactions deployed its site selection team, identifying and negotiating premium properties aligned with technical and strategic requirements.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Result:</strong>
//           Ideal office space secured with full end-to-end transaction management.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">GCC Relevance:</strong>
//           Demonstrates Fidelitus’s ability to source and structure premium real estate — the foundational first step in any GCC establishment.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: #ff3b2f;
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "The Fidelitus transaction team delivered exceptional results. We secured the ideal office space quickly and efficiently."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: white;
//       ">
//         — Senior Vice President, Energy Enterprise
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//         ">
//           700+
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//           Enterprise Transactions Executed
//         </div>

//       </div>

//     </div>

//   </div>

// </div>






// <!-- Tab Content: Fidelitus Projects -->
// <div id="projects" class="fed-tab-content" style="display: block; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Representative Enterprise Clients
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: var(--color-secondary);
//       ">
//         5M+ Sq.ft Corporate Space Delivered
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo1}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo2}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo3}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo4}" alt="ISRO" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo6}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo66}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo67}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo68}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo69}" alt="Prestige Group" class="project-logo-img" />
//       </div>
//         <div class="project-logo-card">
//         <img src="${logo70}" alt="Prestige Group" class="project-logo-img" />
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: var(--color-secondary);
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Japanese Auto Firm
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Automotive / Manufacturing
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Challenge:</strong>
//           A major Japanese automotive company needed a 500-seat center in Whitefield, Bangalore — built to Tokyo HQ standards, in record time.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Solution:</strong>
//           Full turnkey execution — site analysis, government liaison, HVAC, electrical, networking, interior build-out. Delivered in 75 days.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">GCC Relevance:</strong>
//           Proof of GCC-grade infrastructure delivery at international quality benchmarks.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: var(--color-secondary);
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "Fidelitus Projects delivered our 500-seat center in Whitefield in a record 75 days. The quality equals our Tokyo HQ."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: white;
//       ">
//         — VP Operations, Major Japanese Auto Firm
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//         ">
//           5M+ Sq.ft
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//           Corporate Space Delivered
//         </div>

//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- STYLES -->
//   <!-- ===================== -->

//   <style>

//     .projects-logo-grid {
//       display: grid;
//       grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//       gap: 1.5rem;
//       align-items: center;
//     }

//     .project-logo-card {
//       height: 90px;
//       padding: 0.6rem;
//       border-radius: 14px;
//       background: #ffffff;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       transition: all 0.25s ease;
//       box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//     }

//     .project-logo-card:hover {
//       transform: translateY(-4px);
//       box-shadow: 0 8px 20px rgba(0,0,0,0.25);
//     }

//     .project-logo-img {
//       max-height: 60px;
//       max-width: 100%;
//       object-fit: contain;
//       display: block;
//     }

//   </style>

// </div>

     
// <!-- Tab Content: Fidelitus FMS -->
// <div id="fm" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Managed Facility Clients
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: #ff00de;
//       ">
//         99.5% SLA Compliance
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo11}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo12}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo5}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo14}" alt="ISRO" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo55}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo56}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo57}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo58}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo59}" alt="Embassy" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo60}" alt="Embassy" class="project-logo-img" />
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: #ff00de;
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Global IT Services Client
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         IT Services / Enterprise Operations
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Challenge:</strong>
//           A global IT services firm required reliable, long-term facility management for their India operations.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Solution:</strong>
//           Fidelitus FMS delivered 5+ years of continuous service covering security, housekeeping, asset management, and engineering operations — ensuring zero operational downtime.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">GCC Relevance:</strong>
//           Operational reliability is critical in the "Operate" phase of GCCaaS — proven 99.5% SLA performance across multi-year engagement.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: #ff00de;
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "We have partnered with Fidelitus Facility team for over 5 years. Disciplined service, strong teamwork, and highly dependable operations."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: white;
//       ">
//         — Senior Operations Leader, Global IT Firm
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//         ">
//           99.5%
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//           SLA Compliance
//         </div>

//       </div>

//     </div>

//   </div>

// </div>

// <!-- Tab Content: HR Labs -->
// <div id="hrlabs" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Trusted Talent Partners
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: var(--color-primary);
//       ">
//         50,000+ Candidates Sourced
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">
     

//           <div class="project-logo-card">
//         <img src="${logo77}" alt="KreditBee" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo78}" alt="KreditBee" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo79}" alt="KreditBee" class="project-logo-img" />
//       </div>

//           <div class="project-logo-card">
//         <img src="${logo80}" alt="KreditBee" class="project-logo-img" />
//       </div>


//           <div class="project-logo-card">
//         <img src="${logo81}" alt="KreditBee" class="project-logo-img" />
//       </div>
//             <div class="project-logo-card">
//         <img src="${logo82}" alt="KreditBee" class="project-logo-img" />
//       </div>
//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: var(--color-primary);
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Nordic Fintech Unicorn
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Fintech / AI Engineering
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Challenge:</strong>
//           A Nordic fintech unicorn struggled to find qualified AI engineers in Bangalore’s hyper-competitive talent market.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">Solution:</strong>
//           HR Labs activated its Ghost Hiring methodology — sourcing specialized AI/ML candidates before the client’s Indian entity was formally established. 5 qualified leads delivered in Week 1.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: black;">GCC Relevance:</strong>
//           Ghost Hiring — sourcing "Day 0" leadership before entity exists — is a core GCCaaS capability.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: var(--color-primary);
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "Finding AI engineers in Bangalore is hard. HR Labs gave us 5 qualified leads in Week 1. They understand the tech landscape."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: white;
//       ">
//         — CTO, Nordic Fintech Unicorn
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//         ">
//           50,000+
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//           Candidates Sourced
//         </div>

//       </div>

//     </div>

//   </div>

// </div>

//          <!-- Tab Content: FTS -->
// <div id="fts" class="fed-tab-content" style="display:none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom:4rem;">

//     <!-- Header -->
//     <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2rem; flex-wrap:wrap; gap:1rem;">

//       <h4 style="
//         font-size:0.95rem;
//         letter-spacing:2px;
//         text-transform:uppercase;
//         color:var(--color-text-muted);
//         margin:0;
//       ">
//         Technology & Services Clients
//       </h4>

//       <div style="
//         font-size:0.85rem;
//         font-weight:600;
//         color:rgb(8,174,204);
//       ">
//         200+ Technology Engagements
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height:1px;
//       background:var(--color-glass-border);
//       opacity:0.6;
//       margin-bottom:2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${fts1}" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${fts2}" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${fts3}" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${fts4}" class="project-logo-img" />
//       </div>

//          <div class="project-logo-card">
//         <img src="${fts5}" class="project-logo-img" />
//       </div>

//          <div class="project-logo-card">
//         <img src="${fts6}" class="project-logo-img" />
//       </div>

//          <div class="project-logo-card">
//         <img src="${fts7}" class="project-logo-img" />
//       </div>


//     </div>

//   </div>


//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:2.5rem;">

//     <div>

//       <h3 style="
//         color:rgb(8,174,204);
//         margin-bottom:1rem;
//         font-size:1.8rem;
//       ">
//         Global Retail Technology Client
//       </h3>

//       <p style="
//         color:var(--color-text-muted);
//         margin-bottom:2rem;
//         font-weight:500;
//       ">
//         Retail / Technology Infrastructure
//       </p>

//       <ul style="color:var(--color-text-muted); list-style:none; padding-left:0; margin-bottom:2rem;">

//         <li style="margin-bottom:1rem;">
//           🔹 <strong style="color:black;">Challenge:</strong>
//           Global retail enterprise required reliable IT infrastructure operations and managed technical services across India locations.
//         </li>

//         <li style="margin-bottom:1rem;">
//           🔹 <strong style="color:black;">Solution:</strong>
//           Fidelitus Technology Services deployed integrated technical support teams covering network operations, hardware lifecycle management, and system reliability monitoring.
//         </li>

//         <li style="margin-bottom:1rem;">
//           🔹 <strong style="color:black;">Result:</strong>
//           Continuous uptime across multi-site operations with proactive monitoring and support coverage.
//         </li>

//         <li style="margin-bottom:1rem;">
//           🔹 <strong style="color:black;">GCC Relevance:</strong>
//           FTS ensures operational continuity of digital infrastructure — a critical backbone for Global Capability Centers.
//         </li>

//       </ul>

//     </div>


//     <!-- Impact Card -->

//     <div style="
//       background:rgba(255,255,255,0.04);
//       border:1px solid var(--color-glass-border);
//       padding:2.5rem;
//       border-radius:16px;
//       backdrop-filter:blur(8px);
//     ">

//       <h4 style="
//         color:rgb(8,174,204);
//         margin-bottom:1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style:italic;
//         margin-bottom:1.2rem;
//         line-height:1.6;
//       ">
//         "The Fidelitus technology team ensures our systems run continuously without disruption. Reliable and highly responsive."
//       </p>

//       <div style="
//         font-weight:600;
//         font-size:0.9rem;
//         color:white;
//       ">
//         — Global IT Operations Head
//       </div>

//       <div style="
//         margin-top:2rem;
//         border-top:1px solid var(--color-glass-border);
//         padding-top:1.5rem;
//       ">

//         <div style="
//           font-size:2rem;
//           font-weight:700;
//           color:white;
//         ">
//           99.8%
//         </div>

//         <div style="
//           font-size:0.85rem;
//           color:var(--color-text-muted);
//         ">
//           System Uptime
//         </div>

//       </div>

//     </div>

//   </div>

// </div>

//         </div>
//       </div>
//     </section>
//   `;
// }









//===============>>>> Old one 





// import logo1 from '../../src/assets/clients/bmrcl.jpeg'
// import logo2 from '../../src/assets/clients/brigade.png'
// import logo3 from '../../src/assets/clients/embassy.png'
// import logo4 from '../../src/assets/clients/isro.jpeg'
// import logo5 from '../../src/assets/clients/kredbee.png'
// import logo6 from '../../src/assets/clients/prestige.jpeg'

// import logo7 from '../../src/assets/clients/airtel.png'
// import logo8 from '../../src/assets/clients/bluetech.png'
// import logo9 from '../../src/assets/clients/kotak.png'
// import logo10 from '../../src/assets/clients/lkq.png'


// import logo11 from '../../src/assets/clients/harmanfms.png'
// import logo12 from '../../src/assets/clients/Arisfms.png'
// import logo13 from '../../src/assets/clients/Softech.png'
// import logo14 from '../../src/assets/clients/lkq.png'


// import logo15 from '../../src/assets/clients/boschtr.png'
// import logo16 from '../../src/assets/clients/tata.png'
// import logo17 from '../../src/assets/clients/tatapowertr.png'
// import logo18 from '../../src/assets/clients/ikptr.png'
// import logo19 from '../../src/assets/clients/meggittr.png'




// export function renderFederation() {
//   return `
//     <section id="federation" style="padding: 6rem 0;">
//       <div class="container">
//         <div style="text-align: center; margin-bottom: 4rem;" class="reveal">
//           <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">The Federation</h2>
//           <p style="color: var(--color-text-muted);">The Integrated Power of Fidelitus Corp. Explore our specialized spokes.</p>
//         </div>

//         <div class="glass-card reveal" style="min-height: 500px;">
//           <!-- Tabs Navigation -->
//           <div style="display: flex; border-bottom: 1px solid var(--color-glass-border); margin-bottom: 2rem; overflow-x: auto;">
//             <button class="fed-tab-btn active" onclick="openFedTab(event, 'projects')" style="padding: 1rem 2rem; background: transparent; border: none; color: white; cursor: pointer; border-bottom: 2px solid var(--color-secondary); font-size: 1.1rem; white-space: nowrap;">Fidelitus Projects</button>
//             <button class="fed-tab-btn" onclick="openFedTab(event, 'hrlabs')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">HR Labs</button>
//             <button class="fed-tab-btn" onclick="openFedTab(event, 'fm')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">Fidelitus FMS</button>
//                         <button class="fed-tab-btn" onclick="openFedTab(event, 'tr')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">Fidelitus Transaction</button>
//                                     <button class="fed-tab-btn" onclick="openFedTab(event, 'fts')" style="padding: 1rem 2rem; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; white-space: nowrap;">FTS</button>
//           </div>

// <!-- Tab Content: Fidelitus Projects -->
// <div id="projects" class="fed-tab-content" style="display: block; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Representative Enterprise Clients
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: var(--color-secondary);
//       ">
//         700+ Transactions Delivered
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo1}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo2}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo3}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo4}" alt="ISRO" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo5}" alt="KreditBee" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo6}" alt="Prestige Group" class="project-logo-img" />
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: var(--color-secondary);
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Japanese Auto Firm
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Automotive / Manufacturing
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Challenge:</strong>
//           A major Japanese automotive company needed a 500-seat center in Whitefield, Bangalore — built to Tokyo HQ standards, in record time.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Solution:</strong>
//           Full turnkey execution — site analysis, government liaison, HVAC, electrical, networking, interior build-out. Delivered in 75 days.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">GCC Relevance:</strong>
//           Proof of GCC-grade infrastructure delivery at international quality benchmarks.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: var(--color-secondary);
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "Fidelitus Projects delivered our 500-seat center in Whitefield in a record 75 days. The quality equals our Tokyo HQ."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: white;
//       ">
//         — VP Operations, Major Japanese Auto Firm
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//         ">
//           5M+ Sq.ft
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//           Corporate Space Delivered
//         </div>

//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- STYLES -->
//   <!-- ===================== -->

//   <style>

//     .projects-logo-grid {
//       display: grid;
//       grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//       gap: 1.5rem;
//       align-items: center;
//     }

//     .project-logo-card {
//       height: 90px;
//       padding: 0.6rem;
//       border-radius: 14px;
//       background: #ffffff;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       transition: all 0.25s ease;
//       box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//     }

//     .project-logo-card:hover {
//       transform: translateY(-4px);
//       box-shadow: 0 8px 20px rgba(0,0,0,0.25);
//     }

//     .project-logo-img {
//       max-height: 60px;
//       max-width: 100%;
//       object-fit: contain;
//       display: block;
//     }

//   </style>

// </div>

//          <!-- Tab Content: HR Labs -->
// <div id="hrlabs" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Trusted Talent Partners
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: var(--color-primary);
//       ">
//         50,000+ Candidates Sourced
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">
//       <div class="project-logo-card">
//         <img src="${logo7}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo8}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo9}" alt="ISRO" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo10}" alt="KreditBee" class="project-logo-img" />
//       </div>
//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: var(--color-primary);
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Nordic Fintech Unicorn
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Fintech / AI Engineering
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Challenge:</strong>
//           A Nordic fintech unicorn struggled to find qualified AI engineers in Bangalore’s hyper-competitive talent market.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Solution:</strong>
//           HR Labs activated its Ghost Hiring methodology — sourcing specialized AI/ML candidates before the client’s Indian entity was formally established. 5 qualified leads delivered in Week 1.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">GCC Relevance:</strong>
//           Ghost Hiring — sourcing "Day 0" leadership before entity exists — is a core GCCaaS capability.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: var(--color-primary);
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "Finding AI engineers in Bangalore is hard. HR Labs gave us 5 qualified leads in Week 1. They understand the tech landscape."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: white;
//       ">
//         — CTO, Nordic Fintech Unicorn
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//         ">
//           50,000+
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//           Candidates Sourced
//         </div>

//       </div>

//     </div>

//   </div>

// </div>

//          <!-- Tab Content: Fidelitus FMS -->
// <div id="fm" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Managed Facility Clients
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: #ff00de;
//       ">
//         99.5% SLA Compliance
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo11}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo12}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo13}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo14}" alt="ISRO" class="project-logo-img" />
//       </div>

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: #ff00de;
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Global IT Services Client
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         IT Services / Enterprise Operations
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Challenge:</strong>
//           A global IT services firm required reliable, long-term facility management for their India operations.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Solution:</strong>
//           Fidelitus FMS delivered 5+ years of continuous service covering security, housekeeping, asset management, and engineering operations — ensuring zero operational downtime.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">GCC Relevance:</strong>
//           Operational reliability is critical in the "Operate" phase of GCCaaS — proven 99.5% SLA performance across multi-year engagement.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: #ff00de;
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "We have partnered with Fidelitus Facility team for over 5 years. Disciplined service, strong teamwork, and highly dependable operations."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: white;
//       ">
//         — Senior Operations Leader, Global IT Firm
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//         ">
//           99.5%
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//           SLA Compliance
//         </div>

//       </div>

//     </div>

//   </div>

// </div>


//            <!-- Tab Content: Fidelitus Transaction -->
//         <!-- Tab Content: Fidelitus Transaction -->
// <div id="tr" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">

//   <!-- ===================== -->
//   <!-- ENTERPRISE CLIENT STRIP -->
//   <!-- ===================== -->

//   <div style="margin-bottom: 4rem;">

//     <!-- Header Row -->
//     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">

//       <h4 style="
//         font-size: 0.95rem;
//         letter-spacing: 2px;
//         text-transform: uppercase;
//         color: var(--color-text-muted);
//         margin: 0;
//       ">
//         Strategic Real Estate Clients
//       </h4>

//       <div style="
//         font-size: 0.85rem;
//         font-weight: 600;
//         color: #ff3b2f;
//       ">
//         700+ Transactions Closed
//       </div>

//     </div>

//     <!-- Divider -->
//     <div style="
//       height: 1px;
//       background: var(--color-glass-border);
//       opacity: 0.6;
//       margin-bottom: 2.5rem;
//     "></div>

//     <!-- Logo Grid -->
//     <div class="projects-logo-grid">

//       <div class="project-logo-card">
//         <img src="${logo15}" alt="BMRCL" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo16}" alt="Brigade Group" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo17}" alt="Embassy" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo18}" alt="ISRO" class="project-logo-img" />
//       </div>

//       <div class="project-logo-card">
//         <img src="${logo19}" alt="KreditBee" class="project-logo-img" />
//       </div>

    

//     </div>

//   </div>

//   <!-- ===================== -->
//   <!-- CASE STUDY -->
//   <!-- ===================== -->

//   <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem;">

//     <div>

//       <h3 style="
//         color: #ff3b2f;
//         margin-bottom: 1rem;
//         font-size: 1.8rem;
//       ">
//         Large Energy Enterprise
//       </h3>

//       <p style="
//         color: var(--color-text-muted);
//         margin-bottom: 2rem;
//         font-weight: 500;
//       ">
//         Energy / Manufacturing Sector
//       </p>

//       <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem; padding-left: 0;">
        
//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Challenge:</strong>
//           A major energy enterprise required a Grade-A office space in Bangalore within tight timelines and a competitive real estate market.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Solution:</strong>
//           Fidelitus Transactions deployed its site selection team, identifying and negotiating premium properties aligned with technical and strategic requirements.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">Result:</strong>
//           Ideal office space secured with full end-to-end transaction management.
//         </li>

//         <li style="margin-bottom: 1rem;">
//           🔹 <strong style="color: white;">GCC Relevance:</strong>
//           Demonstrates Fidelitus’s ability to source and structure premium real estate — the foundational first step in any GCC establishment.
//         </li>

//       </ul>

//     </div>

//     <!-- Impact Card -->
//     <div style="
//       background: rgba(255,255,255,0.04);
//       border: 1px solid var(--color-glass-border);
//       padding: 2.5rem;
//       border-radius: 16px;
//       backdrop-filter: blur(8px);
//     ">

//       <h4 style="
//         color: #ff3b2f;
//         margin-bottom: 1.2rem;
//       ">
//         Client Impact
//       </h4>

//       <p style="
//         font-style: italic;
//         margin-bottom: 1.2rem;
//         line-height: 1.6;
//       ">
//         "The Fidelitus transaction team delivered exceptional results. We secured the ideal office space quickly and efficiently."
//       </p>

//       <div style="
//         font-weight: 600;
//         font-size: 0.9rem;
//         color: white;
//       ">
//         — Senior Vice President, Energy Enterprise
//       </div>

//       <div style="
//         margin-top: 2rem;
//         border-top: 1px solid var(--color-glass-border);
//         padding-top: 1.5rem;
//       ">

//         <div style="
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//         ">
//           700+
//         </div>

//         <div style="
//           font-size: 0.85rem;
//           color: var(--color-text-muted);
//         ">
//           Enterprise Transactions Executed
//         </div>

//       </div>

//     </div>

//   </div>

// </div>


//            <!-- Tab Content: FTS -->
//           <div id="fts" class="fed-tab-content" style="display: none; animation: fadeIn 0.5s;">
//             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 3rem;">
//               <div>
//                 <h3 style="color:rgb(8, 174, 204); margin-bottom: 1rem; font-size: 1.8rem;">Operations & Facility Spoke</h3>
//                 <p style="color: var(--color-text-muted); margin-bottom: 2rem;">
//                   Ensuring 99.5% Uptime. We manage the "Live" environment—Security, Hygiene, and Engineering Operations.
//                 </p>
//                 <h4 style="color: white; margin-bottom: 0.5rem;">Core Activities:</h4>
//                 <ul style="color: var(--color-text-muted); list-style: none; margin-bottom: 2rem;">
//                   <li style="margin-bottom: 0.5rem;">🔹 <strong>EHS Audits:</strong> Conducting quarterly Environment, Health & Safety audits for global compliance.</li>
//                   <li style="margin-bottom: 0.5rem;">🔹 <strong>Physical Security:</strong> 24/7 Guards, CCTV monitoring, and Biometric Access Control management.</li>
//                   <li style="margin-bottom: 0.5rem;">🔹 <strong>Asset Management:</strong> Tracking leased laptops and server room maintenance.</li>
//                 </ul>
//               </div>
//               <div style="background: rgba(255,255,255,0.03); padding: 2rem; border-radius: 12px;">
//                 <h4 style="color: #ff00de; margin-bottom: 1rem;">Client Impact</h4>
//                 <p style="font-style: italic; margin-bottom: 1rem;">"Zero downtime in 2 years. The FM team treats our facility like a critical asset. Highly professional."</p>
//                 <div style="font-weight: bold; font-size: 0.9rem;">- Admin Head, Global Retail Giant</div>
//                  <div style="margin-top: 2rem; border-top: 1px solid var(--color-glass-border); padding-top: 1rem;">
//                   <div style="font-size: 2rem; font-weight: bold;">99.5%</div>
//                   <div style="font-size: 0.8rem; color: var(--color-text-muted);">SLA Compliance</div>
//                 </div>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   `;
// }
