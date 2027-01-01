<script setup lang="ts">
import logo from '~/assets/logo.svg?raw'

const gh = 'https://github.com/aksharahegde/photopus'
const download = `${gh}/releases/latest`
const title = 'Photopus: the Snapseed alternative for the Mac'
const description = 'A free, open-source photo editor for the Mac. Local edits, RAW and HDR, no account, and nothing leaves your Mac.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: 'https://photopus.akshara.dev/',
  ogImage: 'https://photopus.akshara.dev/og.jpg?v=2',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
  themeColor: '#ffffff',
})

// Images are built by scripts/images.mjs as /img/<name>-<width>.(avif|webp).
const heroSet = (ext: string) => [480, 720, 960, 1392].map((w) => `/img/hero-${w}.${ext} ${w}w`).join(', ')
const heroSizes = '(max-width: 560px) calc(100vw - 32px), 475px'
useHead({
  link: [{ rel: 'preload', as: 'image', type: 'image/avif', imagesrcset: heroSet('avif'), imagesizes: heroSizes, fetchpriority: 'high' }],
})

const tiles = [
  { name: 'tile-auto', alt: "Auto's edits listed in the inspector", grey: 'Auto.', black: 'One click, done.' },
  { name: 'tile-local', alt: "A fox's face brightened on its own", grey: 'Local edits.', black: 'Just the face.' },
  { name: 'tile-blur', alt: 'The background blurred behind the fox', grey: 'Lens Blur.', black: 'Background gone.' },
]

const nav = [
  ['Features', '#features'], ['Install Help', '#install'], ['Build It', `${gh}#build-it`], ['Changelog', `${gh}/blob/main/CHANGELOG.md`],
  ['Source Code', gh], ['Privacy', '#privacy'], ['Keys', `${gh}#keys-worth-knowing`], ['Support', `${gh}/issues`],
]

const features = [
  { name: 'feat-light', w: 290, h: 265, alt: 'The Light sliders in the inspector', grey: 'Light.', black: 'Fix it in six sliders.', text: 'Exposure, contrast, highlights, shadows, whites and blacks. On the whole photo, or only the part you picked.' },
  { name: 'feat-colour', w: 290, h: 190, alt: 'The Colour sliders in the inspector', grey: 'Colour.', black: 'Warm it, cool it, wheel it.', text: 'Temperature, tint, saturation and vibrance, plus colour wheels for shadows, midtones and highlights.' },
  { name: 'feat-effects', w: 300, h: 620, alt: 'The Effects tab with Lens Blur and Black & White', grey: 'Black & White.', black: 'Five ways to go grey.', text: 'From clean to noir to sepia, with a red, green and blue mix to adjust. Add a vignette that stays centred after you crop.' },
  { name: 'feat-crop', w: 300, h: 480, alt: 'The Crop tab with Straighten and Aspect', grey: 'Crop.', black: 'Level the horizon for you.', text: 'Square to 16:9, or any shape. Auto straightens a tilted horizon and suggests a crop by the rule of thirds.' },
]
</script>

