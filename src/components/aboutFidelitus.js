import globalBg from '../../src/assets/logos/global.png'

export function renderAboutFidelitus() {
  return `
<section class="af-section">

<style>

@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Outfit:wght@300;400;500;600&display=swap');

/* SECTION */

.af-section{
position:relative;
padding:9rem 0 11rem;
background:#ffffff;
font-family:'Outfit',sans-serif;
overflow:hidden;
color:var(--color-text);
}

/* Background image */

.af-bg{
position:absolute;
inset:0;
background-image:url(${globalBg});
background-size:cover;
background-position:center;
opacity:.04;
z-index:0;
}

/* Aurora */

.af-aurora{
position:absolute;
inset:0;
pointer-events:none;
}

.af-aurora::before{
content:'';
position:absolute;
width:700px;
height:600px;
background:radial-gradient(circle,rgba(37,99,235,.08),transparent 70%);
top:-200px;
left:-200px;
animation:afAurora1 14s ease-in-out infinite alternate;
}

.af-aurora::after{
content:'';
position:absolute;
width:600px;
height:500px;
background:radial-gradient(circle,rgba(6,182,212,.08),transparent 70%);
bottom:-150px;
right:-150px;
animation:afAurora2 18s ease-in-out infinite alternate;
}

@keyframes afAurora1{
from{transform:translate(0,0)}
to{transform:translate(120px,80px)}
}

@keyframes afAurora2{
from{transform:translate(0,0)}
to{transform:translate(-80px,-60px)}
}

/* GRID BACKGROUND */

.af-grid-lines{
position:absolute;
inset:0;
background-image:
linear-gradient(rgba(0,0,0,.03) 1px,transparent 1px),
linear-gradient(90deg,rgba(0,0,0,.03) 1px,transparent 1px);
background-size:64px 64px;
opacity:.3;
}

/* CONTAINER */

.af-container{
position:relative;
z-index:2;
width:90%;
max-width:1200px;
margin:auto;
}

/* EYEBROW */

.af-eyebrow{
display:flex;
align-items:center;
gap:10px;
font-size:.75rem;
font-weight:600;
letter-spacing:.22em;
text-transform:uppercase;
color:var(--color-primary);
margin-bottom:1.5rem;
}

.af-eyebrow-line{
width:36px;
height:2px;
background:linear-gradient(90deg,var(--color-primary),transparent);
}

/* TITLE */

.af-title{
font-family:'Cormorant Garamond',serif;
font-size:clamp(3rem,6vw,5.5rem);
font-weight:300;
line-height:1.05;
color:#0f172a;
}

.af-title em{
font-style:italic;
font-weight:600;
background:linear-gradient(90deg,var(--color-primary),#4da3ff);
-webkit-background-clip:text;
-webkit-text-fill-color:transparent;
}

/* DIVIDER */

.af-divider{
width:260px;
height:2px;
background:linear-gradient(90deg,var(--color-primary),transparent);
margin:2.5rem 0;
}

/* NOT PILLS */

.af-not-row{
display:flex;
gap:.8rem;
flex-wrap:wrap;
margin-bottom:3rem;
}

.af-not-pill{
padding:.6rem 1.1rem;
border-radius:100px;
background:#f8fafc;
border:1px solid #e5e7eb;
font-size:.85rem;
color:#64748b;
transition:.3s;
}

.af-not-pill:hover{
transform:translateY(-2px);
background:#fff1f2;
border-color:#fecaca;
}

/* PRIME */

.af-prime{
font-family:'Cormorant Garamond',serif;
font-size:clamp(1.6rem,3vw,2.3rem);
margin-bottom:.4rem;
}

.af-prime strong{
color:var(--color-primary);
}

.af-prime-sub{
font-size:.8rem;
color:#94a3b8;
letter-spacing:.18em;
text-transform:uppercase;
margin-bottom:3rem;
}

/* INTEGRATION GRID */

.af-integrate-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
gap:1rem;
margin-bottom:5rem;
}

.af-integrate-item{
padding:1.2rem 1.4rem;
border-radius:14px;
background:#ffffff;
border:1px solid #e5e7eb;
box-shadow:0 4px 16px rgba(0,0,0,.04);
transition:.35s;
}

.af-integrate-item:hover{
transform:translateY(-5px);
border-color:var(--color-primary);
box-shadow:0 12px 30px rgba(37,99,235,.12);
}

.af-integrate-icon{
font-size:1.2rem;
margin-bottom:.4rem;
}

/* ENGAGEMENT */

.af-engage-header{
display:flex;
align-items:center;
gap:1rem;
margin-bottom:1rem;
}

.af-engage-label{
font-size:.75rem;
font-weight:600;
letter-spacing:.2em;
text-transform:uppercase;
color:var(--color-primary);
}

.af-engage-line{
flex:1;
height:1px;
background:linear-gradient(90deg,var(--color-primary),transparent);
}

.af-engage-title{
font-family:'Cormorant Garamond',serif;
font-size:clamp(2rem,4vw,3rem);
margin-bottom:3rem;
}

.af-engage-title em{
color:var(--color-primary);
}

/* BOT GRID */

.af-bot-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
gap:1.5rem;
}

.af-bot-card{
background:#ffffff;
border-radius:18px;
padding:2.8rem 2.2rem;
border:1px solid #e5e7eb;
box-shadow:0 8px 30px rgba(0,0,0,.05);
transition:.35s;
position:relative;
}

.af-bot-card:hover{
transform:translateY(-8px);
box-shadow:0 18px 40px rgba(0,0,0,.12);
border-color:rgba(37,99,235,.3);
}

.af-bot-number{
position:absolute;
top:1rem;
right:1.5rem;
font-size:4rem;
font-family:'Cormorant Garamond',serif;
color:rgba(37,99,235,.06);
}

.af-bot-icon{
font-size:2rem;
margin-bottom:1rem;
}

.af-bot-title{
font-family:'Cormorant Garamond',serif;
font-size:1.8rem;
margin-bottom:1rem;
}

.af-bot-list{
list-style:none;
padding:0;
margin:0;
}

.af-bot-list li{
font-size:.9rem;
margin-bottom:.6rem;
padding-left:1.2rem;
position:relative;
color:#64748b;
}

.af-bot-list li::before{
content:"→";
position:absolute;
left:0;
color:var(--color-primary);
}

/* CLOSING */

.af-closing{
margin-top:4rem;
padding:2.5rem 3rem;
border-radius:18px;
background:#f8fafc;
border:1px solid #e5e7eb;
display:flex;
justify-content:space-between;
align-items:center;
gap:2rem;
}

.af-closing-text{
font-family:'Cormorant Garamond',serif;
font-size:1.5rem;
}

.af-closing-badge{
padding:.8rem 2rem;
border-radius:100px;
background:var(--gradient-main);
color:#fff;
font-size:.75rem;
letter-spacing:.12em;
text-transform:uppercase;
}

/* MOBILE */

@media(max-width:900px){

.af-bot-grid{
grid-template-columns:1fr;
}

.af-closing{
flex-direction:column;
text-align:center;
}

}

@media(max-width:600px){

.af-integrate-grid{
grid-template-columns:1fr 1fr;
}

.af-section{
padding:7rem 0 9rem;
}

}

</style>

<div class="af-bg"></div>
<div class="af-aurora"></div>
<div class="af-grid-lines"></div>

<div class="af-container">

<div class="af-eyebrow">
<span class="af-eyebrow-line"></span>
About Fidelitus
</div>

<h2 class="af-title">
Execution is<br><em>Our Strategy.</em>
</h2>

<div class="af-divider"></div>

<div class="af-not-row">
<div class="af-not-pill">Not a consultant writing reports.</div>
<div class="af-not-pill">Not a landlord leasing office space</div>
<div class="af-not-pill">Not a staffing firm filling seats</div>
</div>

<p class="af-prime">We are a <strong>Prime GCC Partner.</strong></p>
<p class="af-prime-sub">One Contract · One Invoice · One Owner</p>

<div class="af-integrate-grid">

${[
["🏗️","Real Estate & Infrastructure"],
["⚖️","Legal & Compliance"],
["🔐","IT & Security Architecture"],
["🎯","HR & Talent Acquisition"],
["📋","Payroll & Governance"],
["🗼","PMO Control Tower Execution"],
].map(([icon,label])=>`

<div class="af-integrate-item">
<span class="af-integrate-icon">${icon}</span>
${label}
</div>

`).join('')}

</div>

<div class="af-engagement">

<div class="af-engage-header">
<span class="af-engage-label">Our Engagement Model</span>
<span class="af-engage-line"></span>
</div>

<h3 class="af-engage-title">
Build. Operate. <em>Transfer.</em>
</h3>

<div class="af-bot-grid">

<div class="af-bot-card">
<span class="af-bot-number">01</span>
<span class="af-bot-icon">🏗️</span>
<div class="af-bot-title">Build</div>
<ul class="af-bot-list">
<li>Entity formation & structuring</li>
<li>Tax & banking setup</li>
<li>Executive & engineering hiring</li>
<li>Infrastructure provisioning</li>
</ul>
</div>

<div class="af-bot-card">
<span class="af-bot-number">02</span>
<span class="af-bot-icon">⚙️</span>
<div class="af-bot-title">Operate</div>
<ul class="af-bot-list">
<li>Compliance monitoring</li>
<li>Enterprise IT operations</li>
<li>Cybersecurity architecture</li>
<li>PMO reporting</li>
</ul>
</div>

<div class="af-bot-card">
<span class="af-bot-number">03</span>
<span class="af-bot-icon">🤝</span>
<div class="af-bot-title">Transfer</div>
<ul class="af-bot-list">
<li>Zero-disruption handover</li>
<li>Asset documentation</li>
<li>Employee migration</li>
<li>Designed for exit from Day 1</li>
</ul>
</div>

</div>

</div>

<div class="af-closing">
<p class="af-closing-text">
We design for <strong>exit from Day 1</strong> — not as an afterthought.
</p>
<div class="af-closing-badge">Day 1 Ready</div>
</div>

</div>

</section>
`;
}






