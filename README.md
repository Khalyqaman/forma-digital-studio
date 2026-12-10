# FORMA — digital-студия

The FORMA digital-studio website, built with React, Vite, Tailwind CSS, GSAP and Lenis.

## Local development and deployment

```sh
npm install
npm run dev
npm run lint
npm run build
```

The production site is written to `dist/`. Netlify build settings and the SPA fallback are configured in `netlify.toml`. During a Netlify build, its deployment URL is inserted into the canonical and Open Graph URL.

The contact form opens WhatsApp with the submitted details and does not store enquiries on a server. Contact details are centralized in `src/components/SiteSections.jsx`; the Open Graph image is configured in `index.html`.


## JavaScript and JSX

The site currently uses JavaScript and JSX.

## Optional TypeScript setup

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
