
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

import logo15 from '../../src/assets/clients/boschtr.png'
import logo16 from '../../src/assets/clients/tata.png'
import logo17 from '../../src/assets/clients/DASSAULT_SYSTEMS.png'
import logo18 from '../../src/assets/clients/mashrek.jpeg'
import logo19 from '../../src/assets/clients/Softech.png'
import logo20 from '../../src/assets/clients/MTS.png'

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


import fts1 from '../../src/assets/clients/festofts.png'
import fts2 from '../../src/assets/clients/forsacfts.png'
import fts3 from '../../src/assets/clients/himalayafts1.png'
import fts4 from '../../src/assets/clients/kemwellfts.jpg'
import fts5 from '../../src/assets/clients/RVITFTS.png'
import fts6 from '../../src/assets/clients/scopemetalsfts.jpg'
import fts7 from '../../src/assets/clients/suprajithfts.jpg'


import logo77 from '../../src/assets/clients/visionethr.png'
import logo78 from '../../src/assets/clients/celtonhr.jpeg'
import logo79 from '../../src/assets/clients/ultravoilettehr.jpg'
import logo80 from '../../src/assets/clients/tadamobilityhr.png'
import logo81 from '../../src/assets/clients/tatahelathhr.png'



export function renderLogoCarousel() {
  return `
    <section class="logo-grid-section reveal">

      <style>
        .logo-grid-section {
          padding: 6rem 0;
          background: #ffffff;
        }

        .logo-title {
          text-align: center;
          font-size: 0.85rem;
          letter-spacing: 4px;
          color: #666;
          margin-bottom: 4rem;
          font-weight: 600;
        }

        .logo-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 3rem;
          align-items: center;
          max-width: 1100px;
          margin: 0 auto;
        }

        .logo-grid-item {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-grid-item img {
          max-height: 60px;
          max-width: 140px;
          object-fit: contain;
          display: block;
        }

        @media (max-width: 768px) {
          .logo-grid {
            gap: 2rem;
          }

          .logo-grid-item img {
            max-height: 45px;
          }
        }
      </style>

      <div class="logo-title">
        TRUSTED BY GLOBAL ENTERPRISES
      </div>

      <div class="logo-grid">
        <div class="logo-grid-item"><img src="${logo15}" /></div>
        <div class="logo-grid-item"><img src="${logo1}" /></div>
         <div class="logo-grid-item"><img src="${logo55}" /></div>
        <div class="logo-grid-item"><img src="${logo2}" /></div>
        <div class="logo-grid-item"><img src="${logo3}" /></div>
        <div class="logo-grid-item"><img src="${logo4}" /></div>
         <div class="logo-grid-item"><img src="${logo59}" /></div>
         <div class="logo-grid-item"><img src="${logo14}" /></div>
        <div class="logo-grid-item"><img src="${logo5}" /></div>
        <div class="logo-grid-item"><img src="${logo56}" /></div>
        <div class="logo-grid-item"><img src="${logo6}" /></div>
        <div class="logo-grid-item"><img src="${fts3}" /></div>
        <div class="logo-grid-item"><img src="${logo66}" /></div>
        <div class="logo-grid-item"><img src="${logo67}" /></div>
        <div class="logo-grid-item"><img src="${logo68}" /></div>
        <div class="logo-grid-item"><img src="${logo16}" /></div>
        <div class="logo-grid-item"><img src="${logo69}" /></div>
        <div class="logo-grid-item"><img src="${logo70}" /></div>
        <div class="logo-grid-item"><img src="${logo17}" /></div>
        <div class="logo-grid-item"><img src="${logo18}" /></div>
        <div class="logo-grid-item"><img src="${logo20}" /></div>
        <div class="logo-grid-item"><img src="${logo11}" /></div>
        <div class="logo-grid-item"><img src="${logo12}" /></div>
       
        <div class="logo-grid-item"><img src="${logo57}" /></div>
        <div class="logo-grid-item"><img src="${logo58}" /></div>
       
        <div class="logo-grid-item"><img src="${logo60}" /></div>
        <div class="logo-grid-item"><img src="${fts1}" /></div>
        <div class="logo-grid-item"><img src="${fts2}" /></div>
       
        <div class="logo-grid-item"><img src="${fts4}" /></div>
          <div class="logo-grid-item"><img src="${fts5}" /></div>
        <div class="logo-grid-item"><img src="${fts6}" /></div>
          <div class="logo-grid-item"><img src="${fts7}" /></div>

           <div class="logo-grid-item"><img src="${logo77}" /></div>
          <div class="logo-grid-item"><img src="${logo78}" /></div>
        <div class="logo-grid-item"><img src="${logo79}" /></div>
          <div class="logo-grid-item"><img src="${logo80}" /></div>

      </div>
    </section>
  `;
}









