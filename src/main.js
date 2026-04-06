
import './style.css'
import { renderHero } from './components/hero.js'
import { renderStats } from './components/stats.js'
import { renderFederation } from './components/federation.js'
import { renderLeadership } from './components/leadership.js'
import { renderDBOT } from './components/dbot.js'
import { renderPlaybook } from './components/playbook.js'
import { renderOutcomes } from './components/outcomes.js'
import { renderUSPs } from './components/usps.js'
import { renderFooter } from './components/footer.js'
import { playbookData } from './playbook_data.js'
import { renderTestimonials } from './components/testimonials.js'
import { renderAboutGCC } from './components/aboutGCC.js'
import { renderAboutFidelitus } from './components/aboutFidelitus.js'
import { renderClientList } from './components/clientList.js'
import { renderLogoCarousel } from './components/logoCarousel.js'
import { renderKeyStatistics } from './components/keyStatistics.js'
import { initSplashScreen } from './components/SplashScreen.js' // ✅ 1. Import splash
 
// ✅ 2. Init splash FIRST before anything else renders
initSplashScreen()

document.querySelector('#app').innerHTML = `
  ${renderHero()}
  ${renderStats()}
  ${renderAboutGCC()}
  ${renderFederation()}
  ${renderLeadership()}
  ${renderDBOT()}
  ${renderPlaybook()}
  ${renderOutcomes()}
  ${renderUSPs()}
  ${renderKeyStatistics()} 
  ${renderAboutFidelitus()}
  ${renderClientList()}
  ${renderLogoCarousel()}
  ${renderTestimonials()}
  ${renderFooter()}

  <div id="globalModal" class="modal-overlay">
    <div class="modal-content">
      <button class="close-modal" onclick="closeModal()">&times;</button>
      <div id="modalBody"></div>
    </div>
  </div>
`
// ⭐ Activate Lucide Icons
lucide.createIcons();
// -------------------------------
// TAB LOGIC
// -------------------------------

window.openTab = function (evt, phaseName) {
  let tabcontent = document.getElementsByClassName("tab-content");
  let tablinks = document.getElementsByClassName("tab-btn");

  for (let i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active");
    tablinks[i].style.borderBottom = "none";
    tablinks[i].style.color = "var(--color-text-muted)";
  }

  document.getElementById(phaseName).style.display = "block";
  evt.currentTarget.classList.add("active");
  evt.currentTarget.style.borderBottom = "2px solid var(--color-primary)";
  evt.currentTarget.style.color = "white";
}

window.openFedTab = function (evt, entityName) {
  let tabcontent = document.getElementsByClassName("fed-tab-content");
  let tablinks = document.getElementsByClassName("fed-tab-btn");

  for (let i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active");
    tablinks[i].style.borderBottom = "none";
    tablinks[i].style.color = "var(--color-text-muted)";
  }

  document.getElementById(entityName).style.display = "block";
  evt.currentTarget.classList.add("active");
  evt.currentTarget.style.borderBottom = "2px solid var(--color-secondary)";
  evt.currentTarget.style.color = "white";
}

// -------------------------------
// MODAL LOGIC
// -------------------------------

window.closeModal = function () {
  document.getElementById('globalModal').classList.remove('open');
}

// -------------------------------
// ENTRY GUIDE MODAL (UPDATED)
// -------------------------------

function showEntryGuide() {
  document.getElementById('modalBody').innerHTML = `
    <h2 style="color: white; margin-bottom: 1rem; text-align: center;">
      Download India Entry Guide
    </h2>

    <p style="color: var(--color-text-muted); text-align: center; margin-bottom: 2rem;">
      Get the definitive PDF on GCC Regulations, Transfer Pricing, and Talent Mapping.
    </p>

    <div style="text-align: center;">
      <input 
        id="entryEmail"
        type="email"
        placeholder="Enter your Work Email"
        style="
          padding: 1rem;
          width: 80%;
          border-radius: 50px;
          border: 1px solid var(--color-glass-border);
          background: #0a0a1f;
          color: white;
          margin-bottom: 1rem;
        "
      />
      <br>
      <button 
        class="btn btn-primary"
        onclick="downloadEntryGuide()"
      >
        Send Me the Guide
      </button>
    </div>
  `;

  document.getElementById('globalModal').classList.add('open');
}

