import splashVideo from '../assets/splash/splash.mp4' // 👈 update path to your video file

export function initSplashScreen() {

  const isMobile = window.innerWidth <= 768

  // Create splash overlay
  const splash = document.createElement('div')
  splash.id = 'splash-screen'

  splash.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    opacity: 1;
    transition: opacity 0.6s ease;
  `

  // Create video element — starts invisible for fade-in effect
  const video = document.createElement('video')
  video.src = splashVideo
  video.autoplay = true
  video.muted = true
  video.setAttribute('playsinline', '')
  video.style.cssText = `
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: ${isMobile ? '100vw' : '50vw'};
    height: ${isMobile ? '100vh' : '50vh'};
    object-fit: contain;
    object-position: center;
    opacity: 0;
    transition: opacity 0.8s ease, width 0.6s ease, height 0.6s ease;
  `

  // Append video into splash, splash into body
  splash.appendChild(video)
  document.body.prepend(splash)

  // Fade in the VIDEO when it's ready to play
  video.addEventListener('canplay', () => {
    requestAnimationFrame(() => {
      video.style.opacity = '4'
    })
  })

  // Speed up playback slightly
  video.addEventListener('loadedmetadata', () => {
    video.currentTime = 2  
    video.playbackRate = 1.5
  })

  // Fade out whole splash when video ends
  video.addEventListener('ended', () => {
    setTimeout(() => {        // 👈 wait 1 second after video ends
        splash.style.opacity = '0'
        setTimeout(() => {
          splash.remove()
        }, 600)                 // then fade out over 0.6s
      }, 500) 
  })

  // Fallback: if video fails to load, remove splash silently
  video.addEventListener('error', () => {
    splash.remove()
  })
}
