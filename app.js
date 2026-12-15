const BASE_PATH = location.hostname.endsWith('github.io') ? '/ching-wong-portfolio' : ''

const routes = {
  '/': home,
  '/projects': projects,
  '/project-01': () => projectDetail(1),
  '/project-02': () => projectDetail(2),
  '/project-03': () => projectDetail(3),
  '/project-04': () => projectDetail(4),
  '/project-05': () => projectDetail(5),
  '/project-06': () => projectDetail(6),
  '/photography': photography,
  '/about': about,
  '/contact': contact,
}

const projectData = [
  { title: 'TERMINO.GMBH', type: 'Identity development', cover: '/assets/termino/tape.jpg', route: '/project-06' },
  { title: 'Terracotta Army Museum', type: 'Identity', cover: '/assets/project-one/qin-transparent.png', coverClass: 'logo-cover', route: '/project-01' },
  { title: 'Music Graphics', type: 'Graphic design', cover: '/assets/music-graphics/chinese-cd-transparent.png', coverClass: 'transparent-cover', route: '/project-03' },
  { title: 'Solely', type: 'Brand identity', cover: '/assets/projects/project-02-upscaled.png', route: '/project-02' },
  { title: 'Root Theory', type: 'Brand identity', cover: '/assets/projects/project-04-uniform.png', route: '/project-04' },
  { title: 'Koya Nomono', type: 'Packaging development', cover: '/assets/projects/project-05.png', route: '/project-05' },
]

const photographyOrder = [28,30,27,29,13,31,18,40,24,3,20,11,5,22,9,16,32,25,12,6,19,4,33,34,8,17,10,26,21,14,35,37,36,38,39,41,42]
const photographySizes = ['five','four','five','seven','seven','five','four','four','four','five','seven','four','four','four','seven','five','four','four','four','five','seven','four','four','four','seven','five','four','seven','four','four','five','seven','seven','five','four','four','four']
const photographyCaptions = [
  'Mother and Son',
  'Getting out of here',
  'Shanghai, 2026 March',
  'Nanjing East Road, 2026 March',
  '歡迎光臨, 2024 Hong Kong',
  '台北的理髮廳, 2025 Taipei',
  'RE2, Berlin to Cottbus',
  '晾衫, 莘莊, 2026',
  'At leisure. 莘莊, 2026',
  'Confident stance. Poznan, 2025',
  '“I snapped this photo as the flute was playing in the background. The scent of the coffee stall and the sun hitting my skin softly, I seemed like my worries would be gone for the day.” Görlitz',
  '齊齊整整, 南翔古鎮, 2025',
  '…',
  '花園街, 2024',
  '山盟海誓',
  'Zossen, 15806',
  '無奈, 尖沙咀, 2022',
  'Somewhere only we know, Zossen, 15806',
  'Lamppost in Autumn.',
  '橋下的過客',
  'Public Transportation and observing them is one of my favourite past times.',
  'Mirage. Outskirts of Shanghai',
  '大澳中秋節, 2023',
  '…',
  'Smoking in the Barbershop.',
  'proximity',
  'Man and women',
  'The Bund, Shanghai',
  'Going somewhere, Görlitz',
  '尖東出口, 2021',
]
const photographyLocations = ['','', 'Shanghai','Shanghai','Hong Kong','Taipei','Berlin','Shanghai','Shanghai','Poznan','Görlitz','Shanghai','','Hong Kong','','Zossen','Hong Kong','Zossen','','','', 'Shanghai','Hong Kong','','','','','Shanghai','Görlitz','Hong Kong']
const newPhotos = {
  31: { caption: '', location: '', alt: 'Portrait beneath a Ferris wheel' },
  32: { caption: '', location: '', alt: 'Streetlights in fog' },
  33: { caption: '', location: '', alt: 'Birds above bare trees' },
  34: { caption: '', location: '', alt: 'Sailboat through a ferry window' },
  35: { caption: '', location: '', alt: 'Laughing Buddha by a doorway' },
  36: { caption: '', location: '', alt: 'Traffic crossing a bridge' },
  37: { caption: '', location: '', alt: 'Inscribed stone by the sea' },
  38: { caption: '', location: '', alt: 'Children on a paved court' },
  39: { caption: '', location: '', alt: 'Chimneys above a hill' },
  40: { caption: '', location: '', alt: 'Street carts in sunlight' },
  41: { caption: '', location: '', alt: 'Bamboo scaffolding' },
  42: { caption: '', location: '', alt: 'Houses across a field' },
}
const photographyMetadata = Object.fromEntries(photographyOrder.map((number, index) => {
  const file = `photo-${String(number).padStart(2, '0')}.jpg`
  if (newPhotos[number]) return [file, newPhotos[number]]
  return [file, { caption: photographyCaptions[index], location: photographyLocations[index] }]
}))

let viewerPhotos = []
let viewerIndex = 0
let viewerReturnFocus = null

let storyObserver
let projectRevealObserver
let carouselFrame
let carouselTimer
let nameScrambleTimer
let nameScrambleFrame
let currentLanguage = localStorage.getItem('site-language') || 'en'
const interfaceText = {
  en: { nav: ['Home','Projects','Photography','About','Contact'], home: ['Projects','Photography','About','Contact'], photography: 'Photography', about: 'About', contact: 'Contact', allProjects: 'All projects', scroll: 'or scroll to see creative process', creative: 'occasional outputs for fun', openMenu: 'Open navigation', closeMenu: 'Close navigation', closeViewer: 'Close', gallery: 'Gallery', index: 'Index', contactSheet: 'Contact Sheet', all: 'All', previous: 'Previous', next: 'Next', backTop: 'Back to top ↑', loading: 'Loading' },
  de: { nav: ['Start','Projekte','Fotografie','Über mich','Kontakt'], home: ['Projekte','Fotografie','Über mich','Kontakt'], photography: 'Fotografie', about: 'Über mich', contact: 'Kontakt', allProjects: 'Alle Projekte', scroll: 'oder scrollen, um den kreativen Prozess zu sehen', creative: 'gelegentliche Arbeiten zum Spaß', openMenu: 'Navigation öffnen', closeMenu: 'Navigation schließen', closeViewer: 'Schließen', gallery: 'Galerie', index: 'Index', contactSheet: 'Kontaktbogen', all: 'Alle', previous: 'Zurück', next: 'Weiter', backTop: 'Nach oben ↑', loading: 'Laden' },
  zh: { nav: ['首頁','項目','攝影','關於','聯絡'], home: ['項目','攝影','關於','聯絡'], photography: '攝影', about: '關於', contact: '聯絡', allProjects: '全部項目', scroll: '向下滾動查看創作過程', creative: '偶爾為樂趣而創作', openMenu: '開啟選單', closeMenu: '關閉選單', closeViewer: '關閉', gallery: '畫廊', index: '索引', contactSheet: '接觸印樣', all: '全部', previous: '上一張', next: '下一張', backTop: '回到頂部 ↑', loading: '載入中' },
}

function shell(content) {
  return `<main class="page reveal">
    <header class="site-header"><a class="brand" href="/" data-link>ching.wong</a><button class="menu-button" aria-label="Open navigation">=</button></header>
    ${content}
  </main>${menu()}`
}

