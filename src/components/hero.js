import globalBg from '../../src/assets/logos/global.png'
import FidelitusLogo from '../../src/assets/clients/fidelitusgcclogo.png'

export function renderHero() {
  return `
    <section class="hero-section">

      <style>

        .hero-section{
          position:relative;
          min-height:100svh;
          display:flex;
          align-items:center;
          justify-content:center;
          text-align:center;
          padding:6rem 1.5rem;
          background:#ffffff;
          overflow:hidden;
        }

        .hero-section::before{
          content:"";
          position:absolute;
          inset:0;
          background-image:url(${globalBg});
          background-size:cover;
          background-position:center;
          opacity:0.08;
          z-index:0;
        }

        .hero-section::after{
          content:"";
          position:absolute;
          width:600px;
          height:600px;
          background:radial-gradient(circle,rgba(37,99,235,0.25),transparent 60%);
          top:-200px;
          right:-200px;
          filter:blur(120px);
          z-index:0;
        }

        /* ══ LOGO — absolute top left ══ */
        .hero-logo-wrap {
          position: absolute;
          top: 1.8rem;
          left: 2rem;
          z-index: 10;
        }

        .hero-logo {
          height: 64px;
          width: auto;
          object-fit: contain;
          display: block;
        }

        .hero-container{
          position:relative;
          z-index:2;
          max-width:950px;
          width:100%;
          margin:auto;
          animation:heroFade 1s ease forwards;
          opacity:0;
          transform:translateY(30px);
        }

        .hero-title{
          font-size:clamp(2.4rem,6vw,4.5rem);
          font-weight:700;
          line-height:1.2;
          margin-bottom:1.5rem;
          color:var(--color-text);
        }

        .hero-title span{
          background:linear-gradient(90deg,var(--color-primary),#4da3ff);
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .hero-subtitle{
          font-size:clamp(1rem,3vw,1.25rem);
          margin-bottom:1.5rem;
          display:flex;
          justify-content:center;
          gap:.5rem;
          flex-wrap:wrap;
        }

        .hero-subtitle .line-one{ color:var(--color-text-muted); }
        .hero-subtitle .separator{ color:var(--color-primary); font-weight:600; }
        .hero-subtitle .line-two{ color:var(--color-text); font-weight:600; }

        .hero-description{
          font-size:clamp(.95rem,3vw,1.05rem);
          color:var(--color-text-muted);
          max-width:780px;
          margin:0 auto 2.8rem auto;
          line-height:1.7;
        }

        .hero-description strong{ color:var(--color-text); }

        .hero-buttons{
          display:flex;
          justify-content:center;
          gap:1rem;
          flex-wrap:wrap;
        }

        .hero-btn-primary,
        .hero-btn-secondary,
        .hero-btn-tertiary{
          padding:.9rem 1.8rem;
          border-radius:50px;
          font-weight:600;
          cursor:pointer;
          transition:.3s ease;
          font-size:.95rem;
        }

        .hero-btn-primary{
          background:var(--gradient-main);
          color:white;
          border:none;
          box-shadow:0 6px 20px rgba(37,99,235,0.25);
        }

        .hero-btn-primary:hover{
          transform:translateY(-3px);
          box-shadow:0 10px 30px rgba(37,99,235,0.35);
        }

        .hero-btn-secondary{
          border:1px solid var(--color-primary);
          background:#ffffff;
          color:var(--color-primary);
        }

        .hero-btn-secondary:hover{
          background:rgba(37,99,235,0.05);
          transform:translateY(-3px);
        }

        .hero-btn-tertiary{
          border:1px solid var(--color-glass-border);
          background:#f8fafc;
          color:var(--color-text);
        }

        .hero-btn-tertiary:hover{
          background:#eef2ff;
          transform:translateY(-3px);
        }

        @media(max-width:768px){
          .hero-section{ padding:5rem 1.2rem; }
          .hero-logo-wrap{ top:1.2rem; left:1.2rem; }
          .hero-logo{ height: 52px; }
          .hero-buttons{ flex-direction:column; align-items:center; }
          .hero-btn-primary,
          .hero-btn-secondary,
          .hero-btn-tertiary{ width:100%; max-width:320px; }
          .hero-subtitle{ flex-direction:column; gap:.3rem; }
          .hero-section::after{ width:350px; height:350px; }
        }

        @keyframes heroFade{
          to{ opacity:1; transform:translateY(0); }
        }

      </style>

      <!-- Logo top left, no bar, no background -->
      <div class="hero-logo-wrap">
        <img src="${FidelitusLogo}" alt="Fidelitus" class="hero-logo" />
      </div>

      <div class="hero-container">

        <h1 class="hero-title">
          Global Capability Center <br>
          <span>as a Service (GCCaaS)</span>
        </h1>

        <p class="hero-subtitle">
          <span class="line-one">Establish. Operate. Transfer.</span>
          <span class="separator"> | </span>
          <span class="line-two">The Prime Contractor for your India Story.</span>
        </p>

        <p class="hero-description">
          <strong>"Integrated Execution Certainty"</strong> — Fidelitus is the Prime Contractor that handles everything from "muddy boots" construction to "Agentic AI" talent orchestration. We target the Spectrum Gap — mid-market firms (50-200 Seater) too large for simple staffing, too small to self-manage a Grade-A captive center in India.
        </p>

        <div class="hero-buttons">

          <button class="hero-btn-primary">
            Start Your Journey
          </button>

          <button class="hero-btn-secondary">
            Download India Entry Guide
          </button>

          <button class="hero-btn-tertiary"
            onclick="window.location.href='/gcc_comprehensive_estimator_complete.html'">
            CFO Calculator
          </button>

        </div>

      </div>

    </section>
  `;
}












