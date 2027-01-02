<script setup lang="ts">
import logo from '~/assets/logo.svg?raw'

const version = '1.7.2'
const gh = 'https://github.com/aksharahegde/photopus'
const download = `${gh}/releases/latest`
const title = 'Photopus: the Snapseed alternative for the Mac'
const description = 'A free, open-source photo editor for the Mac. One-click Auto knows the scene and learns your taste. Describe an edit in words. Presets, Dehaze, local edits, RAW and HDR, and nothing leaves your Mac.'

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

// Images are built by scripts/images.mjs as /img/v4/<name>-<width>.(avif|webp).
const heroSet = (ext: string) => [480, 720, 960, 1392].map((w) => `/img/v4/hero-${w}.${ext} ${w}w`).join(', ')
const heroSizes = '(max-width: 560px) calc(100vw - 32px), 475px'
useHead({
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Photopus', description, url: 'https://photopus.akshara.dev/',
    applicationCategory: 'MultimediaApplication', operatingSystem: 'macOS 27 or newer', softwareVersion: version, downloadUrl: download,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
  }) }],
  link: [{ rel: 'preload', as: 'image', type: 'image/avif', imagesrcset: heroSet('avif'), imagesizes: heroSizes, fetchpriority: 'high' }],
})

const tiles = [
  { name: 'tile-local', alt: "Only the sky selected, behind a houseboat", grey: 'Local edits.', black: 'Sky, trees or ground.' },
  { name: 'tile-blur', alt: 'The water and horizon blurred around a houseboat', grey: 'Lens Blur.', black: 'Background gone.' },
  { name: 'tile-mono', alt: 'The houseboat in black and white', grey: 'Black & White.', black: 'Colour, off.' },
]

const pair = [
  { name: 'auto-before', alt: 'A houseboat on a lake, as the camera took it', caption: 'Before' },
  { name: 'auto-after', alt: 'The same photo after Auto, with a deeper sky and richer water', caption: 'After one click on Auto' },
]

const scenes = [
  ['Snow', 'Stays bright and white.'],
  ['Night', 'Stays dark, and the colour speckles go.'],
  ['Food', 'Gets a little warmer.'],
  ['Sunset', 'Is never cooled down.'],
  ['Faces', 'Lifted out of shadow. Left alone in even light, whatever the skin tone.'],
  ['Colour casts', 'The blue of shade and the orange of bulbs go. When Auto is not sure, it leaves the colour alone.'],
  ['Tilted horizons', 'Straightened, but only when it is sure. Auto never crops.'],
  ['Haze', 'Cleared when the far hills are hazier than the near ones. Fog that covers everything is left alone.'],
  ['Too much?', 'The Amount slider sets how strong its edit is, from none to all of it.'],
]

const nav = [
  ['Auto', '#auto'], ['Features', '#features'], ['Install Help', '#install'], ['Build It', `${gh}#build-it`], ['Changelog', `${gh}/blob/main/CHANGELOG.md`],
  ['Source Code', gh], ['Privacy', '#privacy'], ['Support', `${gh}/issues`],
]