// import globalBg from '../../src/assets/logos/global.png'

// export function renderAboutFidelitus() {
//   return `
//     <section class="af-section">

//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,600&family=Outfit:wght@300;400;500;600&display=swap');

//         /* ── Root ── */
//         .af-section {
//           position: relative;
//           padding: 10rem 0 12rem;
//           background: #f4f6ff;
//           font-family: 'Outfit', sans-serif;
//           overflow: hidden;
//           color: #0c1340;
//         }

//         /* ── Subtle background image ── */
//         .af-bg {
//           position: absolute;
//           inset: 0;
//           background-image: url(${globalBg});
//           background-size: cover;
//           background-position: center;
//           opacity: 0.03;
//           z-index: 0;
//         }

//         /* ── Light aurora blobs ── */
//         .af-aurora {
//           position: absolute;
//           inset: 0;
//           z-index: 0;
//           overflow: hidden;
//           pointer-events: none;
//         }

//         .af-aurora::before {
//           content: '';
//           position: absolute;
//           width: 900px; height: 700px;
//           background: radial-gradient(ellipse, rgba(79,70,229,0.08) 0%, transparent 70%);
//           top: -200px; left: -200px;
//           animation: afAurora1 14s ease-in-out infinite alternate;
//         }

//         .af-aurora::after {
//           content: '';
//           position: absolute;
//           width: 700px; height: 600px;
//           background: radial-gradient(ellipse, rgba(6,182,212,0.07) 0%, transparent 70%);
//           bottom: -100px; right: -100px;
//           animation: afAurora2 18s ease-in-out infinite alternate;
//         }

//         @keyframes afAurora1 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(120px, 80px) scale(1.2); }
//         }

//         @keyframes afAurora2 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(-80px, -60px) scale(1.15); }
//         }

//         /* ── Grid lines ── */
//         .af-grid-lines {
//           position: absolute;
//           inset: 0;
//           background-image:
//             linear-gradient(rgba(79,70,229,0.04) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(79,70,229,0.04) 1px, transparent 1px);
//           background-size: 64px 64px;
//           z-index: 0;
//           animation: afGridDrift 25s linear infinite;
//         }

//         @keyframes afGridDrift {
//           from { transform: translate(0,0); }
//           to   { transform: translate(64px, 64px); }
//         }

//         /* ── Container ── */
//         .af-container {
//           position: relative;
//           z-index: 2;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         /* ── Eyebrow ── */
//         .af-eyebrow {
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           font-size: 0.7rem;
//           font-weight: 600;
//           letter-spacing: 0.22em;
//           text-transform: uppercase;
//           color: #4f46e5;
//           margin-bottom: 1.5rem;
//           opacity: 0;
//           animation: afSlideRight 0.7s ease forwards 0.3s;
//         }

//         .af-eyebrow-line {
//           width: 36px; height: 1.5px;
//           background: linear-gradient(90deg, #4f46e5, transparent);
//           border-radius: 2px;
//         }

//         /* ── Main title ── */
//         .af-title {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: clamp(3.5rem, 7vw, 6rem);
//           font-weight: 300;
//           line-height: 1.05;
//           letter-spacing: -0.02em;
//           color: #0c1340;
//           margin-bottom: 0;
//           opacity: 0;
//           animation: afSlideRight 0.8s ease forwards 0.5s;
//         }