function menu() {
  return `${endPanel()}<aside class="menu" aria-hidden="true">
    <nav class="menu-links" aria-label="Main navigation">
      <a href="/" data-link>Home</a><a href="/projects" data-link>Projects</a><a href="/photography" data-link>Photography</a><a href="/about" data-link>About</a><a href="/contact" data-link>Contact</a>
    </nav>
    <div class="menu-settings"><div class="language-selector" aria-label="Language selector"><button type="button" data-language="zh">中文</button><button type="button" data-language="en">English</button><button type="button" data-language="de">Deutsch</button></div></div>
  </aside>`
}

function endPanel() {
  return `<footer class="end-panel"><div><span lang="zh-Hant">婧</span><a class="footer-handle" href="https://instagram.com/elephant.3488014" target="_blank" rel="noopener">@elephant.3488014</a></div></footer>`
}

function home() {
  return `<main class="page home reveal">
    <section class="home-hero">
      <div class="home-identity">
        <h1 class="display home-title" data-scramble="ching.wong">ching.wong</h1>
        <span class="home-chinese-name" lang="zh-Hant">婧</span>
      </div>
      <nav class="home-nav" aria-label="Main navigation"><a href="/projects" data-link><span>Projects</span></a><a href="/photography" data-link><span>Photography</span></a><a href="/about" data-link><span>About</span></a><a href="/contact" data-link><span>Contact</span></a></nav>
    </section>
    <section class="home-work-carousel scrapbook" aria-label="Selected visual experiments">
      <div class="scrapbook-canvas">
        <figure class="scrap scrap-01"><a href="/assets/fragments/bukowski.jpg" target="_blank" rel="noopener"><img src="/assets/fragments/bukowski.jpg" alt="Experimental typographic composition inspired by Bukowski"></a></figure>
        <figure class="scrap scrap-02"><a href="/assets/fragments/yellow-city.png" target="_blank" rel="noopener"><img src="/assets/fragments/yellow-city.png" alt="Yellow and black city print study"></a></figure>
        <figure class="scrap scrap-03"><a href="/assets/fragments/yellow-car.png" target="_blank" rel="noopener"><img src="/assets/fragments/yellow-car.png" alt="Yellow and black car print study"></a></figure>
        <figure class="scrap scrap-04"><a href="/assets/fragments/fool-02.png" target="_blank" rel="noopener"><img src="/assets/fragments/fool-02.png" alt="Experimental red and black typographic composition"></a></figure>
        <figure class="scrap scrap-05"><a href="/assets/fragments/fool-03.png" target="_blank" rel="noopener"><img src="/assets/fragments/fool-03.png" alt="Red and black graphic poster composition"></a></figure>
        <figure class="scrap scrap-06"><a href="/assets/fragments/your-arms.png" target="_blank" rel="noopener"><img src="/assets/fragments/your-arms.png" alt="Cocoon typographic and illustrated composition"></a></figure>
        <figure class="scrap scrap-07"><a href="/assets/fragments/glitch-figures.jpg" target="_blank" rel="noopener"><img src="/assets/fragments/glitch-figures.jpg" alt="Layered Chinese typographic experiment with repeated figures"></a></figure>
        <figure class="scrap scrap-08 scrap-love"><a href="/assets/fragments/love.png" target="_blank" rel="noopener"><img src="/assets/fragments/love.png" alt="Monochrome halftone love composition"></a></figure>
      </div>
    </section>
  </main>`
}

function projects() {
  const index = projectData.map(p => `<p><a href="${p.route}" data-link data-project-link>${p.title}</a></p>`).join('')
  return `<main class="reference-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><div class="reference-column"><a class="reference-brand" href="/" data-link>ching.wong</a><h1 class="reference-title editorial-title"><span class="heading-label">Projects</span></h1><div class="reference-body">${index}</div></div></main>${menu()}`
}

function terminoProject() {
  const webSlides = [
    ['web-home.png', 'TERMINO website home page'],
    ['web-furniture.png', 'TERMINO furniture page'],
    ['web-interview.png', 'TERMINO editorial interview page'],
    ['web-studio.png', 'TERMINO studio page'],
    ['web-cta.png', 'TERMINO website call-to-action system'],
    ['web-nav.png', 'TERMINO website navigation system'],
  ]
  return `<main class="termino-project-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><header class="termino-project-nav"><a class="reference-brand" href="/" data-link>ching.wong</a><a class="termino-project-back" href="/projects" data-link>All projects</a></header><section class="termino-project-intro"><h1>TERMINO.GMBH</h1><div><p>Furniture / Identity / Digital and physical applications.</p></div></section><section class="termino-instagram"><img src="/assets/termino/instagram.png" alt="TERMINO Instagram account and content system"><div class="termino-instagram-copy"><p class="project-meta">Digital communication / Social content / Web</p><p>Working within TERMINO’s existing identity, I developed and adapted visual assets across its communication channels.</p></div></section><section class="termino-print termino-print-first"><div class="termino-physical square-pair"><img src="/assets/termino/tape.jpg" alt="TERMINO branded packing tape"><img src="/assets/termino/tshirt.jpg" alt="TERMINO branded T-shirts and hang tags"></div><div class="termino-caption"><p class="project-meta">Branded tape / Garments / Print</p><p>Extending the existing identity into everyday brand touchpoints.</p></div></section><section class="termino-web"><div class="termino-slideshow" data-current-slide="0"><div class="termino-slides">${webSlides.map(([src, alt], index) => `<button class="termino-slide${index === 0 ? ' is-active' : ''}" type="button" data-termino-slide="${index}" aria-label="Open ${alt}"><img src="/assets/termino/${src}" alt="${alt}"></button>`).join('')}</div><div class="termino-slideshow-controls"><button type="button" data-slide-direction="prev" aria-label="Previous website screen">←</button><span><b>01</b> / 06</span><button type="button" data-slide-direction="next" aria-label="Next website screen">→</button></div></div></section><section class="termino-print"><div class="termino-project-image"><img src="/assets/termino/design-market.jpg" alt="TERMINO Design Market graphic"></div></section><section class="termino-magazine square-pair"><img src="/assets/termino/magazine-01.png" alt="TERMINO Magazine Domestic Attitudes graphic"><img src="/assets/termino/magazine-02.png" alt="TERMINO Magazine Domestic Attitudes editorial graphic"></section><section class="termino-process"><div class="termino-component-grid"><img src="/assets/termino/process/tape-kraft.png" alt="Kraft packing tape production specification"><img src="/assets/termino/process/tape-transparent.png" alt="Transparent packing tape production specification"><img src="/assets/termino/process/box-components.png" alt="TERMINO box graphics component specification"><div class="termino-component-copy"><p>Packaging components / Artwork preparation / Production specifications.</p></div></div><div class="termino-project-image termino-artboard"><img src="/assets/termino/cover.png" alt="TERMINO logo development artboards"><p>Typographic exploration / Early identity development.</p></div></section></main>${menu()}`
}