const features = [
  { name: 'feat-light', w: 290, h: 265, alt: 'The Light sliders in the inspector', grey: 'Light.', black: 'Fix it in six sliders.', text: 'Exposure, contrast, highlights, shadows, whites and blacks. On the whole photo, or only the subject, sky, water, plants, buildings or ground, with edges that meet exactly.' },
  { name: 'feat-colour', w: 290, h: 190, alt: 'The Colour sliders in the inspector', grey: 'Colour.', black: 'Warm it, cool it, wheel it.', text: 'Temperature, tint, saturation and vibrance, plus colour wheels for shadows, midtones and highlights.' },
  { name: 'feat-presets', w: 275, h: 362, alt: 'The Presets grid, each look shown on the houseboat photo, with Teal & Orange picked', grey: 'Presets.', black: '21 looks, shown on your photo.', text: 'Vivid, Dramatic, Teal & Orange, Warm Film, Moody, Noir and more. Rest the pointer on one to see it on your photo first. An Amount slider sets how strong. A preset only moves sliders, so you can change anything after, and save your own.' },
  { name: 'feat-effects', w: 300, h: 453, alt: 'The Effects tab with Lens Blur and Black & White', grey: 'Black & White.', black: 'Five ways to go grey.', text: 'From clean to noir to sepia, with a red, green and blue mix to adjust. Add a vignette that stays centred after you crop.' },
  { name: 'feat-crop', w: 300, h: 480, alt: 'The Crop tab with Straighten and Aspect', grey: 'Crop.', black: 'Level the horizon for you.', text: 'Square to 16:9, or any shape. Auto Crop straightens a tilted horizon and suggests a crop by the rule of thirds.' },
  { name: 'feat-dehaze', w: 290, h: 190, alt: 'The Detail sliders in the inspector, with Dehaze at +35', grey: 'Dehaze.', black: 'Bring the far hills back.', text: 'Clears the haze from a distant ridge, a city in smog or a misty shore. Below zero it adds haze by distance: the far hills fade, the near water stays clear.' },
  { name: 'feat-shoot', w: 280, h: 417, alt: 'Pasted edits in the inspector: Sky and Water in the list, with the Light sliders set', grey: 'Whole shoot.', black: 'Edit one, paste the rest.', text: 'Copy a look, local edits included, and paste it on the next photo. Subject and Sky are found again on each one. Step through a folder with ⌘[ and ⌘].' },
  { name: 'feat-histogram', w: 290, h: 122, alt: 'The histogram at the top of the inspector, with its highlight clipping triangle lit', grey: 'Histogram.', black: "See what's clipped.", text: 'It follows your edits. Show Clipping paints pure black in blue and pure white in red, right on the photo.' },
  { name: 'feat-compare', wide: true, w: 876, h: 560, alt: 'A houseboat photo split by a divider, the original on the left and the edited photo on the right', grey: 'Before & After.', black: 'Drag to compare.', text: 'Your original on one side, your edits on the other, with a divider you move.' },
].map((f, i, all) => ({ ...f, flip: !!f.name && !f.wide && all.slice(0, i).filter((g) => g.name).length % 2 === 1 }))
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
        <img :srcset="heroSet('webp')" :sizes="heroSizes" src="/img/v4/hero-960.webp" alt="The Photopus window after Auto, with its Sky, Water and Land edits on a photo of a houseboat" width="1392" height="912" fetchpriority="high">
      </picture>
      <p class="hero-cap"><span class="g">Photopus.</span><br>The Snapseed alternative for the Mac.<br>Its Auto learns your taste.</p>
      <div class="cta">
        <a class="get" :href="download">Download for Mac</a>
        <a class="os9" :href="gh">View on GitHub</a>
      </div>
      <p class="cta-note">Free &middot; Version {{ version }} &middot; Apple Silicon &middot; macOS 27 or newer</p>
    </header>

    <p class="tri"><span aria-hidden="true">&#9654;</span> <a :href="`${gh}/blob/main/CHANGELOG.md`">What's new in Photopus {{ version }}.</a></p>
    <nav class="nav" aria-label="Site">
      <a class="store" :href="download">Download<br>Photopus</a>
      <div class="links">
        <a v-for="[label, href] in nav" :key="label" :href="href">{{ label }}</a>
      </div>
      <a class="logo" :href="gh" aria-label="Photopus on GitHub"><img src="/octopus.svg" alt="" width="40" height="40" loading="lazy"></a>
    </nav>

    <p class="sublinks">
      <a :href="`${gh}/blob/main/CHANGELOG.md`">Release Notes</a> |
      <a :href="`${gh}#what-it-needs`">Requirements</a>
      <a :href="gh">Source</a>
      <a :href="`${gh}/blob/main/LICENSE`">License</a>
    </p>

    <main>
      <h2 id="auto" class="section-head"><span class="g">Auto.</span> It knows the scene.<br>It learns your taste.</h2>
      <p class="lead">One click looks at your photo and makes the edits it needs. They are ordinary edits, so change any of them, or undo them all at once.</p>
      <div class="pair">
        <figure v-for="p in pair" :key="p.name">
          <picture>
            <source type="image/avif" :srcset="`/img/v4/${p.name}-300.avif 300w, /img/v4/${p.name}-600.avif 600w`" sizes="(max-width: 560px) calc(100vw - 32px), 300px">
            <img :srcset="`/img/v4/${p.name}-300.webp 300w, /img/v4/${p.name}-600.webp 600w`" sizes="(max-width: 560px) calc(100vw - 32px), 300px" :src="`/img/v4/${p.name}-600.webp`" :alt="p.alt" width="600" height="426" loading="lazy" decoding="async">
          </picture>
          <figcaption>{{ p.caption }}</figcaption>
        </figure>
      </div>
      <section class="feat">
        <picture>
          <source type="image/avif" srcset="/img/v4/tile-auto-280.avif">
          <img src="/img/v4/tile-auto-280.webp" alt="Auto's Amount slider and its Sky, Water and Land edits" width="280" height="210" loading="lazy" decoding="async">
        </picture>
        <div>
          <h3><span class="g">Learns your taste.</span> Edit your way. It follows.</h3>
          <p>Keep making its edits brighter or warmer, and Auto starts doing that on similar photos. What it learns stays on your Mac. Turn it off or make it forget in the Image menu.</p>
        </div>
      </section>
      <section class="feat text">
        <div>
          <h3><span class="g">Describe an Edit.</span> Say it. Photopus does it.</h3>
          <p>Press &#8984;K and type &ldquo;make the sky bluer and the trees greener&rdquo; or &ldquo;darken the background a lot&rdquo;. You get ordinary sliders and Sky, Plants or Background edits, in one undo step. Apple Intelligence runs it on your Mac and reads only your words, never the photo.</p>
        </div>
        <picture>
          <source type="image/avif" srcset="/img/v4/feat-describe-608.avif">
          <img src="/img/v4/feat-describe-608.webp" alt="The Describe an Edit field over a houseboat photo, with “make the sky bluer and the trees greener” typed in" width="608" height="400" loading="lazy" decoding="async">
        </picture>
      </section>
      <section class="scenes">
        <h3><span class="g">Knows the scene.</span> Snow isn't a mistake. Neither is night.</h3>
        <dl>
          <div v-for="[name, text] in scenes" :key="name"><dt>{{ name }}</dt><dd>{{ text }}</dd></div>
        </dl>
      </section>

    <ul class="tiles">
      <li v-for="t in tiles" :key="t.name" class="tile">
        <picture>
          <source type="image/avif" :srcset="`/img/v4/${t.name}-280.avif`">
          <img :src="`/img/v4/${t.name}-280.webp`" :alt="t.alt" width="280" height="210">
        </picture>
        <p><span class="g">{{ t.grey }}</span> {{ t.black }}</p>
      </li>
    </ul>

      <h2 id="features" class="section-head"><span class="g">And the rest.</span> Everything else a photo needs.</h2>
      <section v-for="f in features" :key="f.grey" class="feat" :class="{ flip: f.flip, text: !f.name || f.wide }">
        <picture v-if="f.name">
          <source type="image/avif" :srcset="`/img/v4/${f.name}-${f.w}.avif`">
          <img :src="`/img/v4/${f.name}-${f.w}.webp`" :alt="f.alt" :width="f.w" :height="f.h" loading="lazy" decoding="async">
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
      <p>Needs a Mac with Apple Silicon and macOS 27 or newer. Describe an Edit also needs Apple Intelligence turned on. macOS asks because the app is not notarised. You only do this once per version.</p>

      <p id="privacy" class="privacy"><span class="g">No account.</span> Nothing leaves your Mac.</p>
      <p class="privacy-sub">Your original photo is never touched. Edits are small files in your Library, and you can change them any time. Describe an Edit runs on your Mac and reads only your words.</p>
    </main>

    <footer>
      Copyright &copy; 2027 Akshara Hegde. Free and open source under the MIT License.<br>
      Not affiliated with Apple or Google.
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
h2,h3,.tile p{text-wrap:balance}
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