//=====>> Uldating logo and video


// import globalBg from '../../src/assets/logos/global.png'
// // import FidelitusLogo from '../../src/assets/clients/fidelituslogo.png'
// import FidelitusLogo from '../../src/assets/clients/fidelitusgcclogo.png'

// export function renderHero() {
//   return `
//     <section class="hero-section">

//       <style>

//         .hero-section{
//           position:relative;
//           min-height:100svh;
//           display:flex;
//           align-items:center;
//           justify-content:center;
//           text-align:center;
//           padding:6rem 1.5rem;
//           background:#ffffff;
//           overflow:hidden;
//         }

//         .hero-section::before{
//           content:"";
//           position:absolute;
//           inset:0;
//           background-image:url(${globalBg});
//           background-size:cover;
//           background-position:center;
//           opacity:0.08;
//           z-index:0;
//         }

//         .hero-section::after{
//           content:"";
//           position:absolute;
//           width:600px;
//           height:600px;
//           background:radial-gradient(circle,rgba(37,99,235,0.25),transparent 60%);
//           top:-200px;
//           right:-200px;
//           filter:blur(120px);
//           z-index:0;
//         }

//         /* ══ LOGO — absolute top left ══ */
//         .hero-logo-wrap {
//           position: absolute;
//           top: 1.8rem;
//           left: 2rem;
//           z-index: 10;
//         }

//         .hero-logo {
//           height: 44px;
//           width: auto;
//           object-fit: contain;
//           display: block;
//         }

//         .hero-container{
//           position:relative;
//           z-index:2;
//           max-width:950px;
//           width:100%;
//           margin:auto;
//           animation:heroFade 1s ease forwards;
//           opacity:0;
//           transform:translateY(30px);
//         }

//         .hero-title{
//           font-size:clamp(2.4rem,6vw,4.5rem);
//           font-weight:700;
//           line-height:1.2;
//           margin-bottom:1.5rem;
//           color:var(--color-text);
//         }

//         .hero-title span{
//           background:linear-gradient(90deg,var(--color-primary),#4da3ff);
//           -webkit-background-clip:text;
//           -webkit-text-fill-color:transparent;
//         }

//         .hero-subtitle{
//           font-size:clamp(1rem,3vw,1.25rem);
//           margin-bottom:1.5rem;
//           display:flex;
//           justify-content:center;
//           gap:.5rem;
//           flex-wrap:wrap;
//         }

//         .hero-subtitle .line-one{ color:var(--color-text-muted); }
//         .hero-subtitle .separator{ color:var(--color-primary); font-weight:600; }
//         .hero-subtitle .line-two{ color:var(--color-text); font-weight:600; }

//         .hero-description{
//           font-size:clamp(.95rem,3vw,1.05rem);
//           color:var(--color-text-muted);
//           max-width:780px;
//           margin:0 auto 2.8rem auto;
//           line-height:1.7;
//         }

//         .hero-description strong{ color:var(--color-text); }