function terminoProjectV2() {
  const webSlides = [
    ['web-home.png', 'TERMINO website home page'],
    ['web-furniture.png', 'TERMINO furniture page'],
    ['web-interview.png', 'TERMINO editorial interview page'],
    ['web-studio.png', 'TERMINO studio page'],
  ]
  const events = ['Visitors around a kitchen island','Sculptures and a table lamp','Ceramics beside the hob','Arranging the shelving','Window reflections over TERMINO tape','Kitchen counter after dark']
  const phoneScreenNumbers = [1, 2, 3, 4, 5, 7, 8, 9, 10]
  const phoneSlides = phoneScreenNumbers.map((number, index) => `<figure class="scroll-sequence-item phone-sequence-item"><div class="phone-frame"><img src="/assets/termino/phone-screens/new/${String(number).padStart(2, '0')}.png" alt="TERMINO mobile story screen ${index + 1}"></div></figure>`).join('')
  const inspirationScreens = Array.from({ length: 3 }, (_, index) => `<figure><div class="phone-frame"><img src="/assets/termino/inspiration-screens/${String(index + 1).padStart(2, '0')}.png" alt="TERMINO inspiration screen ${index + 1}"></div></figure>`).join('')
  const screens = webSlides.map(([src,alt],i) => `<img src="/assets/termino/${src}" alt="${alt}" ${i ? 'hidden' : ''}>`).join('')
  const choices = ['Home','Furniture','Interview','Studio'].map((name,i) => `<button aria-pressed="${i===0}" data-web>${name}</button>`).join('')
  const photos = events.map((alt,i) => `<img loading="lazy" src="/assets/termino/event-${i+1}.jpg" alt="${alt}">`).join('')
  return `<main class="termino-project-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><header class="termino-project-nav"><a class="reference-brand" href="/" data-link>ching.wong</a><a class="termino-project-back" href="/projects" data-link>All projects</a></header><section class="termino-project-intro"><h1>TERMINO.GMBH</h1><div><p>Furniture / Identity / Digital and physical applications.</p></div></section><section class="termino-print termino-print-first"><div class="termino-physical square-pair"><img src="/assets/termino/tape.jpg" alt="TERMINO branded packing tape"><img src="/assets/termino/tshirt.jpg" alt="TERMINO branded T-shirts and hang tags"></div><div class="termino-caption"><p class="project-meta">Branded tape / Garments / Print</p><p>Extending the existing identity into everyday brand touchpoints.</p></div></section><section class="scroll-sequence telefono-sequence" data-scroll-sequence style="--sequence-count:9" aria-label="TERMINO mobile story screens"><div class="scroll-sequence-sticky"><div class="scroll-sequence-track">${phoneSlides}</div><span class="scroll-sequence-counter">01 / 09</span></div></section><section class="web-study" aria-label="TERMINO website"><div>${choices}</div>${screens}</section><section class="event-study"><div>TERMINO / Photography <button aria-label="Previous photograph">←</button><button aria-label="Next photograph">→</button></div><div class="event-strip" tabindex="0" role="region" aria-label="TERMINO photographs">${photos}</div></section><section class="termino-motion"><img src="/assets/termino/design-market.gif" alt="Animated TERMINO Design Market graphic"></section><section class="termino-inspiration-grid" aria-label="TERMINO inspiration mobile screens">${inspirationScreens}</section><section class="termino-editorial-phones" aria-label="TERMINO Domestic Attitudes and editorial screens"><figure><img src="/assets/termino/magazine-01.png" alt="TERMINO Magazine Domestic Attitudes graphic"></figure><figure><img src="/assets/termino/magazine-02.png" alt="TERMINO Magazine Domestic Attitudes editorial graphic"></figure><figure><img src="/assets/termino/white-post-01.jpg" alt="TERMINO white social post for Studio Ludwig"></figure><figure><img src="/assets/termino/white-post-02.jpg" alt="TERMINO white social post about the system behind the space"></figure></section><details class="project-wip"><summary>Work in progress <span>+</span></summary><section class="termino-process"><div class="termino-component-grid"><img src="/assets/termino/process/tape-kraft.png" alt="Kraft packing tape production specification"><img src="/assets/termino/process/tape-transparent.png" alt="Transparent packing tape production specification"><img src="/assets/termino/process/box-components.png" alt="TERMINO box graphics component specification"><div class="termino-component-copy"><p>Packaging components / Artwork preparation / Production specifications.</p></div></div><div class="termino-project-image termino-artboard"><img src="/assets/termino/cover.png" alt="TERMINO logo development artboards"><p>Typographic exploration / Early identity development.</p></div></section></details></main>${menu()}`
}