//         .af-title em {
//           font-style: italic;
//           font-weight: 600;
//           background: linear-gradient(120deg, #4f46e5, #0891b2);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         /* ── Divider ── */
//         .af-divider {
//           width: 0;
//           height: 2px;
//           background: linear-gradient(90deg, #4f46e5, #0891b2, transparent);
//           margin: 3rem 0;
//           animation: afExpandLine 1s ease forwards 1s;
//           border-radius: 2px;
//         }

//         @keyframes afExpandLine {
//           to { width: 320px; }
//         }

//         /* ── NOT pills ── */
//         .af-not-row {
//           display: flex;
//           gap: 1rem;
//           flex-wrap: wrap;
//           margin-bottom: 3.5rem;
//           opacity: 0;
//           animation: afFadeUp 0.7s ease forwards 1.1s;
//         }

//         .af-not-pill {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           padding: 0.65rem 1.2rem;
//           border-radius: 100px;
//           background: rgba(239,68,68,0.05);
//           border: 1px solid rgba(239,68,68,0.2);
//           font-size: 0.85rem;
//           color: #6b7280;
//           transition: all 0.3s ease;
//           cursor: default;
//         }

//         .af-not-pill:hover {
//           background: rgba(239,68,68,0.09);
//           border-color: rgba(239,68,68,0.35);
//           color: #111827;
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(239,68,68,0.1);
//         }

//         .af-not-pill::before {
//           content: '✕';
//           color: #ef4444;
//           font-size: 0.68rem;
//           font-weight: 700;
//         }

//         /* ── Prime statement ── */
//         .af-prime {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: clamp(1.8rem, 3vw, 2.6rem);
//           font-weight: 400;
//           line-height: 1.4;
//           color: #1e1b4b;
//           margin-bottom: 0.4rem;
//           opacity: 0;
//           animation: afFadeUp 0.7s ease forwards 1.3s;
//         }

//         .af-prime strong {
//           color: #4f46e5;
//           font-weight: 600;
//         }

//         .af-prime-sub {
//           font-size: 0.82rem;
//           color: #9ca3af;
//           letter-spacing: 0.18em;
//           text-transform: uppercase;
//           margin-bottom: 3rem;
//           opacity: 0;
//           animation: afFadeUp 0.6s ease forwards 1.5s;
//         }

//         /* ── Integration grid ── */
//         .af-integrate-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//           gap: 1rem;
//           margin-bottom: 6rem;
//           opacity: 0;
//           animation: afFadeUp 0.7s ease forwards 1.6s;
//         }

//         .af-integrate-item {
//           position: relative;
//           padding: 1.2rem 1.5rem;
//           border-radius: 14px;
//           background: #ffffff;
//           border: 1px solid rgba(79,70,229,0.12);
//           font-size: 0.9rem;
//           font-weight: 500;
//           color: #374151;
//           box-shadow: 0 2px 12px rgba(79,70,229,0.05);
//           transition: all 0.35s ease;
//           overflow: hidden;
//           cursor: default;
//         }

//         .af-integrate-item::before {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 100%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(79,70,229,0.06), transparent);
//           transition: left 0.5s ease;
//         }

//         .af-integrate-item:hover::before { left: 100%; }

//         .af-integrate-item:hover {
//           background: #f5f3ff;
//           border-color: rgba(79,70,229,0.3);
//           color: #1e1b4b;
//           transform: translateY(-4px);
//           box-shadow: 0 16px 40px rgba(79,70,229,0.12);
//         }

//         .af-integrate-icon {
//           font-size: 1.2rem;
//           margin-bottom: 0.5rem;
//           display: block;
//           transition: transform 0.4s ease;
//         }

//         .af-integrate-item:hover .af-integrate-icon {
//           transform: scale(1.2) rotate(-6deg);
//         }

//         /* ── Engagement section ── */
//         .af-engage-header {
//           display: flex;
//           align-items: center;
//           gap: 1.5rem;
//           margin-bottom: 1rem;
//         }

//         .af-engage-label {
//           font-size: 0.7rem;
//           font-weight: 600;
//           letter-spacing: 0.2em;
//           text-transform: uppercase;
//           color: #4f46e5;
//           white-space: nowrap;
//         }

//         .af-engage-line {
//           flex: 1;
//           height: 1px;
//           background: linear-gradient(90deg, rgba(79,70,229,0.3), transparent);
//         }

//         .af-engage-title {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: clamp(2.2rem, 4vw, 3.2rem);
//           font-weight: 300;
//           color: #0c1340;
//           margin-bottom: 3rem;
//           line-height: 1.2;
//         }

//         .af-engage-title em {
//           font-style: italic;
//           color: #0891b2;
//         }

//         /* ── BOT cards ── */
//         .af-bot-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 1.5px;
//           background: linear-gradient(135deg, rgba(79,70,229,0.15), rgba(8,145,178,0.1));
//           border-radius: 24px;
//           overflow: hidden;
//           box-shadow:
//             0 4px 6px rgba(79,70,229,0.04),
//             0 20px 60px rgba(79,70,229,0.08),
//             0 0 0 1px rgba(79,70,229,0.08);
//         }

//         .af-bot-card {
//           background: #ffffff;
//           padding: 3rem 2.5rem;
//           position: relative;
//           overflow: hidden;
//           transition: background 0.4s ease, transform 0.3s ease;
//         }

//         .af-bot-card::after {
//           content: '';
//           position: absolute;
//           bottom: 0; left: 0; right: 0;
//           height: 3px;
//           background: linear-gradient(90deg, #4f46e5, #0891b2);
//           transform: scaleX(0);
//           transform-origin: left;
//           transition: transform 0.5s ease;
//         }

//         .af-bot-card:hover::after { transform: scaleX(1); }

//         .af-bot-card:hover {
//           background: #fafbff;
//         }

//         .af-bot-number {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: 5.5rem;
//           font-weight: 300;
//           line-height: 1;
//           color: rgba(79,70,229,0.05);
//           position: absolute;
//           top: 0.8rem; right: 1.5rem;
//           transition: color 0.4s ease;
//           user-select: none;
//           letter-spacing: -0.04em;
//         }

//         .af-bot-card:hover .af-bot-number {
//           color: rgba(79,70,229,0.09);
//         }

//         .af-bot-icon {
//           font-size: 2rem;
//           margin-bottom: 1.5rem;
//           display: block;
//           filter: grayscale(0.2);
//           transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.4s ease;
//         }

//         .af-bot-card:hover .af-bot-icon {
//           transform: scale(1.2) rotate(-8deg);
//           filter: grayscale(0);
//         }

//         .af-bot-title {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: 2rem;
//           font-weight: 600;
//           color: #0c1340;
//           margin-bottom: 1.5rem;
//           letter-spacing: 0.03em;
//         }

//         .af-bot-list {
//           list-style: none;
//           padding: 0; margin: 0;
//           display: flex;
//           flex-direction: column;
//           gap: 0.75rem;
//         }