//         .hero-buttons{
//           display:flex;
//           justify-content:center;
//           gap:1rem;
//           flex-wrap:wrap;
//         }

//         .hero-btn-primary,
//         .hero-btn-secondary,
//         .hero-btn-tertiary{
//           padding:.9rem 1.8rem;
//           border-radius:50px;
//           font-weight:600;
//           cursor:pointer;
//           transition:.3s ease;
//           font-size:.95rem;
//         }

//         .hero-btn-primary{
//           background:var(--gradient-main);
//           color:white;
//           border:none;
//           box-shadow:0 6px 20px rgba(37,99,235,0.25);
//         }

//         .hero-btn-primary:hover{
//           transform:translateY(-3px);
//           box-shadow:0 10px 30px rgba(37,99,235,0.35);
//         }

//         .hero-btn-secondary{
//           border:1px solid var(--color-primary);
//           background:#ffffff;
//           color:var(--color-primary);
//         }

//         .hero-btn-secondary:hover{
//           background:rgba(37,99,235,0.05);
//           transform:translateY(-3px);
//         }

//         .hero-btn-tertiary{
//           border:1px solid var(--color-glass-border);
//           background:#f8fafc;
//           color:var(--color-text);
//         }

//         .hero-btn-tertiary:hover{
//           background:#eef2ff;
//           transform:translateY(-3px);
//         }

//         @media(max-width:768px){
//           .hero-section{ padding:5rem 1.2rem; }
//           .hero-logo-wrap{ top:1.2rem; left:1.2rem; }
//           .hero-logo{ height:36px; }
//           .hero-buttons{ flex-direction:column; align-items:center; }
//           .hero-btn-primary,
//           .hero-btn-secondary,
//           .hero-btn-tertiary{ width:100%; max-width:320px; }
//           .hero-subtitle{ flex-direction:column; gap:.3rem; }
//           .hero-section::after{ width:350px; height:350px; }
//         }

//         @keyframes heroFade{
//           to{ opacity:1; transform:translateY(0); }
//         }

//       </style>

//       <!-- Logo top left, no bar, no background -->
//       <div class="hero-logo-wrap">
//         <img src="${FidelitusLogo}" alt="Fidelitus" class="hero-logo" />
//       </div>

//       <div class="hero-container">

//         <h1 class="hero-title">
//           Global Capability Center <br>
//           <span>as a Service (GCCaaS)</span>
//         </h1>

//         <p class="hero-subtitle">
//           <span class="line-one">Establish. Operate. Transfer.</span>
//           <span class="separator"> | </span>
//           <span class="line-two">The Prime Contractor for your India Story.</span>
//         </p>

//         <p class="hero-description">
//           <strong>"Integrated Execution Certainty"</strong> — Fidelitus is the Prime Contractor that handles everything from "muddy boots" construction to "Agentic AI" talent orchestration. We target the Spectrum Gap — mid-market firms (50-200 Seater) too large for simple staffing, too small to self-manage a Grade-A captive center in India.
//         </p>

//         <div class="hero-buttons">

//           <button class="hero-btn-primary">
//             Start Your Journey
//           </button>

//           <button class="hero-btn-secondary">
//             Download India Entry Guide
//           </button>

//           <button class="hero-btn-tertiary"
//             onclick="window.location.href='/gcc_comprehensive_estimator_complete.html'">
//             CFO Calculator
//           </button>

//         </div>

//       </div>

//     </section>
//   `;
// }


//----->> Old one


// import globalBg from '../../src/assets/logos/global.png'
// import FidelitusLogo from '../../src/assets/clients/fidelituslogo.png'

// export function renderHero() {
//   return `
//     <section class="hero-section">

//       <style>

//         .hero-section{
//           position:relative;
//           min-height:100svh;
//           display:flex;
//           align-items:center;
//           justify-content:center;
//           text-align:center;
//           padding:6rem 1.5rem;
//           background:#ffffff;
//           overflow:hidden;
//         }

//         .hero-section::before{
//           content:"";
//           position:absolute;
//           inset:0;
//           background-image:url(${globalBg});
//           background-size:cover;
//           background-position:center;
//           opacity:0.08;
//           z-index:0;
//         }

//         .hero-section::after{
//           content:"";
//           position:absolute;
//           width:600px;
//           height:600px;
//           background:radial-gradient(circle,rgba(37,99,235,0.25),transparent 60%);
//           top:-200px;
//           right:-200px;
//           filter:blur(120px);
//           z-index:0;
//         }