// -------------------------------
// DOWNLOAD FUNCTION
// -------------------------------

window.downloadEntryGuide = function () {
  const email = document.getElementById('entryEmail').value.trim();

  if (!email || !email.includes("@")) {
    alert("Please enter a valid work email.");
    return;
  }

  // 🔥 OPTIONAL: You can store email here later (API call)

  // Create hidden link to trigger download
  const link = document.createElement('a');
  link.href = '/GCC_Implementation_Playbook_FULL.pdf';
  link.download = 'GCC_Implementation_Playbook.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Close modal after download
  closeModal();
};

// -------------------------------
// GLOBAL CLICK HANDLERS
// -------------------------------

document.addEventListener('click', function (e) {

  if (e.target.innerText === 'Start Your Journey') {
    document.getElementById('playbook').scrollIntoView({ behavior: 'smooth' });
  }

  if (e.target.innerText === 'Download India Entry Guide') {
    showEntryGuide();
  }

  if (e.target.innerText.includes('Talk to our Experts')) {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }

});

// -------------------------------
// SCROLL ANIMATION
// -------------------------------

const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));












//=====>>> updating splash

// import './style.css'
// import { renderHero } from './components/hero.js'
// import { renderStats } from './components/stats.js'
// import { renderFederation } from './components/federation.js'
// import { renderLeadership } from './components/leadership.js'
// import { renderDBOT } from './components/dbot.js'
// import { renderPlaybook } from './components/playbook.js'
// import { renderOutcomes } from './components/outcomes.js'
// import { renderUSPs } from './components/usps.js'
// import { renderFooter } from './components/footer.js'
// import { playbookData } from './playbook_data.js'
// import { renderTestimonials } from './components/testimonials.js'
// import { renderAboutGCC } from './components/aboutGCC.js'
// import { renderAboutFidelitus } from './components/aboutFidelitus.js'
// import { renderClientList } from './components/clientList.js'
// import { renderLogoCarousel } from './components/logoCarousel.js'
// import { renderKeyStatistics } from './components/keyStatistics.js'
// import SplashScreen from './components/SplashScreen'

// document.querySelector('#app').innerHTML = `
//   ${renderHero()}
//   ${renderStats()}
//   ${renderAboutGCC()}
//   ${renderFederation()}
//   ${renderLeadership()}
//   ${renderDBOT()}
//   ${renderPlaybook()}
//   ${renderOutcomes()}
//   ${renderUSPs()}
//   ${renderKeyStatistics()} 
//   ${renderAboutFidelitus()}
//   ${renderClientList()}
//   ${renderLogoCarousel()}
//   ${renderTestimonials()}
//   ${renderFooter()}

//   <div id="globalModal" class="modal-overlay">
//     <div class="modal-content">
//       <button class="close-modal" onclick="closeModal()">&times;</button>
//       <div id="modalBody"></div>
//     </div>
//   </div>
// `
// // ⭐ Activate Lucide Icons
// lucide.createIcons();
// // -------------------------------
// // TAB LOGIC
// // -------------------------------

// window.openTab = function (evt, phaseName) {
//   let tabcontent = document.getElementsByClassName("tab-content");
//   let tablinks = document.getElementsByClassName("tab-btn");

//   for (let i = 0; i < tabcontent.length; i++) {
//     tabcontent[i].style.display = "none";
//   }

//   for (let i = 0; i < tablinks.length; i++) {
//     tablinks[i].classList.remove("active");
//     tablinks[i].style.borderBottom = "none";
//     tablinks[i].style.color = "var(--color-text-muted)";
//   }

//   document.getElementById(phaseName).style.display = "block";
//   evt.currentTarget.classList.add("active");
//   evt.currentTarget.style.borderBottom = "2px solid var(--color-primary)";
//   evt.currentTarget.style.color = "white";
// }

// window.openFedTab = function (evt, entityName) {
//   let tabcontent = document.getElementsByClassName("fed-tab-content");
//   let tablinks = document.getElementsByClassName("fed-tab-btn");

//   for (let i = 0; i < tabcontent.length; i++) {
//     tabcontent[i].style.display = "none";
//   }

//   for (let i = 0; i < tablinks.length; i++) {
//     tablinks[i].classList.remove("active");
//     tablinks[i].style.borderBottom = "none";
//     tablinks[i].style.color = "var(--color-text-muted)";
//   }