function projectDetail(number) {
  if (number === 1) {
    return `<main class="project-one-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><header class="project-one-nav"><a class="reference-brand" href="/" data-link>ching.wong</a><a class="project-one-back" href="/projects" data-link>All projects</a></header><section class="scroll-sequence terracotta-logo-sequence" data-scroll-sequence style="--sequence-count:2" aria-label="Terracotta Army Museum logo systems"><div class="scroll-sequence-sticky"><div class="scroll-sequence-track"><figure class="scroll-sequence-item"><img src="/assets/project-one/logo-horizontal.png" alt="Horizontal Terracotta Army Museum logo system"></figure><figure class="scroll-sequence-item"><img src="/assets/project-one/logo-vertical.png" alt="Vertical Terracotta Army Museum logo system"></figure></div><span class="scroll-sequence-counter">01 / 02</span></div></section><section class="project-one-concept"><div class="project-one-concept-images"><img src="/assets/project-one/hieroglyphics.png" alt="Historical development of the Qin character"><img src="/assets/project-one/qin-black.png" alt="Large Qin character mark in white on black"></div><div class="project-one-concept-copy"><p>From ancient script to contemporary form. The identity reinterprets the historical Qin character (秦) through geometric reduction, retaining its vertical structure and cultural reference.</p></div></section></main>${menu()}`
  }
  if (number === 2) {
    return `<main class="project-two-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><header class="project-two-nav"><a class="reference-brand" href="/" data-link>ching.wong</a><a class="project-two-back" href="/projects" data-link>All projects</a></header><section class="project-two-logo"><img src="/assets/project-two/logo-transparent.png" alt="Solely hand-drawn logo"></section><section class="scroll-sequence solely-poster-sequence" data-scroll-sequence style="--sequence-count:3" aria-label="Solely campaign artwork"><div class="scroll-sequence-sticky"><div class="scroll-sequence-wallpaper solely-mockup-wallpaper" aria-hidden="true"></div><div class="scroll-sequence-track"><figure class="scroll-sequence-item"><img src="/assets/project-two/logo-source.png" alt="Solely original hand-drawn campaign artwork"></figure><figure class="scroll-sequence-item"><img src="/assets/project-two/opening-party.png" alt="Solely campaign poster detail"></figure><figure class="scroll-sequence-item"><img src="/assets/project-two/boxes-source.png" alt="Solely packaging artwork"></figure></div><span class="scroll-sequence-counter">01 / 03</span></div></section><section class="project-two-opening"><img src="/assets/project-two/opening-party.png" alt="Solely opening party poster"><div class="project-two-copy"><p class="project-meta">Opening party</p><p>The handwritten letterforms bring a playful kick to the identity, giving Solely a distinctive voice that feels as expressive and unconventional as the footwear itself.</p></div></section><section class="project-two-boxes scroll-rotate-object" data-scroll-rotate><img src="/assets/project-two/boxes-transparent.png" alt="Two Solely shoe packaging designs"></section><section class="project-two-interiors"><div class="project-two-interior-images"><img src="/assets/project-two/interior-01.png" alt="Solely retail interior with colourful sculptural shoes"><img src="/assets/project-two/interior-02.png" alt="Solely retail interior with candy-coloured displays"></div><div class="project-two-interior-copy"><p class="project-meta">Retail / Display</p><p>Different shoe silhouettes, one signature heel.</p></div></section><section class="scroll-sequence solely-web-sequence" data-scroll-sequence style="--sequence-count:2" aria-label="Solely website"><div class="scroll-sequence-sticky"><div class="scroll-sequence-wallpaper solely-girls-wallpaper" aria-hidden="true"></div><div class="scroll-sequence-track"><figure class="scroll-sequence-item"><img src="/assets/project-two/web-transparent.png" alt="Solely website shown on laptop and mobile"></figure><figure class="scroll-sequence-item"><img src="/assets/project-two/web-source.png" alt="Solely website source artwork"></figure></div><span class="scroll-sequence-counter">01 / 02</span></div></section></main>${menu()}`
  }
  if (number === 3) {
    return `<main class="music-project-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><header class="music-project-nav"><a class="reference-brand" href="/" data-link>ching.wong</a><a class="music-project-back" href="/projects" data-link>All projects</a></header><section class="music-project-intro"><h1>Music Graphics</h1><div><p class="project-meta">Album artwork / Graphic design</p><p>Two distinct visual interpretations, developed across physical and printed formats.</p></div></section><section class="album-project album-project-chinese"><img src="/assets/music-graphics/chinese-cd-transparent.png" alt="Chinese black and white CD graphic design"><div class="album-copy"><h2>你啊你啊</h2><p class="project-meta">Monochrome photography / Light and shadow</p><p>An intimate visual interpretation of 你啊你啊.</p></div></section><section class="album-project album-project-notquite"><img src="/assets/music-graphics/notquitehalf-cd-transparent.png" alt="Notquitehalf CD graphic design"><div class="album-copy"><h2>Notquitehalf</h2><p class="project-meta">High-contrast colour / Distorted imagery</p><p>A more abrasive visual language built around purple and orange.</p><div class="web-player" aria-label="Song preview player"><button class="audio-play" type="button" aria-label="Play song preview">Play</button><div class="audio-info"><span>Track preview</span><small>Audio placeholder</small></div><div class="audio-track"><i></i></div><time>00:00</time></div></div></section></main>${menu()}`
  }
  if (number === 4) {
    return `<main class="root-project-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><header class="root-project-nav"><a class="reference-brand" href="/" data-link>ching.wong</a><a class="root-project-back" href="/projects" data-link>All projects</a></header><section class="root-project-intro"><h1>Root Theory</h1><div><p class="project-meta">Brand identity / Hair care</p><p>Root Theory brings traditional Chinese herbal knowledge into a contemporary hair-care concept, starting at the root.</p></div></section><section class="root-bus-stop"><img src="/assets/root-theory/bus-stop.png" alt="Root Theory brand campaign at a bus stop"></section><section class="root-logo-section"><div class="root-logo-mark"><img src="/assets/root-theory/logo-seal-transparent.png" alt="Root Theory Chinese seal stamp logo"></div><div class="root-logo-copy"><p><span lang="zh-Hant">本草為根</span> / Botanicals as the root. A traditional Chinese seal reinterpreted as a brand mark, with irregular ink impressions referencing the tactile character of stamped seals.</p></div></section><section class="root-full-image root-product-image"><img src="/assets/root-theory/brand-overview.png" alt="Root Theory botanical shampoo blocks"></section><section class="root-uniform-pair square-pair"><img src="/assets/root-theory/apron.png" alt="Root Theory folded uniform apron"><img src="/assets/root-theory/uniform-people-new.png" alt="Root Theory staff wearing the uniform system"></section><section class="root-full-image"><img src="/assets/root-theory/storefront.png" alt="Root Theory storefront"></section><section class="root-stationery"><div class="stationery-cell"><img src="/assets/root-theory/business-cards-transparent.png" alt="Root Theory business cards"></div><div class="stationery-cell"><img src="/assets/root-theory/receipt-transparent.png" alt="Root Theory receipt"></div></section><section class="root-poster-row" aria-label="Three Root Theory botanical campaign posters"><div class="poster-crop poster-crop-one"><img src="/assets/root-theory/poster-row-new-source.png" alt="Camellia campaign poster"></div><div class="poster-crop poster-crop-two"><img src="/assets/root-theory/poster-row-new-source.png" alt="Root Theory hair-care campaign poster"></div><div class="poster-crop poster-crop-three"><img src="/assets/root-theory/poster-row-new-source.png" alt="Fo-ti campaign poster"></div></section></main>${menu()}`
  }
  if (number === 5) {
    return `<main class="packaging-project-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><header class="packaging-project-nav"><a class="reference-brand" href="/" data-link>ching.wong</a><a class="packaging-project-back" href="/projects" data-link>All projects</a></header><section class="packaging-project-intro"><h1>Koya Nomono</h1><div><p class="project-meta">Homeware / Packaging</p><p>A unified packaging system across ceramics, textiles and wooden objects, using restrained typography and natural material tones.</p></div></section><section class="packaging-images"><img src="/assets/koya-nomono/packaging-01.png" alt="Koya Nomono ceramic homeware packaging"><img src="/assets/koya-nomono/packaging-02.png" alt="Koya Nomono textile and rug packaging"><img src="/assets/koya-nomono/packaging-03.png" alt="Koya Nomono wooden board and chopstick packaging"></section></main>${menu()}`
  }
  if (number === 6) {
    return terminoProjectV2()
    return `<main class="termino-project-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><header class="termino-project-nav"><a class="reference-brand" href="/" data-link>ching.wong</a><a class="termino-project-back" href="/projects" data-link>All projects</a></header><section class="termino-project-intro"><h1>TERMINO.GMBH</h1><div><p>Furniture / Identity / Digital and physical applications.</p></div></section><section class="termino-instagram"><img src="/assets/termino/instagram.png" alt="TERMINO Instagram account and content system"><div class="termino-instagram-copy"><p class="project-meta">Digital communication / Social content / Web</p><p>Working within TERMINO’s existing identity, I developed and adapted visual assets across its communication channels.</p></div></section><section class="termino-web"><img src="/assets/termino/web-home.png" alt="TERMINO website home page"><div class="termino-web-pair square-pair"><img src="/assets/termino/web-furniture.png" alt="TERMINO furniture page"><img src="/assets/termino/web-interview.png" alt="TERMINO editorial interview page"></div><img src="/assets/termino/web-studio.png" alt="TERMINO studio page"><div class="termino-web-pair square-pair"><img src="/assets/termino/web-cta.png" alt="TERMINO website call-to-action system"><img src="/assets/termino/web-nav.png" alt="TERMINO website navigation system"></div></section><section class="termino-print"><div class="termino-physical square-pair"><img src="/assets/termino/tape.jpg" alt="TERMINO branded packing tape"><img src="/assets/termino/tshirt.jpg" alt="TERMINO branded T-shirts and hang tags"></div><div class="termino-caption"><p class="project-meta">Branded tape / Garments / Print</p><p>Extending the existing identity into everyday brand touchpoints.</p></div><div class="termino-project-image"><img src="/assets/termino/design-market.jpg" alt="TERMINO Design Market graphic"></div></section><section class="termino-magazine square-pair"><img src="/assets/termino/magazine-01.png" alt="TERMINO Magazine Domestic Attitudes graphic"><img src="/assets/termino/magazine-02.png" alt="TERMINO Magazine Domestic Attitudes editorial graphic"></section><section class="termino-process"><div class="termino-component-grid"><img src="/assets/termino/process/tape-kraft.png" alt="Kraft packing tape production specification"><img src="/assets/termino/process/tape-transparent.png" alt="Transparent packing tape production specification"><img src="/assets/termino/process/box-components.png" alt="TERMINO box graphics component specification"><div class="termino-component-copy"><p>Packaging components / Artwork preparation / Production specifications.</p></div></div><div class="termino-project-image termino-artboard"><img src="/assets/termino/cover.png" alt="TERMINO logo development artboards"><p>Typographic exploration / Early identity development.</p></div></section></main>${menu()}`
  }
  return `<main class="empty-project-page reveal" aria-label="Empty project canvas"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><a class="reference-brand" href="/" data-link>ching.wong</a></main>${menu()}`
}