//         /* ══ LOGO ══ */
//         .hero-logo-bar {
//           position: fixed;
//           top: 0; left: 0; right: 0;
//           z-index: 100;
//           padding: 1rem 2rem;
//           display: flex;
//           align-items: center;
//           background: rgba(255,255,255,0.85);
//           backdrop-filter: blur(12px);
//           -webkit-backdrop-filter: blur(12px);
//           border-bottom: 1px solid rgba(30,80,220,0.08);
//           box-shadow: 0 2px 16px rgba(30,80,220,0.06);
//         }

//         .hero-logo {
//           height: 42px;
//           width: auto;
//           object-fit: contain;
//           display: block;
//         }

//         .hero-container{
//           position:relative;
//           z-index:2;
//           max-width:950px;
//           width:100%;
//           margin:auto;
//           animation:heroFade 1s ease forwards;
//           opacity:0;
//           transform:translateY(30px);
//         }

//         .hero-title{
//           font-size:clamp(2.4rem,6vw,4.5rem);
//           font-weight:700;
//           line-height:1.2;
//           margin-bottom:1.5rem;
//           color:var(--color-text);
//         }

//         .hero-title span{
//           background:linear-gradient(90deg,var(--color-primary),#4da3ff);
//           -webkit-background-clip:text;
//           -webkit-text-fill-color:transparent;
//         }

//         .hero-subtitle{
//           font-size:clamp(1rem,3vw,1.25rem);
//           margin-bottom:1.5rem;
//           display:flex;
//           justify-content:center;
//           gap:.5rem;
//           flex-wrap:wrap;
//         }

//         .hero-subtitle .line-one{ color:var(--color-text-muted); }
//         .hero-subtitle .separator{ color:var(--color-primary); font-weight:600; }
//         .hero-subtitle .line-two{ color:var(--color-text); font-weight:600; }

//         .hero-description{
//           font-size:clamp(.95rem,3vw,1.05rem);
//           color:var(--color-text-muted);
//           max-width:780px;
//           margin:0 auto 2.8rem auto;
//           line-height:1.7;
//         }

//         .hero-description strong{ color:var(--color-text); }

//         .hero-buttons{
//           display:flex;
//           justify-content:center;
//           gap:1rem;
//           flex-wrap:wrap;
//         }

//         .hero-btn-primary,
//         .hero-btn-secondary,
//         .hero-btn-tertiary{
//           padding:.9rem 1.8rem;
//           border-radius:50px;
//           font-weight:600;
//           cursor:pointer;
//           transition:.3s ease;
//           font-size:.95rem;
//         }

//         .hero-btn-primary{
//           background:var(--gradient-main);
//           color:white;
//           border:none;
//           box-shadow:0 6px 20px rgba(37,99,235,0.25);
//         }

//         .hero-btn-primary:hover{
//           transform:translateY(-3px);
//           box-shadow:0 10px 30px rgba(37,99,235,0.35);
//         }

//         .hero-btn-secondary{
//           border:1px solid var(--color-primary);
//           background:#ffffff;
//           color:var(--color-primary);
//         }

//         .hero-btn-secondary:hover{
//           background:rgba(37,99,235,0.05);
//           transform:translateY(-3px);
//         }

//         .hero-btn-tertiary{
//           border:1px solid var(--color-glass-border);
//           background:#f8fafc;
//           color:var(--color-text);
//         }

//         .hero-btn-tertiary:hover{
//           background:#eef2ff;
//           transform:translateY(-3px);
//         }

//         @media(max-width:768px){
//           .hero-section{ padding:5rem 1.2rem; }
//           .hero-logo-bar{ padding:0.8rem 1.2rem; }
//           .hero-logo{ height:34px; }

//           .hero-buttons{
//             flex-direction:column;
//             align-items:center;
//           }

//           .hero-btn-primary,
//           .hero-btn-secondary,
//           .hero-btn-tertiary{
//             width:100%;
//             max-width:320px;
//           }

//           .hero-subtitle{ flex-direction:column; gap:.3rem; }
//           .hero-section::after{ width:350px; height:350px; }
//         }

//         @keyframes heroFade{
//           to{ opacity:1; transform:translateY(0); }
//         }

//       </style>

//       <!-- Fixed top navbar with logo -->
//       <div class="hero-logo-bar">
//         <img src="${FidelitusLogo}" alt="Fidelitus" class="hero-logo" />
//       </div>