//   document.getElementById(entityName).style.display = "block";
//   evt.currentTarget.classList.add("active");
//   evt.currentTarget.style.borderBottom = "2px solid var(--color-secondary)";
//   evt.currentTarget.style.color = "white";
// }

// // -------------------------------
// // MODAL LOGIC
// // -------------------------------

// window.closeModal = function () {
//   document.getElementById('globalModal').classList.remove('open');
// }

// // -------------------------------
// // ENTRY GUIDE MODAL (UPDATED)
// // -------------------------------

// function showEntryGuide() {
//   document.getElementById('modalBody').innerHTML = `
//     <h2 style="color: white; margin-bottom: 1rem; text-align: center;">
//       Download India Entry Guide
//     </h2>

//     <p style="color: var(--color-text-muted); text-align: center; margin-bottom: 2rem;">
//       Get the definitive PDF on GCC Regulations, Transfer Pricing, and Talent Mapping.
//     </p>

//     <div style="text-align: center;">
//       <input 
//         id="entryEmail"
//         type="email"
//         placeholder="Enter your Work Email"
//         style="
//           padding: 1rem;
//           width: 80%;
//           border-radius: 50px;
//           border: 1px solid var(--color-glass-border);
//           background: #0a0a1f;
//           color: white;
//           margin-bottom: 1rem;
//         "
//       />
//       <br>
//       <button 
//         class="btn btn-primary"
//         onclick="downloadEntryGuide()"
//       >
//         Send Me the Guide
//       </button>
//     </div>
//   `;

//   document.getElementById('globalModal').classList.add('open');
// }

// // -------------------------------
// // DOWNLOAD FUNCTION
// // -------------------------------

// window.downloadEntryGuide = function () {
//   const email = document.getElementById('entryEmail').value.trim();

//   if (!email || !email.includes("@")) {
//     alert("Please enter a valid work email.");
//     return;
//   }

//   // 🔥 OPTIONAL: You can store email here later (API call)

//   // Create hidden link to trigger download
//   const link = document.createElement('a');
//   link.href = '/GCC_Implementation_Playbook_FULL.pdf';
//   link.download = 'GCC_Implementation_Playbook.pdf';
//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);

//   // Close modal after download
//   closeModal();
// };

// // -------------------------------
// // GLOBAL CLICK HANDLERS
// // -------------------------------

// document.addEventListener('click', function (e) {

//   if (e.target.innerText === 'Start Your Journey') {
//     document.getElementById('playbook').scrollIntoView({ behavior: 'smooth' });
//   }

//   if (e.target.innerText === 'Download India Entry Guide') {
//     showEntryGuide();
//   }

//   if (e.target.innerText.includes('Talk to our Experts')) {
//     window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
//   }

// });

// // -------------------------------
// // SCROLL ANIMATION
// // -------------------------------

// const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add('active');
//       observer.unobserve(entry.target);
//     }
//   });
// }, observerOptions);

// document.querySelectorAll('.reveal').forEach(el => observer.observe(el));







//======>> Old one 


// import './style.css'
// import { renderHero } from './components/hero.js'
// import { renderStats } from './components/stats.js'
// import { renderFederation } from './components/federation.js'
// import { renderLeadership } from './components/leadership.js'
// import { renderDBOT } from './components/dbot.js'
// import { renderPlaybook } from './components/playbook.js'
// import { renderOutcomes } from './components/outcomes.js'
// import { renderUSPs } from './components/usps.js'
// import { renderFooter } from './components/footer.js'
// import { playbookData } from './playbook_data.js'
// import { renderTestimonials } from './components/testimonials.js'
// import { renderAboutGCC } from './components/aboutGCC.js'
// import { renderAboutFidelitus } from './components/aboutFidelitus.js'
// import { renderClientList } from './components/clientList.js'
// import { renderLogoCarousel } from './components/logoCarousel.js'
// import { renderKeyStatistics } from './components/keyStatistics.js'

// document.querySelector('#app').innerHTML = `
//   ${renderHero()}
//   ${renderStats()}
//    ${renderAboutGCC()}
//   ${renderFederation()}
//   ${renderLeadership()}
//   ${renderDBOT()}
//   ${renderPlaybook()}
//   ${renderOutcomes()}