/* tiles */
.tiles{display:grid;grid-template-columns:repeat(3,1fr);margin:40px 0 0;padding:0;list-style:none}
.tile{padding:12px 10px 4px;text-align:center;border-left:1px solid #ccc}
.tile:first-child{border-left:0}
.tile img{margin:0 auto 10px;aspect-ratio:4/3;object-fit:cover;width:100%}
.tile .g{color:#767676} /* 18px is below the large-text size, so it needs 4.5:1 */
.tile p{font-family:var(--serif);letter-spacing:-.03em;font-size:18px;line-height:1.05}

/* nav */
.nav{display:grid;grid-template-columns:86px 1fr 72px;background:#000;margin-top:16px;border:1px solid #000}
.nav a,.nav a:visited{color:#fff;text-decoration:none}
.nav a:hover,.nav a:focus-visible{background:#333;outline:none}
.nav .store{font:16px/1 var(--serif);padding:6px 8px;letter-spacing:-.02em}
.nav .links{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#fff;border-inline:1px solid #fff}
.nav .links a{min-height:24px;background:#000;font-weight:bold;text-align:center;padding:3px 2px;display:flex;align-items:center;justify-content:center}
.nav .links a:hover,.nav .links a:focus-visible{background:#333}
.nav .logo{display:flex;align-items:center;justify-content:center}

/* buttons */
.cta{display:flex;align-items:center;flex-wrap:wrap;gap:14px;margin-top:16px}
.get,.get:visited{font:28px/1 var(--serif);letter-spacing:-.02em;color:#fff;background:#000;border:1px solid #000;border-radius:8px;padding:11px 28px 14px;box-shadow:inset 1px 1px #777,inset -1px -1px #333;outline:2px solid #000;outline-offset:2px;text-decoration:none}
.get:hover{background:#333}
.get:active{background:#555}
.get:focus-visible{outline:3px solid var(--link)}
.cta-note{color:var(--small-grey);margin-top:10px}
.os9,.os9:visited{font:12px var(--sans);color:#000;background:#ddd;border:1px solid #000;border-radius:5px;padding:3px 18px;box-shadow:inset 1px 1px #fff,inset -1px -1px #999;text-decoration:none}
.os9:active{background:#bbb;box-shadow:inset 1px 1px #888}
.sublinks{margin-top:12px;text-align:center;font-size:12px}
.sublinks a{margin:0 4px}

/* below the fold */
.section-head{font:400 38px/1 var(--serif);letter-spacing:-.015em;margin:56px 0 0;padding-bottom:6px;border-bottom:1px solid var(--rule)}
.feat{display:grid;grid-template-columns:200px 1fr;gap:20px;align-items:center;padding:18px 0;border-bottom:1px solid #ddd}
.feat.flip{grid-template-columns:1fr 200px}
.feat.text{grid-template-columns:1fr}
.feat.flip picture,.feat.text picture{order:2}
.feat img{width:200px;max-height:300px;object-fit:cover;object-position:top}
.feat.text img{width:100%;max-height:none}
.feat h3{font:400 26px/1.05 var(--serif);letter-spacing:-.03em;margin:0 0 6px}
.feat p{max-width:34em}
.lead{font-size:13px;margin:12px 0 16px;max-width:44em}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pair figure{margin:0}
.pair img{width:100%}
.pair figcaption{color:var(--small-grey);margin-top:4px}
.scenes{padding:18px 0 0}
.scenes h3{font:400 26px/1.05 var(--serif);letter-spacing:-.03em;margin:0 0 12px}
.scenes dl{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 16px;margin:0}
.scenes dt{font-weight:bold}
.scenes dd{margin:0}
.install{padding-left:18px;margin:14px 0 8px}
.install li{margin:0 0 6px}
.privacy{font:400 34px/1.05 var(--serif);letter-spacing:-.03em;text-align:center;margin:48px 0 6px}
.privacy-sub{text-align:center;margin:0 auto;max-width:36em}
footer{margin-top:44px;border-top:1px solid var(--rule);padding-top:8px;color:var(--small-grey);font-size:10px;text-align:center}

/* the display face; listed by name so @nuxt/fonts self-hosts it */
.wordmark,.hero-cap,.get,.tile p,.nav .store,.section-head,.feat h3,.scenes h3,.privacy{font-family:"EB Garamond",Garamond,serif}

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
  .get{width:100%;text-align:center}
  .sublinks a{display:inline-block;padding:6px 2px}
  .section-head{font-size:32px}
  .feat,.feat.flip{grid-template-columns:1fr;gap:12px}
  .feat.flip picture{order:0}
  .feat img{width:100%;max-width:280px}
  .feat.text img{max-width:100%}
  .pair{grid-template-columns:1fr}
  .scenes dl{grid-template-columns:1fr 1fr}
  .privacy{font-size:28px}
}
</style>