//       <div class="hero-container">

//         <h1 class="hero-title">
//           Global Capability Center <br>
//           <span>as a Service (GCCaaS)</span>
//         </h1>

//         <p class="hero-subtitle">
//           <span class="line-one">Establish. Operate. Transfer.</span>
//           <span class="separator"> | </span>
//           <span class="line-two">The Prime Contractor for your India Story.</span>
//         </p>

//         <p class="hero-description">
//           <strong>"Integrated Execution Certainty"</strong> — Fidelitus is the Prime Contractor that handles everything from "muddy boots" construction to "Agentic AI" talent orchestration. We target the Spectrum Gap — mid-market firms (50-200 Seater) too large for simple staffing, too small to self-manage a Grade-A captive center in India.
//         </p>

//         <div class="hero-buttons">

//           <button class="hero-btn-primary">
//             Start Your Journey
//           </button>

//           <button class="hero-btn-secondary">
//             Download India Entry Guide
//           </button>

//           <button class="hero-btn-tertiary"
//             onclick="window.location.href='/gcc_comprehensive_estimator_complete.html'">
//             CFO Calculator
//           </button>

//         </div>

//       </div>

//     </section>
//   `;
// }






//======>> Old one

// import globalBg from '../../src/assets/logos/global.png'
// import FidelitusLogo from '../../src/assets/clients/fidelituslogo.png'



// export function renderHero() {
//   return `
//     <section class="hero-section">

//       <style>

//         .hero-section{
//           position:relative;
//           min-height:100svh;
//           display:flex;
//           align-items:center;
//           justify-content:center;
//           text-align:center;
//           padding:6rem 1.5rem;
//           background:#ffffff;
//           overflow:hidden;
//         }

//         /* Soft global background image */

//         .hero-section::before{
//           content:"";
//           position:absolute;
//           inset:0;
//           background-image:url(${globalBg});
//           background-size:cover;
//           background-position:center;
//           opacity:0.08;
//           z-index:0;
//         }

//         /* gradient glow */

//         .hero-section::after{
//           content:"";
//           position:absolute;
//           width:600px;
//           height:600px;
//           background:radial-gradient(circle,rgba(37,99,235,0.25),transparent 60%);
//           top:-200px;
//           right:-200px;
//           filter:blur(120px);
//           z-index:0;
//         }

//         .hero-container{
//           position:relative;
//           z-index:2;
//           max-width:950px;
//           width:100%;
//           margin:auto;
//           animation:heroFade 1s ease forwards;
//           opacity:0;
//           transform:translateY(30px);
//         }

//         /* TITLE */

//         .hero-title{
//           font-size:clamp(2.4rem,6vw,4.5rem);
//           font-weight:700;
//           line-height:1.2;
//           margin-bottom:1.5rem;
//           color:var(--color-text);
//         }

//         .hero-title span{
//           background:linear-gradient(90deg,var(--color-primary),#4da3ff);
//           -webkit-background-clip:text;
//           -webkit-text-fill-color:transparent;
//         }

//         /* SUBTITLE */

//         .hero-subtitle{
//           font-size:clamp(1rem,3vw,1.25rem);
//           margin-bottom:1.5rem;
//           display:flex;
//           justify-content:center;
//           gap:.5rem;
//           flex-wrap:wrap;
//         }

//         .hero-subtitle .line-one{
//           color:var(--color-text-muted);
//         }

//         .hero-subtitle .separator{
//           color:var(--color-primary);
//           font-weight:600;
//         }

//         .hero-subtitle .line-two{
//           color:var(--color-text);
//           font-weight:600;
//         }

//         /* DESCRIPTION */

//         .hero-description{
//           font-size:clamp(.95rem,3vw,1.05rem);
//           color:var(--color-text-muted);
//           max-width:780px;
//           margin:0 auto 2.8rem auto;
//           line-height:1.7;
//         }

//         .hero-description strong{
//           color:var(--color-text);
//         }

//         /* BUTTONS */

//         .hero-buttons{
//           display:flex;
//           justify-content:center;
//           gap:1rem;
//           flex-wrap:wrap;
//         }

//         .hero-btn-primary,
//         .hero-btn-secondary,
//         .hero-btn-tertiary{
//           padding:.9rem 1.8rem;
//           border-radius:50px;
//           font-weight:600;
//           cursor:pointer;
//           transition:.3s ease;
//           font-size:.95rem;
//         }