//         .af-bot-list li {
//           font-size: 0.88rem;
//           color: #6b7280;
//           padding-left: 1.3rem;
//           position: relative;
//           line-height: 1.5;
//           transition: color 0.3s ease, padding-left 0.3s ease;
//         }

//         .af-bot-card:hover .af-bot-list li {
//           color: #374151;
//         }

//         .af-bot-list li::before {
//           content: '→';
//           position: absolute;
//           left: 0;
//           color: #4f46e5;
//           font-size: 0.8rem;
//           transition: transform 0.3s ease;
//         }

//         .af-bot-card:hover .af-bot-list li::before {
//           transform: translateX(3px);
//         }

//         /* ── Closing banner ── */
//         .af-closing {
//           margin-top: 5rem;
//           padding: 3rem 4rem;
//           border-radius: 20px;
//           background: #ffffff;
//           border: 1px solid rgba(79,70,229,0.14);
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 2rem;
//           position: relative;
//           overflow: hidden;
//           box-shadow: 0 8px 40px rgba(79,70,229,0.07);
//         }

//         .af-closing::before {
//           content: '';
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(120deg,
//             rgba(79,70,229,0.03) 0%,
//             transparent 50%,
//             rgba(8,145,178,0.03) 100%);
//           animation: afClosingShimmer 5s ease-in-out infinite alternate;
//         }

//         @keyframes afClosingShimmer {
//           from { opacity: 0.4; }
//           to   { opacity: 1; }
//         }

//         /* Decorative left bar */
//         .af-closing::after {
//           content: '';
//           position: absolute;
//           left: 0; top: 20%; bottom: 20%;
//           width: 4px;
//           background: linear-gradient(to bottom, #4f46e5, #0891b2);
//           border-radius: 0 4px 4px 0;
//         }

//         .af-closing-text {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: clamp(1.3rem, 2.5vw, 1.8rem);
//           font-weight: 400;
//           color: #374151;
//           line-height: 1.5;
//           position: relative;
//           z-index: 1;
//         }

//         .af-closing-text strong {
//           color: #0c1340;
//           font-weight: 600;
//         }

//         .af-closing-badge {
//           position: relative;
//           z-index: 1;
//           flex-shrink: 0;
//           padding: 0.85rem 2.2rem;
//           border-radius: 100px;
//           background: linear-gradient(135deg, #4f46e5, #0891b2);
//           font-size: 0.75rem;
//           font-weight: 600;
//           letter-spacing: 0.14em;
//           text-transform: uppercase;
//           color: #fff;
//           white-space: nowrap;
//           box-shadow: 0 8px 24px rgba(79,70,229,0.3);
//           animation: afBadgePulse 3s ease-in-out infinite;
//         }

//         @keyframes afBadgePulse {
//           0%, 100% { box-shadow: 0 8px 24px rgba(79,70,229,0.3); }
//           50%       { box-shadow: 0 8px 40px rgba(79,70,229,0.55), 0 0 0 8px rgba(79,70,229,0.07); }
//         }

//         /* ── Scroll-reveal ── */
//         .af-reveal {
//           opacity: 0;
//           transform: translateY(32px);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .af-reveal.af-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* ── Shared keyframes ── */
//         @keyframes afSlideRight {
//           from { opacity: 0; transform: translateX(-30px); }
//           to   { opacity: 1; transform: translateX(0); }
//         }

//         @keyframes afFadeUp {
//           from { opacity: 0; transform: translateY(24px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }

//         /* ── Mobile ── */
//         @media (max-width: 900px) {
//           .af-bot-grid { grid-template-columns: 1fr; }
//           .af-bot-card { padding: 2.5rem 2rem; }
//           .af-closing {
//             flex-direction: column;
//             text-align: center;
//             padding: 2.5rem 2rem;
//           }
//           .af-closing::after { display: none; }
//         }

//         @media (max-width: 600px) {
//           .af-not-row { flex-direction: column; }
//           .af-integrate-grid { grid-template-columns: 1fr 1fr; }
//           .af-section { padding: 7rem 0 9rem; }
//         }
//       </style>

//       <div class="af-bg"></div>
//       <div class="af-aurora"></div>
//       <div class="af-grid-lines"></div>

//       <div class="af-container">

//         <!-- Eyebrow -->
//         <div class="af-eyebrow">
//           <span class="af-eyebrow-line"></span>
//           About Fidelitus
//         </div>

//         <!-- Title -->
//         <h2 class="af-title">
//           Execution is<br><em>Our Strategy.</em>
//         </h2>

//         <div class="af-divider"></div>

//         <!-- NOT pills -->
//         <div class="af-not-row">
//           <div class="af-not-pill">A consultant writing reports</div>
//           <div class="af-not-pill">A landlord leasing office space</div>
//           <div class="af-not-pill">A staffing firm filling seats</div>
//         </div>

//         <!-- Prime statement -->
//         <p class="af-prime">We are a <strong>Prime GCC Partner.</strong></p>
//         <p class="af-prime-sub">One Contract &nbsp;·&nbsp; One Invoice &nbsp;·&nbsp; One Owner</p>

//         <!-- Integration grid -->
//         <div class="af-integrate-grid af-reveal">
//           ${[
//             ["🏗️", "Real Estate & Infrastructure"],
//             ["⚖️", "Legal & Compliance"],
//             ["🔐", "IT & Security Architecture"],
//             ["🎯", "HR & Talent Acquisition"],
//             ["📋", "Payroll & Governance"],
//             ["🗼", "PMO Control Tower Execution"],
//           ].map(([icon, label]) => `
//             <div class="af-integrate-item">
//               <span class="af-integrate-icon">${icon}</span>
//               ${label}
//             </div>
//           `).join('')}
//         </div>

//         <!-- Engagement -->
//         <div class="af-engagement af-reveal">

//           <div class="af-engage-header">
//             <span class="af-engage-label">Our Engagement Model</span>
//             <span class="af-engage-line"></span>
//           </div>

//           <h3 class="af-engage-title">
//             Build. Operate. <em>Transfer.</em>
//           </h3>

//           <div class="af-bot-grid">

//             <div class="af-bot-card">
//               <span class="af-bot-number">01</span>
//               <span class="af-bot-icon">🏗️</span>
//               <div class="af-bot-title">Build</div>
//               <ul class="af-bot-list">
//                 <li>Entity formation & structuring</li>
//                 <li>Tax & banking setup</li>
//                 <li>Executive & engineering hiring</li>
//                 <li>Infrastructure provisioning</li>
//               </ul>
//             </div>

//             <div class="af-bot-card">
//               <span class="af-bot-number">02</span>
//               <span class="af-bot-icon">⚙️</span>
//               <div class="af-bot-title">Operate</div>
//               <ul class="af-bot-list">
//                 <li>Compliance monitoring</li>
//                 <li>Enterprise IT operations</li>
//                 <li>Cybersecurity architecture</li>
//                 <li>PMO reporting</li>
//               </ul>
//             </div>

//             <div class="af-bot-card">
//               <span class="af-bot-number">03</span>
//               <span class="af-bot-icon">🤝</span>
//               <div class="af-bot-title">Transfer</div>
//               <ul class="af-bot-list">
//                 <li>Zero-disruption handover</li>
//                 <li>Asset documentation</li>
//                 <li>Employee migration</li>
//                 <li>Designed for exit from Day 1</li>
//               </ul>
//             </div>

//           </div>

//         </div>

//         <!-- Closing -->
//         <div class="af-closing af-reveal">
//           <p class="af-closing-text">
//             We design for <strong>exit from Day 1</strong> —<br>not as an afterthought.
//           </p>
//           <div class="af-closing-badge">Day 1 Ready</div>
//         </div>

//       </div>

//       <script>
//         (function() {
//           function initReveal() {
//             const els = document.querySelectorAll('.af-reveal');
//             if (!els.length || !('IntersectionObserver' in window)) {
//               els.forEach(el => el.classList.add('af-in'));
//               return;
//             }
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('af-in'), i * 140);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.08 });
//             els.forEach(el => obs.observe(el));
//           }
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initReveal);
//           } else {
//             initReveal();
//           }
//         })();
//       </script>