<template>
  <div class="page">
    <header>
      <div class="brand">
        <span class="brand-icon" v-html="logo" />
        <h1 class="wordmark">Photopus</h1>
      </div>
      <picture class="hero-img">
        <source type="image/avif" :srcset="heroSet('avif')" :sizes="heroSizes">
        <img :srcset="heroSet('webp')" :sizes="heroSizes" src="/img/hero-960.webp" alt="The Photopus window editing a photo of a fox" width="1392" height="912" fetchpriority="high">
      </picture>
      <p class="hero-cap"><span class="g">Photopus.</span><br>The Snapseed alternative for the Mac.</p>
    </header>

    <p class="tri"><span aria-hidden="true">&#9654;</span> <a :href="`${gh}/blob/main/CHANGELOG.md`">What's new in Photopus 1.1.</a></p>
    <p class="dateline">Version 1.1 &middot; Free &middot; Apple Silicon &middot; macOS 27</p>
    <p class="news"><b>New in 1.1:</b> Auto learns from how you change its edits. <a :href="`${gh}/blob/main/CHANGELOG.md`">Read the changelog</a></p>

    <ul class="tiles">
      <li v-for="t in tiles" :key="t.name" class="tile">
        <picture>
          <source type="image/avif" :srcset="`/img/${t.name}-280.avif`">
          <img :src="`/img/${t.name}-280.webp`" :alt="t.alt" width="280" height="210">
        </picture>
        <p><span class="g">{{ t.grey }}</span> {{ t.black }}</p>
      </li>
    </ul>

    <nav class="nav" aria-label="Site">
      <a class="store" :href="download">Download<br>Photopus</a>
      <div class="links">
        <a v-for="[label, href] in nav" :key="label" :href="href">{{ label }}</a>
      </div>
      <a class="logo" :href="gh" aria-label="Photopus on GitHub"><img src="/octopus.svg" alt="" width="40" height="40" loading="lazy"></a>
    </nav>

    <div class="btns">
      <a class="os9 default" :href="download">Download DMG</a>
      <a class="os9" :href="gh">View on GitHub</a>
    </div>
    <p class="sublinks">
      <a :href="`${gh}/blob/main/CHANGELOG.md`">Release Notes</a> |
      <a :href="`${gh}#what-it-needs`">Requirements</a>
      <a :href="gh">Source</a>
      <a :href="`${gh}/blob/main/LICENSE`">License</a>
    </p>

    <main>
      <h2 id="features" class="section-head"><span class="g">What it does.</span> Everything a photo needs.</h2>
      <section v-for="(f, i) in features" :key="f.name" class="feat" :class="{ flip: i % 2 }">
        <picture>
          <source type="image/avif" :srcset="`/img/${f.name}-${f.w}.avif`">
          <img :src="`/img/${f.name}-${f.w}.webp`" :alt="f.alt" :width="f.w" :height="f.h" loading="lazy" decoding="async">
        </picture>
        <div>
          <h3><span class="g">{{ f.grey }}</span> {{ f.black }}</h3>
          <p>{{ f.text }}</p>
        </div>
      </section>

      <h2 id="install" class="section-head"><span class="g">Install.</span> Three steps, once.</h2>
      <ol class="install">
        <li>Download the DMG, open it, and drag Photopus to Applications.</li>
        <li>Open Photopus. macOS says it cannot verify the app. Click <b>Done</b>.</li>
        <li>Go to System Settings &gt; Privacy &amp; Security, click <b>Open Anyway</b> and enter your password.</li>
      </ol>
      <p>Needs a Mac with Apple Silicon and macOS 27 or newer. macOS asks because the app is not notarised. You only do this once per version.</p>

      <p id="privacy" class="privacy"><span class="g">No account.</span> Nothing leaves your Mac.</p>
      <p class="privacy-sub">Your original photo is never touched. Edits are small files in your Library, and you can change them any time.</p>
    </main>

    <footer>
      Copyright &copy; 2027 Akshara Hegde. Free and open source under the MIT License.<br>
      Photo: Alaska Region U.S. Fish &amp; Wildlife Service, public domain. Not affiliated with Apple or Google.
    </footer>
  </div>
</template>