//         /* Primary */

//         .hero-btn-primary{
//           background:var(--gradient-main);
//           color:white;
//           border:none;
//           box-shadow:0 6px 20px rgba(37,99,235,0.25);
//         }

//         .hero-btn-primary:hover{
//           transform:translateY(-3px);
//           box-shadow:0 10px 30px rgba(37,99,235,0.35);
//         }

//         /* Secondary */

//         .hero-btn-secondary{
//           border:1px solid var(--color-primary);
//           background:#ffffff;
//           color:var(--color-primary);
//         }

//         .hero-btn-secondary:hover{
//           background:rgba(37,99,235,0.05);
//           transform:translateY(-3px);
//         }

//         /* tertiary */

//         .hero-btn-tertiary{
//           border:1px solid var(--color-glass-border);
//           background:#f8fafc;
//           color:var(--color-text);
//         }

//         .hero-btn-tertiary:hover{
//           background:#eef2ff;
//           transform:translateY(-3px);
//         }

//         /* MOBILE */

//         @media(max-width:768px){

//           .hero-section{
//             padding:5rem 1.2rem;
//           }

//           .hero-buttons{
//             flex-direction:column;
//             align-items:center;
//           }

//           .hero-btn-primary,
//           .hero-btn-secondary,
//           .hero-btn-tertiary{
//             width:100%;
//             max-width:320px;
//           }

//           .hero-subtitle{
//             flex-direction:column;
//             gap:.3rem;
//           }

//           .hero-section::after{
//             width:350px;
//             height:350px;
//           }

//         }

//         @keyframes heroFade{
//           to{
//             opacity:1;
//             transform:translateY(0);
//           }
//         }

//       </style>

//       <div class="hero-container">

//         <h1 class="hero-title">
//           Global Capability Center <br>
//           <span>as a Service (GCCaaS)</span>
//         </h1>

//         <p class="hero-subtitle">
//           <span class="line-one">
//             Establish. Operate. Transfer.
//           </span>
//           <span class="separator"> | </span>
//           <span class="line-two">
//             The Prime Contractor for your India Story.
//           </span>
//         </p>

//         <p class="hero-description">
//           <strong>"Integrated Execution Certainty"</strong> — Fidelitus is the Prime Contractor that handles everything from "muddy boots" construction to "Agentic AI" talent orchestration. We target the Spectrum Gap — mid-market firms (50-200 Seater) too large for simple staffing, too small to self-manage a Grade-A captive center in India.
//         </p>

//         <div class="hero-buttons">

//           <button class="hero-btn-primary">
//             Start Your Journey
//           </button>

//           <button class="hero-btn-secondary">
//             Download India Entry Guide
//           </button>

//           <button class="hero-btn-tertiary"
//             onclick="window.location.href='/gcc_comprehensive_estimator_complete.html'">
//             CFO Calculator
//           </button>

//         </div>

//       </div>

//     </section>
//   `;
// }








//=========>> Old 1 black


// import globalBg from '../../src/assets/logos/global.png'

// export function renderHero() {
//   return `
//     <section class="hero-section">

//       <style>
//         .hero-section {
//           position: relative;
//           min-height: 100svh; /* FIX for mobile browsers */
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           text-align: center;
//           padding: 4rem 1.5rem;
//           background-image: url(${globalBg});
//           background-size: cover;
//           background-position: center;
//           background-repeat: no-repeat;
//           overflow: hidden;
//         }