//     </section>
//   `;
// }







//====>> Old one black

// import globalBg from '../../src/assets/logos/global.png'

// export function renderAboutFidelitus() {
//   return `
//     <section class="af-section">

//       <style>
//         @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Outfit:wght@300;400;500;600&display=swap');

//         /* ── Root ── */
//         .af-section {
//           position: relative;
//           padding: 10rem 0 12rem;
//           background: #020510;
//           font-family: 'Outfit', sans-serif;
//           overflow: hidden;
//           color: #e8eaf6;
//         }

//         /* ── Deep space background ── */
//         .af-bg {
//           position: absolute;
//           inset: 0;
//           background-image: url(${globalBg});
//           background-size: cover;
//           background-position: center;
//           opacity: 0.06;
//           z-index: 0;
//         }

//         /* ── Animated aurora mesh ── */
//         .af-aurora {
//           position: absolute;
//           inset: 0;
//           z-index: 0;
//           overflow: hidden;
//         }

//         .af-aurora::before {
//           content: '';
//           position: absolute;
//           width: 900px; height: 700px;
//           background: radial-gradient(ellipse, rgba(30,80,255,0.18) 0%, transparent 70%);
//           top: -200px; left: -200px;
//           animation: afAurora1 14s ease-in-out infinite alternate;
//         }

//         .af-aurora::after {
//           content: '';
//           position: absolute;
//           width: 700px; height: 600px;
//           background: radial-gradient(ellipse, rgba(0,200,180,0.12) 0%, transparent 70%);
//           bottom: -100px; right: -100px;
//           animation: afAurora2 18s ease-in-out infinite alternate;
//         }

//         @keyframes afAurora1 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(120px, 80px) scale(1.2); }
//         }

//         @keyframes afAurora2 {
//           from { transform: translate(0,0) scale(1); }
//           to   { transform: translate(-80px, -60px) scale(1.15); }
//         }

//         /* ── Grid lines ── */
//         .af-grid-lines {
//           position: absolute;
//           inset: 0;
//           background-image:
//             linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
//           background-size: 64px 64px;
//           z-index: 0;
//         }

//         /* ── Container ── */
//         .af-container {
//           position: relative;
//           z-index: 2;
//           width: 90%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         /* ── Eyebrow ── */
//         .af-eyebrow {
//           display: inline-flex;
//           align-items: center;
//           gap: 10px;
//           font-size: 0.7rem;
//           font-weight: 600;
//           letter-spacing: 0.22em;
//           text-transform: uppercase;
//           color: #00c8b4;
//           margin-bottom: 1.5rem;
//           opacity: 0;
//           animation: afSlideRight 0.7s ease forwards 0.3s;
//         }

//         .af-eyebrow-line {
//           width: 36px; height: 1px;
//           background: linear-gradient(90deg, #00c8b4, transparent);
//         }

//         /* ── Main title ── */
//         .af-title {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: clamp(3.5rem, 7vw, 6rem);
//           font-weight: 300;
//           line-height: 1.05;
//           letter-spacing: -0.02em;
//           color: #ffffff;
//           margin-bottom: 0;
//           opacity: 0;
//           animation: afSlideRight 0.8s ease forwards 0.5s;
//         }

//         .af-title em {
//           font-style: italic;
//           font-weight: 600;
//           background: linear-gradient(120deg, #1e50ff, #00c8b4);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         /* ── Divider ── */
//         .af-divider {
//           width: 0;
//           height: 2px;
//           background: linear-gradient(90deg, #1e50ff, #00c8b4, transparent);
//           margin: 3rem 0;
//           animation: afExpandLine 1s ease forwards 1s;
//           border-radius: 2px;
//         }

//         @keyframes afExpandLine {
//           to { width: 320px; }
//         }

//         /* ── NOT cards row ── */
//         .af-not-row {
//           display: flex;
//           gap: 1rem;
//           flex-wrap: wrap;
//           margin-bottom: 3.5rem;
//           opacity: 0;
//           animation: afFadeUp 0.7s ease forwards 1.1s;
//         }

//         .af-not-pill {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           padding: 0.65rem 1.2rem;
//           border-radius: 100px;
//           background: rgba(255,60,60,0.07);
//           border: 1px solid rgba(255,60,60,0.2);
//           font-size: 0.85rem;
//           color: rgba(232,234,246,0.7);
//           transition: all 0.3s ease;
//           cursor: default;
//         }

//         .af-not-pill:hover {
//           background: rgba(255,60,60,0.12);
//           border-color: rgba(255,60,60,0.4);
//           color: #fff;
//           transform: translateY(-2px);
//         }

//         .af-not-pill::before {
//           content: '✕';
//           color: rgba(255,80,80,0.8);
//           font-size: 0.7rem;
//           font-weight: 700;
//         }

//         /* ── Prime statement ── */
//         .af-prime {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: clamp(1.8rem, 3vw, 2.6rem);
//           font-weight: 400;
//           line-height: 1.4;
//           color: #c8d4ff;
//           margin-bottom: 0.5rem;
//           opacity: 0;
//           animation: afFadeUp 0.7s ease forwards 1.3s;
//         }

//         .af-prime strong {
//           color: #ffffff;
//           font-weight: 600;
//         }

