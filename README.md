# photopus-site

The landing page for [Photopus](https://github.com/aksharahegde/photopus), live at **https://photopus.akshara.dev**.

It borrows the look of late-90s Mac web pages and is built for speed: Nuxt prerenders one static page with no JavaScript, the CSS is inlined, and images are converted to AVIF and WebP at build time. Cloudflare serves it from the edge.

<img src="images/lighthouse.png" width="365" alt="Lighthouse scores for photopus.akshara.dev: 100 for performance, accessibility, best practices and SEO">

```sh
npm install
npm run dev      # http://localhost:3000
npm run check    # build, then fail if the page ships JS or goes over 14 KB brotli
npm run deploy   # check, then deploy to Cloudflare (needs `npx wrangler login` once)
```

Screenshots live in `images/`; the build converts them into `public/img/`. See [PLAN.md](PLAN.md) for the design system.