//         .hero-section::before {
//           content: "";
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(
//             to bottom,
//             rgba(5,10,30,0.85),
//             rgba(5,15,45,0.92)
//           );
//           z-index: 0;
//         }

//         /* Reduce glow size for mobile */
//         .hero-section::after {
//           content: "";
//           position: absolute;
//           width: 500px;
//           height: 500px;
//           background: radial-gradient(circle, rgba(0,102,255,0.25), transparent 60%);
//           bottom: -150px;
//           right: -150px;
//           filter: blur(100px);
//           z-index: 0;
//         }

//         .hero-container {
//           position: relative;
//           z-index: 2;
//           max-width: 1000px;
//           width: 100%;
//           margin: 0 auto;
//           opacity: 0;
//           transform: translateY(30px);
//           animation: heroFade 1s ease forwards;
//         }

//         .hero-title {
//           font-size: clamp(2.2rem, 6vw, 4.5rem);
//           font-weight: 700;
//           line-height: 1.2;
//           margin-bottom: 1.5rem;
//         }

//         .hero-title span {
//           background: linear-gradient(90deg, var(--color-primary), #4da3ff);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .hero-subtitle {
//           font-size: clamp(1rem, 3.5vw, 1.3rem);
//           margin-bottom: 1.5rem;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           gap: 0.5rem;
//           flex-wrap: wrap;
//         }

//         .hero-subtitle .line-one {
//           color: var(--color-text-muted);
//         }

//         .hero-subtitle .separator {
//           color: var(--color-primary);
//           font-weight: 600;
//         }

//         .hero-subtitle .line-two {
//           font-weight: 700;
//           color: #ffffff;
//         }

//         .hero-description {
//           font-size: clamp(0.95rem, 3.5vw, 1.05rem);
//           color: rgba(255,255,255,0.8);
//           max-width: 800px;
//           margin: 0 auto 2.5rem auto;
//           line-height: 1.7;
//         }

//         .hero-description strong {
//           color: #ffffff;
//           font-weight: 600;
//         }

//         .hero-buttons {
//           display: flex;
//           justify-content: center;
//           gap: 1rem;
//           flex-wrap: wrap;
//         }

//         .hero-btn-primary,
//         .hero-btn-secondary,
//         .hero-btn-tertiary {
//           padding: 0.9rem 1.8rem;
//           border-radius: 50px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: 0.3s ease;
//           white-space: nowrap;
//         }

//         .hero-btn-primary {
//           background: linear-gradient(90deg, var(--color-primary), #4da3ff);
//           border: none;
//           color: white;
//         }

//         .hero-btn-primary:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 8px 25px rgba(0,102,255,0.4);
//         }

//         .hero-btn-secondary {
//           border: 1px solid var(--color-primary);
//           background: transparent;
//           color: var(--color-primary);
//         }

//         .hero-btn-secondary:hover {
//           background: rgba(0,102,255,0.1);
//           transform: translateY(-3px);
//         }

//         .hero-btn-tertiary {
//           border: 1px solid rgba(255,255,255,0.3);
//           background: rgba(255,255,255,0.05);
//           color: #ffffff;
//         }

//         .hero-btn-tertiary:hover {
//           background: rgba(255,255,255,0.12);
//           border-color: #ffffff;
//           transform: translateY(-3px);
//         }

//         /* MOBILE OPTIMIZATION */
//         @media (max-width: 768px) {
//           .hero-section {
//             padding: 5rem 1.2rem;
//           }

//           .hero-buttons {
//             flex-direction: column;
//             align-items: center;
//           }

//           .hero-btn-primary,
//           .hero-btn-secondary,
//           .hero-btn-tertiary {
//             width: 100%;
//             max-width: 320px;
//           }

//           .hero-subtitle {
//             flex-direction: column;
//             gap: 0.3rem;
//           }

//           .hero-section::after {
//             width: 300px;
//             height: 300px;
//             bottom: -100px;
//             right: -100px;
//           }
//         }

//         @keyframes heroFade {
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       </style>

//       <div class="hero-container">

//         <h1 class="hero-title">
//           Global Capability Center <br>
//           <span>as a Service (GCCaaS)</span>
//         </h1>

//         <p class="hero-subtitle">
//           <span class="line-one">
//             Establish. Operate. Transfer.
//           </span>
//           <span class="separator"> | </span>
//           <span class="line-two">
//             The Prime Contractor for your India Story.
//           </span>
//         </p>

//         <p class="hero-description">
//           <strong>"Integrated Execution Certainty"</strong> — Fidelitus is the Prime Contractor 
//           that handles everything from "muddy boots" construction to "Agentic AI" talent orchestration. 
//           We target the Spectrum Gap — mid-market firms (50-200 Seater) too large for simple staffing, 
//           too small to self-manage a Grade-A captive center in India.
//         </p>

//         <div class="hero-buttons">
//           <button class="hero-btn-primary">Start Your Journey</button>
//           <button class="hero-btn-secondary">Download India Entry Guide</button>
//           <button class="hero-btn-tertiary" onclick="window.location.href='/gcc_comprehensive_estimator_complete.html'">
//             CFO Calculator
//           </button>
//         </div>
//       </div>
//     </section>
//   `;
// }