//         .af-prime-sub {
//           font-size: 1rem;
//           color: rgba(200,212,255,0.5);
//           letter-spacing: 0.12em;
//           text-transform: uppercase;
//           margin-bottom: 3rem;
//           opacity: 0;
//           animation: afFadeUp 0.6s ease forwards 1.5s;
//         }

//         /* ── Integration pills grid ── */
//         .af-integrate-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(220px,1fr));
//           gap: 1rem;
//           margin-bottom: 6rem;
//           opacity: 0;
//           animation: afFadeUp 0.7s ease forwards 1.6s;
//         }

//         .af-integrate-item {
//           position: relative;
//           padding: 1.1rem 1.4rem;
//           border-radius: 14px;
//           background: rgba(30,80,255,0.07);
//           border: 1px solid rgba(30,80,255,0.2);
//           font-size: 0.9rem;
//           font-weight: 500;
//           color: #c8d4ff;
//           transition: all 0.35s ease;
//           overflow: hidden;
//           cursor: default;
//         }

//         .af-integrate-item::before {
//           content: '';
//           position: absolute;
//           top: 0; left: -100%;
//           width: 100%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(30,80,255,0.12), transparent);
//           transition: left 0.5s ease;
//         }

//         .af-integrate-item:hover::before { left: 100%; }

//         .af-integrate-item:hover {
//           background: rgba(30,80,255,0.14);
//           border-color: rgba(30,80,255,0.5);
//           color: #fff;
//           transform: translateY(-4px);
//           box-shadow: 0 12px 40px rgba(30,80,255,0.25);
//         }

//         .af-integrate-icon {
//           font-size: 1.1rem;
//           margin-bottom: 0.4rem;
//           display: block;
//         }

//         /* ── Engagement section ── */
//         .af-engagement {
//           position: relative;
//         }

//         .af-engage-header {
//           display: flex;
//           align-items: center;
//           gap: 1.5rem;
//           margin-bottom: 3rem;
//         }

//         .af-engage-label {
//           font-size: 0.7rem;
//           font-weight: 600;
//           letter-spacing: 0.2em;
//           text-transform: uppercase;
//           color: #00c8b4;
//         }

//         .af-engage-line {
//           flex: 1;
//           height: 1px;
//           background: linear-gradient(90deg, rgba(0,200,180,0.4), transparent);
//         }

//         .af-engage-title {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: clamp(2.2rem, 4vw, 3.2rem);
//           font-weight: 300;
//           color: #ffffff;
//           margin-bottom: 3rem;
//           line-height: 1.2;
//         }

//         /* ── BOT cards ── */
//         .af-bot-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 1.5px;
//           background: linear-gradient(135deg, rgba(30,80,255,0.3), rgba(0,200,180,0.2));
//           border-radius: 24px;
//           overflow: hidden;
//           box-shadow: 0 40px 100px rgba(0,0,0,0.6);
//         }

//         .af-bot-card {
//           background: #06091a;
//           padding: 3rem 2.5rem;
//           position: relative;
//           overflow: hidden;
//           transition: background 0.4s ease;
//         }

//         .af-bot-card::after {
//           content: '';
//           position: absolute;
//           bottom: 0; left: 0; right: 0;
//           height: 3px;
//           background: linear-gradient(90deg, #1e50ff, #00c8b4);
//           transform: scaleX(0);
//           transform-origin: left;
//           transition: transform 0.5s ease;
//         }

//         .af-bot-card:hover::after { transform: scaleX(1); }

//         .af-bot-card:hover {
//           background: #0a0f28;
//         }

//         .af-bot-number {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: 5rem;
//           font-weight: 300;
//           line-height: 1;
//           color: rgba(255,255,255,0.04);
//           position: absolute;
//           top: 1rem; right: 1.5rem;
//           transition: color 0.4s ease;
//           user-select: none;
//         }

//         .af-bot-card:hover .af-bot-number {
//           color: rgba(30,80,255,0.1);
//         }

//         .af-bot-icon {
//           font-size: 2rem;
//           margin-bottom: 1.5rem;
//           display: block;
//           filter: grayscale(0.3);
//           transition: transform 0.4s ease, filter 0.4s ease;
//         }

//         .af-bot-card:hover .af-bot-icon {
//           transform: scale(1.15) rotate(-5deg);
//           filter: grayscale(0);
//         }

//         .af-bot-title {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: 2rem;
//           font-weight: 600;
//           color: #ffffff;
//           margin-bottom: 1.5rem;
//           letter-spacing: 0.05em;
//         }

//         .af-bot-list {
//           list-style: none;
//           padding: 0; margin: 0;
//           display: flex;
//           flex-direction: column;
//           gap: 0.7rem;
//         }

//         .af-bot-list li {
//           font-size: 0.88rem;
//           color: rgba(200,212,255,0.6);
//           padding-left: 1.2rem;
//           position: relative;
//           line-height: 1.5;
//           transition: color 0.3s ease;
//         }

//         .af-bot-card:hover .af-bot-list li {
//           color: rgba(200,212,255,0.85);
//         }

//         .af-bot-list li::before {
//           content: '→';
//           position: absolute;
//           left: 0;
//           color: #1e50ff;
//           font-size: 0.8rem;
//           transition: transform 0.3s ease;
//         }

//         .af-bot-card:hover .af-bot-list li::before {
//           transform: translateX(3px);
//         }

//         /* ── Closing banner ── */
//         .af-closing {
//           margin-top: 5rem;
//           padding: 3rem 4rem;
//           border-radius: 20px;
//           background: linear-gradient(135deg, rgba(30,80,255,0.1), rgba(0,200,180,0.08));
//           border: 1px solid rgba(30,80,255,0.2);
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 2rem;
//           position: relative;
//           overflow: hidden;
//         }