//   ${renderUSPs()}
//       ${renderKeyStatistics()} 
//   ${renderAboutFidelitus()}
//   ${renderClientList()}
//   ${renderLogoCarousel()}
//   ${renderTestimonials()}
//   ${renderFooter()}
 

  
//   <!-- Global Modal Container -->
//   <div id="globalModal" class="modal-overlay">
//     <div class="modal-content">
//       <button class="close-modal" onclick="closeModal()">&times;</button>
//       <div id="modalBody"></div>
//     </div>
//   </div>
// `

// // --- INTERACTIVITY LOGIC ---

// // 1. Playbook Tab Logic (existing component)
// window.openTab = function (evt, phaseName) {
//   var i, tabcontent, tablinks;
//   tabcontent = document.getElementsByClassName("tab-content");
//   for (i = 0; i < tabcontent.length; i++) { tabcontent[i].style.display = "none"; }
//   tablinks = document.getElementsByClassName("tab-btn");
//   for (i = 0; i < tablinks.length; i++) {
//     tablinks[i].classList.remove("active");
//     tablinks[i].style.borderBottom = "none";
//     tablinks[i].style.color = "var(--color-text-muted)";
//   }
//   document.getElementById(phaseName).style.display = "block";
//   evt.currentTarget.classList.add("active");
//   evt.currentTarget.style.borderBottom = "2px solid var(--color-primary)";
//   evt.currentTarget.style.color = "white";
// }

// // 2. Federation Tab Logic
// window.openFedTab = function (evt, entityName) {
//   var i, tabcontent, tablinks;
//   tabcontent = document.getElementsByClassName("fed-tab-content");
//   for (i = 0; i < tabcontent.length; i++) { tabcontent[i].style.display = "none"; }
//   tablinks = document.getElementsByClassName("fed-tab-btn");
//   for (i = 0; i < tablinks.length; i++) {
//     tablinks[i].classList.remove("active");
//     tablinks[i].style.borderBottom = "none";
//     tablinks[i].style.color = "var(--color-text-muted)";
//   }
//   document.getElementById(entityName).style.display = "block";
//   evt.currentTarget.classList.add("active");
//   evt.currentTarget.style.borderBottom = "2px solid var(--color-secondary)";
//   evt.currentTarget.style.color = "white";
// }

// // 3. Modal Logic
// window.closeModal = function () {
//   document.getElementById('globalModal').classList.remove('open');
// }

// // Function to render Full Playbook Content
// function showFullPlaybook() {
//   const data = playbookData;
//   let html = `
//     <h2 style="color: var(--color-primary); margin-bottom: 1rem; text-align: center;">The Full 90-Day War Plan</h2>
//     <p style="color: var(--color-text-muted); text-align: center; margin-bottom: 2rem;">A Detailed Weekly Roadmap from Incorporation to Go-Live.</p>
//   `;

//   // Helper to render a phase
//   const renderPhase = (phase) => {
//     return `
//       <div style="margin-bottom: 2rem; border-bottom: 1px solid var(--color-glass-border); padding-bottom: 1rem;">
//         <h3 style="color: white; margin-bottom: 0.5rem;">${phase.title}</h3>
//         <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1rem;"><em>Objective: ${phase.objective}</em></p>
//         <div style="display: grid; grid-template-columns: 1fr; gap: 1rem;">
//           ${phase.weeks.map(w => `
//             <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 8px;">
//               <strong style="color: var(--color-secondary);">${w.week}: ${w.focus}</strong>
//               <ul style="margin-top: 0.5rem; padding-left: 1.5rem; color: var(--color-text-muted); font-size: 0.9rem;">
//                 ${w.actions.map(a => `<li>${a}</li>`).join('')}
//               </ul>
//             </div>
//           `).join('')}
//         </div>
//       </div>
//     `;
//   };

//   html += renderPhase(data.phase1);
//   html += renderPhase(data.phase2);
//   html += renderPhase(data.phase3);

//   html += `<div style="text-align: center; margin-top: 2rem;"><button class="btn btn-primary" onclick="closeModal()">Close Playbook</button></div>`;

//   document.getElementById('modalBody').innerHTML = html;
//   document.getElementById('globalModal').classList.add('open');
// }