function photography() {
  const photos = photographyOrder.map((number, index) => {
    const file = String(number).padStart(2, '0')
    const filename = `photo-${file}.jpg`
    const metadata = photographyMetadata[filename]
    return `<figure class="photo-item photo-item--${photographySizes[index]}" data-location="${metadata.location}"><a href="/assets/photography/${filename}" target="_blank" rel="noopener" data-photo-file="${filename}"><img src="/assets/photography/${filename}" alt="${metadata.alt || metadata.caption || 'Untitled photograph'}" loading="lazy"></a>${metadata.caption ? `<figcaption class="photo-caption">${metadata.caption}</figcaption>` : '<figcaption class="photo-caption" aria-hidden="true"></figcaption>'}</figure>`
  }).join('')
  const locations = [...new Set(Object.values(photographyMetadata).map(item => item.location).filter(Boolean))]
  return shell(`<section class="photo-intro"><h1 class="editorial-title"><span class="heading-label">Photography</span></h1><div class="photo-controls"><div class="view-toggle" aria-label="Photography view"><button type="button" data-photo-view="gallery" aria-pressed="true">Gallery</button><span>/</span><button type="button" data-photo-view="contact" aria-pressed="false">Contact Sheet</button></div><div class="photo-filters" aria-label="Filter photographs by location"><button type="button" data-photo-filter="all" aria-pressed="true">All</button>${locations.map(location => `<button type="button" data-photo-filter="${location}" aria-pressed="false">${location}</button>`).join('')}</div></div></section><section class="photo-gallery" data-photo-view="gallery" aria-label="Photography collection">${photos}</section>`)
}

function about() {
  return `<main class="reference-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><div class="reference-column"><a class="reference-brand" href="/" data-link>ching.wong</a><h1 class="reference-title editorial-title"><span class="heading-label">About</span></h1><div class="reference-body"><p>Communication Design</p><p>Hong Kong / Berlin</p><p>Observation Driven</p><p>Curious…</p><a class="cv-link" href="/assets/Ching-Wong-CV.pdf" target="_blank" rel="noopener">curriculum vitae</a></div></div></main>${menu()}`
}

function contact() {
  return `<main class="reference-page contact-page reveal"><button class="menu-button" aria-label="Open navigation" aria-expanded="false">=</button><div class="reference-column"><a class="reference-brand" href="/" data-link>ching.wong</a><h1 class="reference-title editorial-title"><span class="heading-label">Contact</span></h1><div class="contact-details"><a href="mailto:doradorawong0412@gmail.com">doradorawong0412@gmail.com</a><span>+49 015214372828 / +852 6799 3155</span><a href="https://instagram.com/elephant.3488014" target="_blank" rel="noopener">@elephant.3488014</a></div><div class="contact-conversation"><p class="message incoming">Send me a message</p><form class="message-form outgoing" aria-label="Send Ching a message"><label>Name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Message<textarea name="message" rows="3" required></textarea></label><button type="submit">Send</button></form></div></div></main>${menu()}`
}

function normalize(path) {
  const routePath = BASE_PATH && path.startsWith(BASE_PATH) ? path.slice(BASE_PATH.length) || '/' : path
  return routePath !== '/' ? routePath.replace(/\/$/, '') : routePath
}

function applyBasePath() {
  if (!BASE_PATH) return
  document.querySelectorAll('[href^="/"], [src^="/"]').forEach(element => {
    const attribute = element.hasAttribute('href') ? 'href' : 'src'
    const value = element.getAttribute(attribute)
    if (value && !value.startsWith(BASE_PATH + '/')) element.setAttribute(attribute, `${BASE_PATH}${value}`)
  })
}

function render() {
  const path = normalize(location.pathname)
  const view = routes[path] || projects
  document.body.dataset.page = path === '/' ? 'home' : path.slice(1)
  document.getElementById('app').innerHTML = view()
  const musicIntro = document.querySelector('.music-project-intro > div p:last-child')
  if (musicIntro) musicIntro.textContent = 'I think the way music makes me feel is my biggest inspiration.'
  const musicHeading = document.querySelector('.music-project-intro h1')
  if (musicHeading) {
    musicHeading.className = 'editorial-title'
    musicHeading.textContent = 'Music Graphics'
  }
  const photoIntro = document.querySelector('.photo-intro')
  if (photoIntro) photoIntro.insertAdjacentHTML('beforeend', '<p>Learning when to press the shutter has also taught me what to keep and what to take away.</p>')
  const terminoMobile = document.querySelector('.termino-mobile')
  const terminoPhysical = document.querySelector('.termino-print-first')
  if (terminoMobile && terminoPhysical) terminoPhysical.before(terminoMobile)
  if (/^\/project-0[1-6]$/.test(path)) {
    const projectNumber = Number(path.slice(-1))
    const projectNotes = {
      1: 'I kept returning to the character 秦. I liked that it already carried the history of the museum, so the work became less about inventing a new symbol and more about deciding what could be taken away without losing its weight.',
      2: 'Solely started with the heel. It felt playful, slightly strange and impossible to ignore. I drew the lettering by hand because anything too polished made the identity feel less alive.',
      3: 'Music is usually where an image begins for me. I listen for a feeling first, then try to give it a shape without explaining it too much. These two records led me somewhere completely different, which is exactly what I liked about making them.',
      4: 'I grew up around Chinese herbal remedies, so Root Theory came from something familiar rather than something researched from a distance. I wanted it to feel contemporary while keeping the irregular, tactile quality that made the references meaningful to me.',
      5: 'For Koya Nomono, I wanted the packaging to sit quietly beside the objects. The materials already had warmth and character, so the design only needed enough structure to hold the collection together.',
      6: 'At TERMINO, most of the work was about noticing where the identity needed to stretch: from a phone screen to packing tape, a shirt or a post. I liked working through those small decisions because that is where a system starts to feel real.',
    }
    document.querySelectorAll('.music-project-intro, .root-project-intro, .packaging-project-intro, .termino-project-intro').forEach(section => section.remove())
    const projectPage = document.querySelector('.project-one-page, .project-two-page, .music-project-page, .root-project-page, .packaging-project-page, .termino-project-page')
    if (projectNumber === 2) {
      const solelySequence = projectPage?.querySelector('.solely-poster-sequence')
      const solelyTrack = solelySequence?.querySelector('.scroll-sequence-track')
      const shuffledCampaign = [3, 0, 5, 1, 4, 2]
      if (solelyTrack) solelyTrack.innerHTML = shuffledCampaign.map((asset, index) => `<figure class="scroll-sequence-item solely-campaign-item"><img src="/assets/project-two/campaign/solely-0${asset + 1}.png" alt="Solely campaign image ${index + 1}"></figure>`).join('')
      solelySequence?.style.setProperty('--sequence-count', '6')
      projectPage?.querySelector('.project-two-opening')?.remove()
      const solelyWebTrack = projectPage?.querySelector('.solely-web-sequence .scroll-sequence-track')
      if (solelyWebTrack) solelyWebTrack.innerHTML = `<figure class="scroll-sequence-item"><div class="solely-web-crop solely-web-laptop"><img src="/assets/project-two/web-transparent.png" alt="Solely desktop website"></div></figure><figure class="scroll-sequence-item"><div class="solely-web-crop solely-web-phone"><img src="/assets/project-two/web-transparent.png" alt="Solely mobile website"></div></figure>`
      projectPage?.querySelector('.solely-web-sequence')?.style.setProperty('--sequence-count', '2')
      const boxSection = projectPage?.querySelector('.project-two-boxes')
      if (boxSection) boxSection.innerHTML = `<img class="solely-boxes-original" src="/assets/project-two/boxes-transparent.png" alt="Two Solely shoe boxes side by side">`
    }
    if (projectNumber === 4) {
      const posterRow = projectPage?.querySelector('.root-poster-row')
      const soapImage = projectPage?.querySelector('.root-product-image')
      soapImage?.insertAdjacentHTML('beforebegin', `<section class="scroll-sequence root-poster-sequence" data-scroll-sequence style="--sequence-count:4" aria-label="Root Theory soap and campaign posters"><div class="scroll-sequence-sticky"><div class="scroll-sequence-track"><figure class="scroll-sequence-item root-soap-start"><img src="/assets/root-theory/brand-overview.png" alt="Root Theory botanical soap blocks"></figure>${[0, 1, 2].map((poster, index) => `<figure class="scroll-sequence-item"><div class="root-poster-crop" style="--root-poster:${poster}"><img src="/assets/root-theory/poster-row-new-source.png" alt="Root Theory botanical campaign poster ${index + 1}"></div></figure>`).join('')}</div><span class="scroll-sequence-counter">01 / 04</span></div></section>`)
      soapImage?.remove()
      posterRow?.remove()
    }
    projectPage?.querySelectorAll(':scope > section').forEach(section => section.classList.add('project-scroll-section'))
    projectPage?.insertAdjacentHTML('beforeend', `<section class="project-placeholder"><p>${projectNotes[projectNumber]}</p></section>`)
    appendProjectNavigation(projectNumber)
  }
  document.getElementById('app').insertAdjacentHTML('beforeend', '<button class="back-to-top" type="button">Back to top ↑</button><span class="loading-indicator" role="status" aria-live="polite">Loading</span>')
  applyBasePath()
  document.title = path === '/' ? 'ching.wong' : `${path.slice(1).replaceAll('-', ' ')} — ching.wong`
  bind()
  applyLanguage()
  initStory()
  initProjectReveal()
  initScrollSequences()
  initProjectCarousel()
  initNameScramble()
  initLoadingIndicator()
  if (path === '/projects') {
    requestAnimationFrame(() => {
      const index = document.querySelector('.project-index')
      if (index) index.scrollLeft = Number(sessionStorage.getItem('project-scroll-left') || 0)
    })
  } else window.scrollTo(0, 0)
}