<style>
:root{--ink:#000;--grey:#888;--small-grey:#666;--link:#00c;--visited:#551a8b;--rule:#999;--paper:#fff;--serif:"EB Garamond",Garamond,serif;--sans:Verdana,Geneva,sans-serif}
*{box-sizing:border-box}
html{background:var(--paper);-webkit-text-size-adjust:100%;scroll-behavior:smooth}
[id]{scroll-margin-top:16px}
body{margin:0;background:var(--paper);color:var(--ink);font:11px/1.5 var(--sans)}
.page{max-width:640px;margin:0 auto;padding:24px 16px 40px}
a{color:var(--link)}
a:visited{color:var(--visited)}
a:focus-visible{outline:2px solid var(--link);outline-offset:2px}
img{display:block;max-width:100%;height:auto}
picture{display:block}
p{margin:0}
.g{color:var(--grey)}

/* hero */
.brand{display:flex;align-items:center;gap:clamp(10px,2.5vw,18px)}
.brand-icon{width:clamp(44px,12vw,96px);flex:none}
.brand-icon svg{display:block;width:100%;height:auto;overflow:visible}
.wordmark{font:400 clamp(60px,16vw,112px)/.85 var(--serif);letter-spacing:-.045em;margin:0}
.hero-img{width:78%;margin:10px -12px 0 auto}
.hero-cap{font-family:var(--serif);letter-spacing:-.03em;font-size:clamp(26px,5.4vw,34px);line-height:1.02;margin-top:-4px}
.hero-cap .g{font-size:1.1em}
.tri{margin-top:22px}
.tri a,.tri span{color:#036;text-decoration:none}
.tri span{font-size:9px}
.dateline{text-align:right;color:var(--small-grey);margin:14px 0 4px}
.news{border:1px solid var(--rule);padding:5px 8px}

/* tiles */
.tiles{display:grid;grid-template-columns:repeat(3,1fr);margin:6px 0 0;padding:0;list-style:none}
.tile{padding:12px 10px 4px;text-align:center;border-left:1px solid #ccc}
.tile:first-child{border-left:0}
.tile img{margin:0 auto 10px;aspect-ratio:4/3;object-fit:cover;width:100%}
.tile .g{color:#767676} /* 18px is below the large-text size, so it needs 4.5:1 */
.tile p{font-family:var(--serif);letter-spacing:-.03em;font-size:18px;line-height:1.05}

/* nav */
.nav{display:grid;grid-template-columns:86px 1fr 72px;background:#000;margin-top:6px;border:1px solid #000}
.nav a,.nav a:visited{color:#fff;text-decoration:none}
.nav a:hover,.nav a:focus-visible{background:#333;outline:none}
.nav .store{font:16px/1 var(--serif);padding:6px 8px;letter-spacing:-.02em}
.nav .links{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#fff;border-inline:1px solid #fff}
.nav .links a{background:#000;font-weight:bold;text-align:center;padding:3px 2px;display:flex;align-items:center;justify-content:center}
.nav .links a:hover,.nav .links a:focus-visible{background:#333}
.nav .logo{display:flex;align-items:center;justify-content:center}

/* buttons */
.btns{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:16px 0 6px}
.os9,.os9:visited{font:12px var(--sans);color:#000;background:#ddd;border:1px solid #000;border-radius:5px;padding:3px 18px;box-shadow:inset 1px 1px #fff,inset -1px -1px #999;text-decoration:none}
.os9:active{background:#bbb;box-shadow:inset 1px 1px #888}
.os9.default{outline:2px solid #000;outline-offset:1px}
.sublinks{text-align:center;font-size:12px}
.sublinks a{margin:0 4px}

/* below the fold */
.section-head{font:400 38px/1 var(--serif);letter-spacing:-.015em;margin:56px 0 0;padding-bottom:6px;border-bottom:1px solid var(--rule)}
.feat{display:grid;grid-template-columns:200px 1fr;gap:20px;align-items:center;padding:18px 0;border-bottom:1px solid #ddd}
.feat.flip{grid-template-columns:1fr 200px}
.feat.flip picture{order:2}
.feat img{width:200px;max-height:300px;object-fit:cover;object-position:top}
.feat h3{font:400 26px/1.05 var(--serif);letter-spacing:-.03em;margin:0 0 6px}
.feat p{max-width:34em}
.install{padding-left:18px;margin:14px 0 8px}
.install li{margin:0 0 6px}
.privacy{font:400 34px/1.05 var(--serif);letter-spacing:-.03em;text-align:center;margin:48px 0 6px}
.privacy-sub{text-align:center;margin:0 auto;max-width:36em}
footer{margin-top:44px;border-top:1px solid var(--rule);padding-top:8px;color:var(--small-grey);font-size:10px;text-align:center}

/* the display face; listed by name so @nuxt/fonts self-hosts it */
.wordmark,.hero-cap,.tile p,.nav .store,.section-head,.feat h3,.privacy{font-family:"EB Garamond",Garamond,serif}

/* motion: CSS only, no JS */
@media (prefers-reduced-motion:no-preference){
  /* logo: tile pops in, body rises, iris spins open, then the name wipes in */
  .logo-bg,.logo-body,.logo-iris{transform-box:fill-box;transform-origin:center}
  .logo-bg{animation:logo-pop .5s cubic-bezier(.34,1.56,.64,1) both}
  .logo-body{animation:logo-rise .5s .2s cubic-bezier(.2,.8,.2,1) both}
  .logo-iris{animation:logo-iris .8s .45s cubic-bezier(.2,.8,.2,1) both}
  .wordmark{animation:wipe .9s .35s cubic-bezier(.65,0,.35,1) both}
  @keyframes logo-pop{from{opacity:0;transform:scale(.4)}}
  @keyframes logo-rise{from{opacity:0;transform:translateY(12%)}}
  @keyframes logo-iris{from{opacity:0;transform:rotate(-240deg) scale(.2)}}
  @keyframes wipe{from{clip-path:inset(-40% 100% -40% -5%)}to{clip-path:inset(-40% -5% -40% -5%)}}

  /* grey phrases fade in as they scroll into view (scroll-driven animations; static where unsupported) */
  @supports (animation-timeline:view()){
    .g{animation:fade-in linear both;animation-timeline:view();animation-range:entry 0% cover 35%}
    @keyframes fade-in{from{opacity:0;filter:blur(3px)}}
  }
}

/* phones */
@media (max-width:560px){
  body{font-size:12px}
  .hero-img{width:100%;margin:10px 0 0}
  .tiles{grid-template-columns:1fr}
  .tile{border-left:0;border-top:1px solid #ccc;padding:14px 0 10px}
  .tile:first-child{border-top:0}
  .tile img{max-width:280px}
  .nav{grid-template-columns:1fr 56px}
  .nav .store{padding:10px}
  .nav .links{grid-column:1/-1;grid-row:2;grid-template-columns:repeat(2,1fr);border:0;border-top:1px solid #fff}
  .nav .links a{padding:10px 2px}
  .os9{padding:8px 18px;font-size:13px}
  .sublinks a{display:inline-block;padding:6px 2px}
  .section-head{font-size:32px}
  .feat,.feat.flip{grid-template-columns:1fr;gap:12px}
  .feat.flip picture{order:0}
  .feat img{width:100%;max-width:280px}
  .privacy{font-size:28px}
}
</style>