// // Function for Entry Guide Modal
// function showEntryGuide() {
//   document.getElementById('modalBody').innerHTML = `
//     <h2 style="color: white; margin-bottom: 1rem; text-align: center;">Download India Entry Guide</h2>
//     <p style="color: var(--color-text-muted); text-align: center; margin-bottom: 2rem;">Get the definitive PDF on GCC Regulations, Transfer Pricing, and Talent Mapping.</p>
//     <div style="text-align: center;">
//        <input type="text" placeholder="Enter your Work Email" style="padding: 1rem; width: 80%; border-radius: 50px; border: 1px solid var(--color-glass-border); background: #0a0a1f; color: white; margin-bottom: 1rem;">
//        <br>
//        <button class="btn btn-primary">Send Me the Guide</button>
//     </div>
//   `;
//   document.getElementById('globalModal').classList.add('open');
// }

// // 4. Attach Click Handlers to Buttons
// // We need to wait for DOM to be ready, but since this module runs after HTML insertion, it's fine.
// // We target buttons by text content or specific classes if present.

// document.addEventListener('click', function (e) {
//   // Hero: Start Your Journey
//   if (e.target.innerText === 'Start Your Journey') {
//     document.getElementById('playbook').scrollIntoView({ behavior: 'smooth' });
//   }

//   // Hero: Download India Entry Guide
//   if (e.target.innerText === 'Download India Entry Guide') {
//     showEntryGuide();
//   }

//   // Playbook: Download Full Playbook
//   if (e.target.innerText === 'Download Full Playbook') {
//     showFullPlaybook();
//   }

//   // Footer: Talk to Experts
//   if (e.target.innerText.includes('Talk to our Experts')) {
//     // Simple alert or scroll to footer (for now just scroll to bottom)
//     window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
//   }
// });


// // Scroll Animation Logic
// const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add('active');
//       observer.unobserve(entry.target);
//     }
//   });
// }, observerOptions);

// document.querySelectorAll('.reveal').forEach(el => observer.observe(el));









//========>> Old one


// import './style.css'
// import { renderHero } from './components/hero.js'
// import { renderStats } from './components/stats.js'
// import { renderFederation } from './components/federation.js'
// import { renderLeadership } from './components/leadership.js'
// import { renderDBOT } from './components/dbot.js'
// import { renderPlaybook } from './components/playbook.js'
// import { renderOutcomes } from './components/outcomes.js'
// import { renderUSPs } from './components/usps.js'
// import { renderFooter } from './components/footer.js'
// import { playbookData } from './playbook_data.js'


// document.querySelector('#app').innerHTML = `
//   ${renderHero()}
//   ${renderStats()}
//   ${renderFederation()}
//   ${renderLeadership()}
//   ${renderDBOT()}
//   ${renderPlaybook()}
//   ${renderOutcomes()}
//   ${renderUSPs()}
//   ${renderFooter()}
  
//   <!-- Global Modal Container -->
//   <div id="globalModal" class="modal-overlay">
//     <div class="modal-content">
//       <button class="close-modal" onclick="closeModal()">&times;</button>
//       <div id="modalBody"></div>
//     </div>
//   </div>
// `

// // --- INTERACTIVITY LOGIC ---

// // 1. Playbook Tab Logic (existing component)
// window.openTab = function (evt, phaseName) {
//   var i, tabcontent, tablinks;
//   tabcontent = document.getElementsByClassName("tab-content");
//   for (i = 0; i < tabcontent.length; i++) { tabcontent[i].style.display = "none"; }
//   tablinks = document.getElementsByClassName("tab-btn");
//   for (i = 0; i < tablinks.length; i++) {
//     tablinks[i].classList.remove("active");
//     tablinks[i].style.borderBottom = "none";
//     tablinks[i].style.color = "var(--color-text-muted)";
//   }
//   document.getElementById(phaseName).style.display = "block";
//   evt.currentTarget.classList.add("active");
//   evt.currentTarget.style.borderBottom = "2px solid var(--color-primary)";
//   evt.currentTarget.style.color = "white";
// }