function initScrollSequences() {
  const sequences = [...document.querySelectorAll('[data-scroll-sequence]')]
  const rotatingObjects = [...document.querySelectorAll('[data-scroll-rotate]')]
  if (!sequences.length && !rotatingObjects.length) return
  sequences.forEach(sequence => {
    const sticky = sequence.querySelector('.scroll-sequence-sticky')
    if (!sticky || sticky.querySelector('.scroll-sequence-rail')) return
    sticky.insertAdjacentHTML('beforeend', '<div class="scroll-sequence-rail" aria-hidden="true"><i></i></div>')
  })
  let queued = false
  const clamp = value => Math.max(0, Math.min(1, value))
  const update = () => {
    queued = false
    sequences.forEach(sequence => {
      const rect = sequence.getBoundingClientRect()
      const items = [...sequence.querySelectorAll('.scroll-sequence-item')]
      const travel = Math.max(1, sequence.offsetHeight - innerHeight)
      const progress = clamp(-rect.top / travel)
      const position = progress * Math.max(0, items.length - 1)
      const active = Math.min(items.length - 1, Math.max(0, Math.round(position)))
      sequence.style.setProperty('--sequence-progress', progress)
      sequence.style.setProperty('--sequence-position', position)
      const step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 0
      sequence.style.setProperty('--sequence-x', `${-position * step}px`)
      items.forEach((item, index) => {
        const distance = Math.abs(index - position)
        const focus = Math.max(0, 1 - distance)
        item.style.setProperty('--item-focus', focus)
        item.style.setProperty('--item-distance', index - position)
        item.classList.toggle('is-active', index === active)
      })
      const counter = sequence.querySelector('.scroll-sequence-counter')
      if (counter) counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`
    })
    rotatingObjects.forEach(section => {
      const rect = section.getBoundingClientRect()
      const progress = clamp((innerHeight - rect.top) / (innerHeight + rect.height))
      section.style.setProperty('--rotate-progress', progress)
    })
  }
  const requestUpdate = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(update)
  }
  addEventListener('scroll', requestUpdate, { passive: true })
  addEventListener('resize', requestUpdate)
  update()
}

function appendProjectNavigation(currentNumber) {
  const currentIndex = projectData.findIndex(project => project.route === `/project-0${currentNumber}`)
  if (currentIndex < 0) return
  const previous = projectData[(currentIndex - 1 + projectData.length) % projectData.length]
  const next = projectData[(currentIndex + 1) % projectData.length]
  document.querySelector('main')?.insertAdjacentHTML('beforeend', `<nav class="project-pagination" aria-label="Adjacent projects"><a href="${previous.route}" data-link data-project-link><span>Previous</span><strong>${previous.title}</strong></a><a href="${next.route}" data-link data-project-link><span>Next</span><strong>${next.title}</strong></a></nav>`)
}

function initLoadingIndicator() {
  const indicator = document.querySelector('.loading-indicator')
  const pending = [...document.querySelectorAll('main img')].filter(image => !image.complete)
  if (!indicator || !pending.length) return indicator?.classList.remove('is-visible')
  indicator.classList.add('is-visible')
  Promise.all(pending.map(image => new Promise(resolve => {
    image.addEventListener('load', resolve, { once: true })
    image.addEventListener('error', resolve, { once: true })
  }))).then(() => indicator.classList.remove('is-visible'))
}

function applyLanguage() {
  const text = interfaceText[currentLanguage] || interfaceText.en
  document.documentElement.lang = currentLanguage === 'zh' ? 'zh-Hant' : currentLanguage
  document.querySelectorAll('.menu-links a').forEach((link, index) => { link.textContent = text.nav[index] })
  document.querySelectorAll('.home-nav a span').forEach((label, index) => { label.textContent = text.home[index] })
  const photoHeading = document.querySelector('.photo-intro h1')
  if (photoHeading) {
    photoHeading.setAttribute('aria-label', text.photography)
    const label = photoHeading.querySelector('.heading-label')
    if (label) label.textContent = text.photography
  }
  const title = document.querySelector('.reference-title')
  if (title) {
    const titleText = document.body.dataset.page === 'projects' ? text.nav[1] : document.body.dataset.page === 'about' ? text.about : text.contact
    title.setAttribute('aria-label', titleText)
    const label = title.querySelector('.heading-label')
    if (label) label.textContent = titleText
  }
  document.querySelectorAll('.project-one-back, .project-two-back, .music-project-back, .root-project-back, .packaging-project-back, .termino-project-back').forEach(link => { link.textContent = text.allProjects })
  const scrollLabel = document.querySelector('.hero-scroll-cue span')
  if (scrollLabel) scrollLabel.textContent = text.scroll
  const creativeLabel = document.querySelector('.scrapbook-header h2')
  if (creativeLabel) creativeLabel.textContent = text.creative
  const galleryControl = document.querySelector('button[data-photo-view="gallery"]')
  const contactControl = document.querySelector('button[data-photo-view="contact"]')
  if (galleryControl) galleryControl.textContent = text.gallery
  if (contactControl) contactControl.textContent = text.contactSheet
  const projectGalleryControl = document.querySelector('button[data-project-view="gallery"]')
  const projectIndexControl = document.querySelector('button[data-project-view="index"]')
  if (projectGalleryControl) projectGalleryControl.textContent = text.gallery
  if (projectIndexControl) projectIndexControl.textContent = text.index
  const allFilter = document.querySelector('[data-photo-filter="all"]')
  if (allFilter) allFilter.textContent = text.all
  document.querySelectorAll('.project-pagination a:first-child > span').forEach(label => { label.textContent = text.previous })
  document.querySelectorAll('.project-pagination a:last-child > span').forEach(label => { label.textContent = text.next })
  const backTop = document.querySelector('.back-to-top')
  if (backTop) backTop.textContent = text.backTop
  const loading = document.querySelector('.loading-indicator')
  if (loading) loading.textContent = text.loading
  const viewerPrev = document.querySelector('.image-viewer-prev')
  const viewerNext = document.querySelector('.image-viewer-next')
  if (viewerPrev) viewerPrev.textContent = `← ${text.previous}`
  if (viewerNext) viewerNext.textContent = `${text.next} →`
  const menuButton = document.querySelector('.menu-button')
  if (menuButton) menuButton.setAttribute('aria-label', document.body.classList.contains('menu-open') ? text.closeMenu : text.openMenu)
  const closeButton = document.querySelector('.image-viewer-close')
  if (closeButton) { closeButton.textContent = text.closeViewer; closeButton.setAttribute('aria-label', text.closeViewer) }
  document.querySelectorAll('[data-language]').forEach(button => {
    const active = button.dataset.language === currentLanguage
    button.classList.toggle('is-active', active)
    button.setAttribute('aria-pressed', String(active))
  })
}

function initProjectCarousel() {
  cancelAnimationFrame(carouselFrame)
  clearInterval(carouselTimer)
  const carousel = document.querySelector('.project-index')
  if (!carousel || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (getComputedStyle(carousel).display === 'grid') return
  const originals = [...carousel.children]
  originals.forEach(item => {
    const clone = item.cloneNode(true)
    clone.setAttribute('aria-hidden', 'true')
    clone.querySelector('a')?.setAttribute('tabindex', '-1')
    carousel.appendChild(clone)
  })
  let pausedUntil = 0
  const pauseBriefly = () => { pausedUntil = performance.now() + 1100 }
  carousel.addEventListener('pointerdown', pauseBriefly)
  carousel.addEventListener('touchstart', pauseBriefly, { passive: true })
  carousel.addEventListener('wheel', event => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault()
      carousel.scrollLeft += event.deltaY * 1.8
    }
    pauseBriefly()
  }, { passive: false })
  carouselTimer = setInterval(() => {
    if (performance.now() > pausedUntil) carousel.scrollLeft += .8
    const loopWidth = carousel.scrollWidth / 2
    if (carousel.scrollLeft >= loopWidth) carousel.scrollLeft -= loopWidth
  }, 24)
}

function initProjectReveal() {
  projectRevealObserver?.disconnect()
  const sections = [...document.querySelectorAll('.project-scroll-section')]
  if (!sections.length) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sections.forEach(section => section.classList.add('is-visible'))
    return
  }
  projectRevealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      projectRevealObserver.unobserve(entry.target)
    })
  }, { threshold: .12, rootMargin: '0px 0px -8% 0px' })
  sections.forEach(section => projectRevealObserver.observe(section))
}

function initNameScramble() {
  clearInterval(nameScrambleTimer)
  cancelAnimationFrame(nameScrambleFrame)
  const element = document.querySelector('[data-scramble]')
  if (!element) return
  const target = element.dataset.scramble
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    element.textContent = target
    document.body.classList.add('home-carousel-active')
    return
  }
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&?'
  const scramble = () => {
    const started = performance.now()
    const duration = 920
    const tick = now => {
      const progress = Math.min((now - started) / duration, 1)
      const resolved = Math.floor(progress * target.length)
      element.textContent = [...target].map((character, index) => {
        if (character === '.') return '.'
        if (index < resolved) return character
        return characters[Math.floor(Math.random() * characters.length)]
      }).join('')
      if (progress < 1) nameScrambleFrame = requestAnimationFrame(tick)
      else {
        element.textContent = target
        document.body.classList.add('home-carousel-active')
      }
    }
    nameScrambleFrame = requestAnimationFrame(tick)
  }
  scramble()
}

function bind() {
  const choices = document.querySelectorAll('[data-web]')
  choices.forEach((button,i) => button.onclick = () => {
    choices.forEach((choice,j) => choice.setAttribute('aria-pressed',String(i===j)))
    document.querySelectorAll('.web-study img').forEach((img,j) => img.hidden = i!==j)
  })
  const strip = document.querySelector('.event-strip')
  document.querySelectorAll('.event-study button').forEach((button,i) => button.onclick = () => {
    strip.scrollBy({left:(i ? 1 : -1)*(strip.children[1].offsetLeft-strip.children[0].offsetLeft),behavior:'smooth'})
  })
  document.querySelectorAll('[data-link]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (link.matches('[data-project-link]')) {
      const projectIndex = document.querySelector('.project-index')
      if (projectIndex) sessionStorage.setItem('project-scroll-left', String(projectIndex.scrollLeft))
    }
    event.preventDefault(); history.pushState({}, '', link.getAttribute('href')); closeMenu(); render()
  }))
  document.querySelectorAll('.menu-button').forEach(button => button.addEventListener('click', toggleMenu))
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
    currentLanguage = button.dataset.language
    localStorage.setItem('site-language', currentLanguage)
    applyLanguage()
  }))
  document.querySelectorAll('.scrap a').forEach(link => link.addEventListener('click', event => {
    event.preventDefault()
    viewerPhotos = [{ src: link.getAttribute('href'), alt: link.querySelector('img')?.alt || '', caption: '' }]
    viewerIndex = 0
    openImageViewer(link)
  }))
  const photoLinks = [...document.querySelectorAll('.photo-item a')]
  viewerPhotos = photoLinks.map(link => {
    const filename = link.dataset.photoFile
    return { src: link.getAttribute('href'), alt: link.querySelector('img')?.alt || '', caption: photographyMetadata[filename]?.caption || '', filename }
  })
  photoLinks.forEach((link, index) => link.addEventListener('click', event => {
    event.preventDefault()
    viewerIndex = index
    openImageViewer(link)
  }))
  document.querySelectorAll('button[data-project-view]').forEach(button => button.addEventListener('click', () => {
    const view = button.dataset.projectView
    const page = document.querySelector('.project-index-page')
    if (!page || !['gallery','index'].includes(view)) return
    page.dataset.projectView = view
    document.querySelectorAll('button[data-project-view]').forEach(control => control.setAttribute('aria-pressed', String(control === button)))
  }))
  document.querySelectorAll('button[data-photo-view]').forEach(button => button.addEventListener('click', () => {
    const view = button.dataset.photoView
    document.querySelector('.photo-gallery')?.setAttribute('data-photo-view', view)
    document.querySelectorAll('button[data-photo-view]').forEach(control => control.setAttribute('aria-pressed', String(control === button)))
  }))
  document.querySelectorAll('[data-photo-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.photoFilter
    document.querySelectorAll('.photo-item').forEach(item => { item.hidden = filter !== 'all' && item.dataset.location !== filter })
    document.querySelectorAll('[data-photo-filter]').forEach(control => control.setAttribute('aria-pressed', String(control === button)))
  }))
  const topButton = document.querySelector('.back-to-top')
  if (topButton) {
    const updateTopButton = () => topButton.classList.toggle('is-visible', scrollY > innerHeight * 1.2)
    addEventListener('scroll', updateTopButton, { passive: true })
    updateTopButton()
    topButton.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }))
  }
  document.querySelectorAll('.audio-play').forEach(button => button.addEventListener('click', () => {
    const player = button.closest('.web-player')
    const playing = player.classList.toggle('is-playing')
    button.textContent = playing ? 'Pause' : 'Play'
    button.setAttribute('aria-label', playing ? 'Pause song preview' : 'Play song preview')
  }))
  document.querySelectorAll('[data-slide-direction]').forEach(button => button.addEventListener('click', () => {
    const slideshow = button.closest('.termino-slideshow')
    const slides = [...slideshow.querySelectorAll('.termino-slide')]
    const current = Number(slideshow.dataset.currentSlide || 0)
    const direction = button.dataset.slideDirection === 'next' ? 1 : -1
    const next = (current + direction + slides.length) % slides.length
    slides.forEach((slide, index) => slide.classList.toggle('is-active', index === next))
    slideshow.dataset.currentSlide = next
    slideshow.querySelector('.termino-slideshow-controls b').textContent = String(next + 1).padStart(2, '0')
  }))
  document.querySelectorAll('.message-form').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault()
    const data = new FormData(form)
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nFrom: ${data.get('name')}\nEmail: ${data.get('email')}`)
    location.href = `mailto:doradorawong0412@gmail.com?subject=${subject}&body=${body}`
  }))
}