//         .af-closing::before {
//           content: '';
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(90deg,
//             rgba(30,80,255,0.05) 0%,
//             transparent 50%,
//             rgba(0,200,180,0.05) 100%);
//           animation: afClosingShimmer 4s ease-in-out infinite alternate;
//         }

//         @keyframes afClosingShimmer {
//           from { opacity: 0.5; }
//           to   { opacity: 1; }
//         }

//         .af-closing-text {
//           font-family: 'Cormorant Garamond', serif;
//           font-size: clamp(1.3rem, 2.5vw, 1.8rem);
//           font-weight: 400;
//           color: #c8d4ff;
//           line-height: 1.4;
//           position: relative;
//           z-index: 1;
//         }

//         .af-closing-text strong {
//           color: #ffffff;
//           font-weight: 600;
//         }

//         .af-closing-badge {
//           position: relative;
//           z-index: 1;
//           flex-shrink: 0;
//           padding: 0.8rem 2rem;
//           border-radius: 100px;
//           background: linear-gradient(135deg, #1e50ff, #00c8b4);
//           font-size: 0.78rem;
//           font-weight: 600;
//           letter-spacing: 0.12em;
//           text-transform: uppercase;
//           color: #fff;
//           white-space: nowrap;
//           box-shadow: 0 8px 30px rgba(30,80,255,0.4);
//           animation: afBadgePulse 3s ease-in-out infinite;
//         }

//         @keyframes afBadgePulse {
//           0%, 100% { box-shadow: 0 8px 30px rgba(30,80,255,0.4); }
//           50%       { box-shadow: 0 8px 50px rgba(30,80,255,0.7), 0 0 0 8px rgba(30,80,255,0.1); }
//         }

//         /* ── Scroll-reveal ── */
//         .af-reveal {
//           opacity: 0;
//           transform: translateY(30px);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }

//         .af-reveal.af-in {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* ── Keyframes ── */
//         @keyframes afSlideRight {
//           from { opacity: 0; transform: translateX(-30px); }
//           to   { opacity: 1; transform: translateX(0); }
//         }

//         @keyframes afFadeUp {
//           from { opacity: 0; transform: translateY(24px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }

//         /* ── Mobile ── */
//         @media (max-width: 900px) {
//           .af-bot-grid {
//             grid-template-columns: 1fr;
//           }
//           .af-bot-card { padding: 2.5rem 2rem; }
//           .af-closing {
//             flex-direction: column;
//             text-align: center;
//             padding: 2.5rem 2rem;
//           }
//         }

//         @media (max-width: 600px) {
//           .af-not-row { flex-direction: column; }
//           .af-integrate-grid { grid-template-columns: 1fr 1fr; }
//         }
//       </style>

//       <div class="af-bg"></div>
//       <div class="af-aurora"></div>
//       <div class="af-grid-lines"></div>

//       <div class="af-container">

//         <!-- Header -->
//         <div class="af-eyebrow">
//           <span class="af-eyebrow-line"></span>
//           About Fidelitus
//         </div>

//         <h2 class="af-title">
//           Execution is<br><em>Our Strategy.</em>
//         </h2>

//         <div class="af-divider"></div>

//         <!-- NOT pills -->
//         <div class="af-not-row">
//           <div class="af-not-pill">A consultant writing reports</div>
//           <div class="af-not-pill">A landlord leasing office space</div>
//           <div class="af-not-pill">A staffing firm filling seats</div>
//         </div>

//         <!-- Prime statement -->
//         <p class="af-prime">
//           We are a <strong>Prime GCC Partner.</strong>
//         </p>
//         <p class="af-prime-sub">One Contract &nbsp;·&nbsp; One Invoice &nbsp;·&nbsp; One Owner</p>

//         <!-- Integration grid -->
//         <div class="af-integrate-grid af-reveal">
//           ${[
//             ["🏗️", "Real Estate & Infrastructure"],
//             ["⚖️", "Legal & Compliance"],
//             ["🔐", "IT & Security Architecture"],
//             ["🎯", "HR & Talent Acquisition"],
//             ["📋", "Payroll & Governance"],
//             ["🗼", "PMO Control Tower Execution"],
//           ].map(([icon, label]) => `
//             <div class="af-integrate-item">
//               <span class="af-integrate-icon">${icon}</span>
//               ${label}
//             </div>
//           `).join('')}
//         </div>

//         <!-- Engagement section -->
//         <div class="af-engagement af-reveal">

//           <div class="af-engage-header">
//             <span class="af-engage-label">Our Engagement Model</span>
//             <span class="af-engage-line"></span>
//           </div>

//           <h3 class="af-engage-title">
//             Build. Operate. <em style="font-style:italic; color: #00c8b4;">Transfer.</em>
//           </h3>

//           <div class="af-bot-grid">

//             <div class="af-bot-card">
//               <span class="af-bot-number">01</span>
//               <span class="af-bot-icon">🏗️</span>
//               <div class="af-bot-title">Build</div>
//               <ul class="af-bot-list">
//                 <li>Entity formation & structuring</li>
//                 <li>Tax & banking setup</li>
//                 <li>Executive & engineering hiring</li>
//                 <li>Infrastructure provisioning</li>
//               </ul>
//             </div>

//             <div class="af-bot-card">
//               <span class="af-bot-number">02</span>
//               <span class="af-bot-icon">⚙️</span>
//               <div class="af-bot-title">Operate</div>
//               <ul class="af-bot-list">
//                 <li>Compliance monitoring</li>
//                 <li>Enterprise IT operations</li>
//                 <li>Cybersecurity architecture</li>
//                 <li>PMO reporting</li>
//               </ul>
//             </div>

//             <div class="af-bot-card">
//               <span class="af-bot-number">03</span>
//               <span class="af-bot-icon">🤝</span>
//               <div class="af-bot-title">Transfer</div>
//               <ul class="af-bot-list">
//                 <li>Zero-disruption handover</li>
//                 <li>Asset documentation</li>
//                 <li>Employee migration</li>
//                 <li>Designed for exit from Day 1</li>
//               </ul>
//             </div>

//           </div>

//         </div>

//         <!-- Closing -->
//         <div class="af-closing af-reveal">
//           <p class="af-closing-text">
//             We design for <strong>exit from Day 1</strong> —<br>not as an afterthought.
//           </p>
//           <div class="af-closing-badge">Day 1 Ready</div>
//         </div>

//       </div>

//       <script>
//         (function() {
//           function initReveal() {
//             const els = document.querySelectorAll('.af-reveal');
//             if (!els.length || !('IntersectionObserver' in window)) {
//               els.forEach(el => el.classList.add('af-in'));
//               return;
//             }
//             const obs = new IntersectionObserver((entries) => {
//               entries.forEach((e, i) => {
//                 if (e.isIntersecting) {
//                   setTimeout(() => e.target.classList.add('af-in'), i * 120);
//                   obs.unobserve(e.target);
//                 }
//               });
//             }, { threshold: 0.1 });
//             els.forEach(el => obs.observe(el));
//           }
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', initReveal);
//           } else {
//             initReveal();
//           }
//         })();
//       </script>

//     </section>
//   `;
// }








//===========>> Old one






// import globalBg from '../../src/assets/logos/global.png'



// export function renderAboutFidelitus() {
//     return `
//       <section class="about-fidelitus-section">
  
//         <style>
//           .about-fidelitus-section {
//             position: relative;
//             padding: 12rem 0;
//             background-image: url(${globalBg});
//             background-size: cover;
//             background-position: center;
//             overflow: hidden;
//           }
  
//           /* Dark overlay */
//           .about-fidelitus-section::before {
//             content: "";
//             position: absolute;
//             inset: 0;
//             background: linear-gradient(
//               to bottom,
//               rgba(5,10,30,0.95),
//               rgba(10,20,60,0.92)
//             );
//             backdrop-filter: blur(4px);
//             z-index: 0;
//           }
  
//           .about-container {
//             position: relative;
//             z-index: 2;
//             width: 90%;
//             max-width: 1200px;
//             margin: 0 auto;
//           }
  
//           .eyebrow {
//             text-transform: uppercase;
//             letter-spacing: 4px;
//             font-size: 0.8rem;
//             color: var(--color-secondary);
//             margin-bottom: 1rem;
//           }
  
//           .main-title {
//             font-size: clamp(3rem, 5vw, 4.2rem);
//             font-weight: 700;
//             line-height: 1.2;
//             margin-bottom: 2rem;
//           }
  
//           .main-title span {
//             background: linear-gradient(90deg, var(--color-primary), #4da3ff);
//             -webkit-background-clip: text;
//             -webkit-text-fill-color: transparent;
//           }
  
//           /* Glass Main Panel */
//           .glass-panel {
//             background: rgba(255,255,255,0.06);
//             backdrop-filter: blur(20px);
//             border: 1px solid rgba(255,255,255,0.15);
//             border-radius: 24px;
//             padding: 4rem;
//             margin-top: 4rem;
//             box-shadow: 0 30px 80px rgba(0,0,0,0.6);
//             position: relative;
//             overflow: hidden;
//             animation: floatPanel 6s ease-in-out infinite alternate;
//           }
  
//           @keyframes floatPanel {
//             from { transform: translateY(0px); }
//             to { transform: translateY(-10px); }
//           }
  
//           .not-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(250px,1fr));
//             gap: 1.5rem;
//             margin-bottom: 3rem;
//           }
  
//           .not-item {
//             padding: 1.5rem;
//             border-radius: 14px;
//             background: rgba(255,0,0,0.08);
//             border: 1px solid rgba(255,0,0,0.25);
//             font-size: 0.95rem;
//             color: var(--color-text-muted);
//             transition: 0.3s ease;
//           }
  
//           .not-item:hover {
//             transform: translateY(-5px);
//           }
  
//           .prime-text {
//             font-size: 1.8rem;
//             font-weight: 600;
//             margin: 2rem 0;
//             line-height: 1.5;
//           }
  
//           .prime-text span {
//             color: var(--color-primary);
//           }
  
//           .integrate-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(240px,1fr));
//             gap: 1.5rem;
//             margin-top: 2rem;
//           }
  
//           .integrate-item {
//             padding: 1.2rem;
//             border-radius: 16px;
//             background: rgba(0,102,255,0.12);
//             border: 1px solid rgba(0,102,255,0.35);
//             transition: 0.3s ease;
//           }
  
//           .integrate-item:hover {
//             transform: translateY(-5px);
//             background: rgba(0,102,255,0.2);
//             box-shadow: 0 10px 40px rgba(0,102,255,0.3);
//           }
  
//           .engagement-section {
//             margin-top: 8rem;
//           }
  
//           .engagement-title {
//             font-size: 2.2rem;
//             margin-bottom: 3rem;
//           }
  
//           .engagement-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(280px,1fr));
//             gap: 2rem;
//           }
  
//           .engagement-card {
//             background: rgba(255,255,255,0.05);
//             backdrop-filter: blur(15px);
//             border: 1px solid rgba(255,255,255,0.12);
//             border-radius: 20px;
//             padding: 2.5rem;
//             transition: 0.4s ease;
//           }
  
//           .engagement-card:hover {
//             transform: translateY(-8px);
//             border-color: var(--color-primary);
//             box-shadow: 0 20px 60px rgba(0,0,0,0.5);
//           }
  
//           .engagement-card h3 {
//             margin-bottom: 1.2rem;
//             color: var(--color-primary);
//             letter-spacing: 2px;
//           }
  
//           .engagement-card ul {
//             padding-left: 1rem;
//             color: var(--color-text-muted);
//             line-height: 1.7;
//             font-size: 0.9rem;
//           }
  
//           .closing-text {
//             margin-top: 5rem;
//             text-align: center;
//             font-size: 1.3rem;
//             font-weight: 500;
//             color: var(--color-secondary);
//           }
  
//           /* Smooth Fade In */
//           .about-fidelitus-section {
//             opacity: 0;
//             transform: translateY(50px);
//             animation: fadeUp 1s ease forwards;
//           }
  
//           @keyframes fadeUp {
//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }
  
//           @media(max-width:768px){
//             .glass-panel { padding:2.5rem; }
//           }
//         </style>
  
//         <div class="about-container">
  
//           <div class="eyebrow">ABOUT FIDELITUS</div>
  
//           <h2 class="main-title">
//             Execution is <span>Our Strategy</span>
//           </h2>
  
//           <div class="glass-panel">
  
//             <div class="not-grid">
//               <div class="not-item">Not a consultant writing reports.</div>
//               <div class="not-item">Not a landlord leasing office space.</div>
//               <div class="not-item">Not a staffing firm filling seats.</div>
//             </div>
  
//             <div class="prime-text">
//               We are a <span>Prime GCC Partner.</span><br>
//               One Contract. One Invoice. One Owner.
//             </div>
  
//             <div class="integrate-grid">
//               <div class="integrate-item">Real Estate & Infrastructure</div>
//               <div class="integrate-item">Legal & Compliance</div>
//               <div class="integrate-item">IT & Security Architecture</div>
//               <div class="integrate-item">HR & Talent Acquisition</div>
//               <div class="integrate-item">Payroll & Governance</div>
//               <div class="integrate-item">PMO Control Tower Execution</div>
//             </div>
  
//           </div>
  
//           <div class="engagement-section">
//             <h3 class="engagement-title">OUR ENGAGEMENT MODEL</h3>
  
//             <div class="engagement-grid">
  
//               <div class="engagement-card">
//                 <h3>BUILD</h3>
//                 <ul>
//                   <li>Entity formation & structuring</li>
//                   <li>Tax & banking setup</li>
//                   <li>Executive & engineering hiring</li>
//                   <li>Infrastructure provisioning</li>
//                 </ul>
//               </div>
  
//               <div class="engagement-card">
//                 <h3>OPERATE</h3>
//                 <ul>
//                   <li>Compliance monitoring</li>
//                   <li>Enterprise IT operations</li>
//                   <li>Cybersecurity architecture</li>
//                   <li>PMO reporting</li>
//                 </ul>
//               </div>
  
//               <div class="engagement-card">
//                 <h3>TRANSFER</h3>
//                 <ul>
//                   <li>Zero-disruption handover</li>
//                   <li>Asset documentation</li>
//                   <li>Employee migration</li>
//                   <li>Designed for exit from Day 1</li>
//                 </ul>
//               </div>
  
//             </div>
  
//             <div class="closing-text">
//               We design for exit from Day 1 — not as an afterthought.
//             </div>
//           </div>
  
//         </div>
  
//       </section>
//     `;
//   }