// // 2. Federation Tab Logic
// window.openFedTab = function (evt, entityName) {
//   var i, tabcontent, tablinks;
//   tabcontent = document.getElementsByClassName("fed-tab-content");
//   for (i = 0; i < tabcontent.length; i++) { tabcontent[i].style.display = "none"; }
//   tablinks = document.getElementsByClassName("fed-tab-btn");
//   for (i = 0; i < tablinks.length; i++) {
//     tablinks[i].classList.remove("active");
//     tablinks[i].style.borderBottom = "none";
//     tablinks[i].style.color = "var(--color-text-muted)";
//   }
//   document.getElementById(entityName).style.display = "block";
//   evt.currentTarget.classList.add("active");
//   evt.currentTarget.style.borderBottom = "2px solid var(--color-secondary)";
//   evt.currentTarget.style.color = "white";
// }

// // 3. Modal Logic
// window.closeModal = function () {
//   document.getElementById('globalModal').classList.remove('open');
// }

// // Function to render Full Playbook Content
// function showFullPlaybook() {
//   const data = playbookData;
//   let html = `
//     <h2 style="color: var(--color-primary); margin-bottom: 1rem; text-align: center;">The Full 90-Day War Plan</h2>
//     <p style="color: var(--color-text-muted); text-align: center; margin-bottom: 2rem;">A Detailed Weekly Roadmap from Incorporation to Go-Live.</p>
//   `;

//   // Helper to render a phase
//   const renderPhase = (phase) => {
//     return `
//       <div style="margin-bottom: 2rem; border-bottom: 1px solid var(--color-glass-border); padding-bottom: 1rem;">
//         <h3 style="color: white; margin-bottom: 0.5rem;">${phase.title}</h3>
//         <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1rem;"><em>Objective: ${phase.objective}</em></p>
//         <div style="display: grid; grid-template-columns: 1fr; gap: 1rem;">
//           ${phase.weeks.map(w => `
//             <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 8px;">
//               <strong style="color: var(--color-secondary);">${w.week}: ${w.focus}</strong>
//               <ul style="margin-top: 0.5rem; padding-left: 1.5rem; color: var(--color-text-muted); font-size: 0.9rem;">
//                 ${w.actions.map(a => `<li>${a}</li>`).join('')}
//               </ul>
//             </div>
//           `).join('')}
//         </div>
//       </div>
//     `;
//   };

//   html += renderPhase(data.phase1);
//   html += renderPhase(data.phase2);
//   html += renderPhase(data.phase3);

//   html += `<div style="text-align: center; margin-top: 2rem;"><button class="btn btn-primary" onclick="closeModal()">Close Playbook</button></div>`;

//   document.getElementById('modalBody').innerHTML = html;
//   document.getElementById('globalModal').classList.add('open');
// }

// // Function for Entry Guide Modal
// function showEntryGuide() {
//   document.getElementById('modalBody').innerHTML = `
//     <h2 style="color: white; margin-bottom: 1rem; text-align: center;">Download India Entry Guide</h2>
//     <p style="color: var(--color-text-muted); text-align: center; margin-bottom: 2rem;">Get the definitive PDF on GCC Regulations, Transfer Pricing, and Talent Mapping.</p>
//     <div style="text-align: center;">
//        <input type="text" placeholder="Enter your Work Email" style="padding: 1rem; width: 80%; border-radius: 50px; border: 1px solid var(--color-glass-border); background: #0a0a1f; color: white; margin-bottom: 1rem;">
//        <br>
//        <button class="btn btn-primary">Send Me the Guide</button>
//     </div>
//   `;
//   document.getElementById('globalModal').classList.add('open');
// }

// // 4. Attach Click Handlers to Buttons
// // We need to wait for DOM to be ready, but since this module runs after HTML insertion, it's fine.
// // We target buttons by text content or specific classes if present.

// document.addEventListener('click', function (e) {
//   // Hero: Start Your Journey
//   if (e.target.innerText === 'Start Your Journey') {
//     document.getElementById('playbook').scrollIntoView({ behavior: 'smooth' });
//   }

//   // Hero: Download India Entry Guide
//   if (e.target.innerText === 'Download India Entry Guide') {
//     showEntryGuide();
//   }

//   // Playbook: Download Full Playbook
//   if (e.target.innerText === 'Download Full Playbook') {
//     showFullPlaybook();
//   }

//   // Footer: Talk to Experts
//   if (e.target.innerText.includes('Talk to our Experts')) {
//     // Simple alert or scroll to footer (for now just scroll to bottom)
//     window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
//   }
// });


// // Scroll Animation Logic
// const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add('active');
//       observer.unobserve(entry.target);
//     }
//   });
// }, observerOptions);

// document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