function openImageViewer(trigger) {
  let viewer = document.querySelector('.image-viewer')
  if (!viewer) {
    viewer = document.createElement('div')
    viewer.className = 'image-viewer'
    viewer.setAttribute('role', 'dialog')
    viewer.setAttribute('aria-modal', 'true')
    viewer.setAttribute('aria-label', 'Image viewer')
    viewer.innerHTML = `<button class="image-viewer-close" type="button" aria-label="Close image viewer">Close</button><figure class="image-viewer-media"><img alt=""><figcaption></figcaption></figure><button class="image-viewer-nav image-viewer-prev" type="button">← Previous</button><button class="image-viewer-nav image-viewer-next" type="button">Next →</button>`
    viewer.addEventListener('click', event => {
      if (event.target === viewer || event.target.closest('.image-viewer-close')) closeImageViewer()
    })
    viewer.querySelector('.image-viewer-prev').addEventListener('click', () => navigateImageViewer(-1))
    viewer.querySelector('.image-viewer-next').addEventListener('click', () => navigateImageViewer(1))
    let touchStartX = 0
    viewer.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX }, { passive: true })
    viewer.addEventListener('touchend', event => {
      const delta = event.changedTouches[0].clientX - touchStartX
      if (Math.abs(delta) > 45 && viewerPhotos.length > 1) navigateImageViewer(delta > 0 ? -1 : 1)
    }, { passive: true })
    document.body.appendChild(viewer)
  }
  viewerReturnFocus = trigger
  updateImageViewer()
  applyLanguage()
  viewer.classList.add('is-open')
  document.body.classList.add('viewer-open')
  viewer.querySelector('.image-viewer-close').focus()
  if (!document.body.dataset.viewerKeyboard) {
    document.body.dataset.viewerKeyboard = 'true'
    document.addEventListener('keydown', event => {
      if (!document.querySelector('.image-viewer.is-open')) return
      if (event.key === 'Escape') closeImageViewer()
      if (event.key === 'ArrowLeft') navigateImageViewer(-1)
      if (event.key === 'ArrowRight') navigateImageViewer(1)
    })
  }
}