//=====>> Old one mar




// import harman from '../../src/assets/clients/tatapowertr.png'
// import infogain from '../../src/assets/logos/infogain.png'
// import netradyne from '../../src/assets/logos/netradyne.png'
// import rakuten from '../../src/assets/logos/rakuten.png'
// import softtek from '../../src/assets/logos/softtek.png'
// import tada from '../../src/assets/logos/tada.avif'
// import ultraVioletetada from '../../src/assets/logos/ultra.jpg'
// import wipro from '../../src/assets/logos/wipro.png'

// /* DUMMY LOGOS — Replace Later */
// import logo9 from '../../src/assets/clients/kotak.png'
// import logo10 from '../../src/assets/clients/lkq.png'


// import logo11 from '../../src/assets/clients/harmanfms.png'
// import logo12 from '../../src/assets/clients/Arisfms.png'
// import logo13 from '../../src/assets/clients/prestige.jpeg'
// import logo14 from '../../src/assets/clients/mashrek.jpeg'


// import logo15 from '../../src/assets/clients/boschtr.png'
// import logo16 from '../../src/assets/clients/tata.png'

// export function renderLogoCarousel() {
//   return `
//     <section class="logo-grid-section reveal">

//       <style>
//         .logo-grid-section {
//           padding: 6rem 0;
//           background: #ffffff;
//         }

//         .logo-title {
//           text-align: center;
//           font-size: 0.85rem;
//           letter-spacing: 4px;
//           color: #666;
//           margin-bottom: 4rem;
//           font-weight: 600;
//         }

//         .logo-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//           gap: 3rem;
//           align-items: center;
//           max-width: 1100px;
//           margin: 0 auto;
//         }

//         .logo-grid-item {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .logo-grid-item img {
//           max-height: 60px;
//           max-width: 140px;
//           object-fit: contain;
//           display: block;
//         }

//         @media (max-width: 768px) {
//           .logo-grid {
//             gap: 2rem;
//           }

//           .logo-grid-item img {
//             max-height: 45px;
//           }
//         }
//       </style>

//       <div class="logo-title">
//         TRUSTED BY GLOBAL ENTERPRISES
//       </div>

//       <div class="logo-grid">

//         <div class="logo-grid-item"><img src="${harman}" /></div>
//         <div class="logo-grid-item"><img src="${infogain}" /></div>
//         <div class="logo-grid-item"><img src="${netradyne}" /></div>
//         <div class="logo-grid-item"><img src="${rakuten}" /></div>
//         <div class="logo-grid-item"><img src="${softtek}" /></div>
//         <div class="logo-grid-item"><img src="${tada}" /></div>
//         <div class="logo-grid-item"><img src="${ultraVioletetada}" /></div>
//         <div class="logo-grid-item"><img src="${wipro}" /></div>
//         <div class="logo-grid-item"><img src="${logo9}" /></div>
//         <div class="logo-grid-item"><img src="${logo10}" /></div>
//         <div class="logo-grid-item"><img src="${logo11}" /></div>
//         <div class="logo-grid-item"><img src="${logo12}" /></div>
//         <div class="logo-grid-item"><img src="${logo13}" /></div>
//         <div class="logo-grid-item"><img src="${logo14}" /></div>
//         <div class="logo-grid-item"><img src="${logo15}" /></div>
//         <div class="logo-grid-item"><img src="${logo16}" /></div>
//       </div>
//     </section>
//   `;
// }