function updateImageViewer() {
  const viewer = document.querySelector('.image-viewer')
  const photo = viewerPhotos[viewerIndex]
  if (!viewer || !photo) return
  const image = viewer.querySelector('img')
  image.src = photo.src
  image.alt = photo.alt
  viewer.querySelector('figcaption').textContent = photo.caption
  viewer.classList.toggle('has-navigation', viewerPhotos.length > 1)
}

function navigateImageViewer(direction) {
  if (viewerPhotos.length < 2) return
  viewerIndex = (viewerIndex + direction + viewerPhotos.length) % viewerPhotos.length
  updateImageViewer()
}

function closeImageViewer() {
  document.querySelector('.image-viewer')?.classList.remove('is-open')
  document.body.classList.remove('viewer-open')
  viewerReturnFocus?.focus()
}

function initStory() {
  storyObserver?.disconnect()
  const sections = [...document.querySelectorAll('.story-section')]
  const images = [...document.querySelectorAll('.story-image')]
  if (!sections.length || !images.length) return
  storyObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0]
    if (!visible) return
    const index = Number(visible.target.dataset.story)
    images.forEach((image, i) => image.classList.toggle('is-active', i === index))
  }, { threshold: [0.35, 0.55, 0.75] })
  sections.forEach(section => storyObserver.observe(section))
}

function initCursor() {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const cursor = document.createElement('div')
  cursor.className = 'ink-cursor'
  cursor.setAttribute('aria-hidden', 'true')
  const dots = Array.from({ length: 1 }, (_, i) => {
    const dot = document.createElement('i')
    dot.className = 'cursor-dot'
    dot.style.setProperty('--dot', i)
    dot.style.setProperty('--size', `${12 - i * .7}px`)
    dot.style.opacity = String(1 - i * .1)
    cursor.appendChild(dot)
    return { element: dot, x: -40, y: -40 }
  })
  document.body.appendChild(cursor)
  let targetX = -40
  let targetY = -40
  addEventListener('pointermove', event => {
    targetX = event.clientX
    targetY = event.clientY
    cursor.classList.add('is-visible')
  })
  addEventListener('pointerleave', () => cursor.classList.remove('is-visible'))
  document.addEventListener('pointerover', event => {
    const target = event.target
    cursor.classList.toggle('is-link', Boolean(target.closest('a, button')))
  })
  const animate = () => {
    let leaderX = targetX
    let leaderY = targetY
    dots.forEach((dot, index) => {
      const ease = index === 0 ? .34 : .25
      dot.x += (leaderX - dot.x) * ease
      dot.y += (leaderY - dot.y) * ease
      dot.element.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%)`
      leaderX = dot.x
      leaderY = dot.y
    })
    requestAnimationFrame(animate)
  }
  animate()
}
function toggleMenu() { const menu = document.querySelector('.menu'); menu.classList.contains('open') ? closeMenu() : openMenu() }
function openMenu() { const menu = document.querySelector('.menu'); const button = document.querySelector('.menu-button'); menu.classList.add('open'); menu.setAttribute('aria-hidden','false'); button?.setAttribute('aria-expanded','true'); document.body.classList.add('menu-open'); applyLanguage() }
function closeMenu() { const menu = document.querySelector('.menu'); const button = document.querySelector('.menu-button'); if (!menu) return; menu.classList.remove('open'); menu.setAttribute('aria-hidden','true'); button?.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open'); applyLanguage() }
window.addEventListener('popstate', render)
window.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu() })
document.addEventListener('pointerdown', event => {
  const menu = document.querySelector('.menu')
  const button = document.querySelector('.menu-button')
  if (!menu?.classList.contains('open')) return
  if (menu.contains(event.target) || button?.contains(event.target)) return
  closeMenu()
})
render()
initCursor()