//==========================>>>>> Old one






// import harman from '../../src/assets/clients/tatapowertr.png'
// import infogain from '../../src/assets/logos/infogain.png'
// import netradyne from '../../src/assets/logos/netradyne.png'
// import rakuten from '../../src/assets/logos/rakuten.png'
// import softtek from '../../src/assets/logos/softtek.png'
// import tada from '../../src/assets/logos/tada.avif'
// import ultraVioletetada from '../../src/assets/logos/ultra.jpg'
// import wipro from '../../src/assets/logos/wipro.png'

// /* DUMMY LOGOS — Replace Later */
// import logo9 from '../../src/assets/clients/kotak.png'
// import logo10 from '../../src/assets/clients/lkq.png'


// import logo11 from '../../src/assets/clients/harmanfms.png'
// import logo12 from '../../src/assets/clients/Arisfms.png'
// import logo13 from '../../src/assets/clients/prestige.jpeg'
// import logo14 from '../../src/assets/clients/mashrek.jpeg'


// import logo15 from '../../src/assets/clients/boschtr.png'
// import logo16 from '../../src/assets/clients/tata.png'

// export function renderLogoCarousel() {
//   return `
//     <section class="logo-grid-section reveal">

//       <style>
//         .logo-grid-section {
//           padding: 6rem 0;
//           background: #ffffff;
//         }

//         .logo-title {
//           text-align: center;
//           font-size: 0.85rem;
//           letter-spacing: 4px;
//           color: #666;
//           margin-bottom: 4rem;
//           font-weight: 600;
//         }

//         .logo-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//           gap: 3rem;
//           align-items: center;
//           max-width: 1100px;
//           margin: 0 auto;
//         }

//         .logo-grid-item {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .logo-grid-item img {
//           max-height: 60px;
//           max-width: 140px;
//           object-fit: contain;
//           display: block;
//         }

//         @media (max-width: 768px) {
//           .logo-grid {
//             gap: 2rem;
//           }

//           .logo-grid-item img {
//             max-height: 45px;
//           }
//         }
//       </style>

//       <div class="logo-title">
//         TRUSTED BY GLOBAL ENTERPRISES
//       </div>

//       <div class="logo-grid">

//         <div class="logo-grid-item"><img src="${harman}" /></div>
//         <div class="logo-grid-item"><img src="${infogain}" /></div>
//         <div class="logo-grid-item"><img src="${netradyne}" /></div>
//         <div class="logo-grid-item"><img src="${rakuten}" /></div>
//         <div class="logo-grid-item"><img src="${softtek}" /></div>
//         <div class="logo-grid-item"><img src="${tada}" /></div>
//         <div class="logo-grid-item"><img src="${ultraVioletetada}" /></div>
//         <div class="logo-grid-item"><img src="${wipro}" /></div>

//         <div class="logo-grid-item"><img src="${logo9}" /></div>
//         <div class="logo-grid-item"><img src="${logo10}" /></div>
//         <div class="logo-grid-item"><img src="${logo11}" /></div>
//         <div class="logo-grid-item"><img src="${logo12}" /></div>
//         <div class="logo-grid-item"><img src="${logo13}" /></div>
//         <div class="logo-grid-item"><img src="${logo14}" /></div>
//         <div class="logo-grid-item"><img src="${logo15}" /></div>
//         <div class="logo-grid-item"><img src="${logo16}" /></div>

//       </div>

//     </section>
//   `;
// }


