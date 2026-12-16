# Hemanta Pathak’s portfolio

A single-page React portfolio built with Vite, Tailwind CSS, Framer Motion and React Three Fiber. The site includes work history, project previews, a downloadable résumé and optional EmailJS messaging.

## Local development

Use Node.js 26.x to match the runtime specified in `package.json` for Vercel deployments.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually http://localhost:5173. The site works without an environment file.

## Contact and sharing

Copy `.env.example` to `.env.local` for local configuration. Set the same values in the hosting provider before building for deployment. All `VITE_` values are public.

- Set `VITE_SITE_URL` to the published origin, including `https://`, for an absolute social preview image URL.
- Set `VITE_APP_EMAILJS_SERVICE_ID`, `VITE_APP_EMAILJS_TEMPLATE_ID` and `VITE_APP_EMAILJS_PUBLIC_KEY` to enable the contact form. If any value is missing, the contact section offers LinkedIn and GitHub links.
- Set the recipient to a fixed address in the EmailJS template. Use `{{reply_to}}` for replies. Available message fields are `{{from_name}}`, `{{from_email}}`, `{{to_name}}` and `{{message}}`. Templates using `{{to_email}}` must be updated before enabling delivery.

## Verification and deployment

```sh
npx playwright install chromium
npm run check
```

With Google Chrome already installed, run `PLAYWRIGHT_CHANNEL=chrome npm run check` to use it. The check runs ESLint, builds the site and runs Playwright tests. The tests use separate builds with dummy settings, serve them on loopback and intercept email requests. They never send email.

Run `npm run build` to produce `dist/`, then `npm run preview` to check it locally. Deploy the contents of `dist/` at the origin root.

## Content and assets

- Edit `src/constants/index.js` for roles, skills, project descriptions and profile links. Projects without a working `demo` URL link to their local screenshot.
- Replace `public/Hemanta-Pathak-Resume.pdf` when the résumé changes. The PDF and `public/portfolio-preview.png` are static assets.
- Desktop scenes load in view on screens at least 768 pixels wide with a fine pointer. Smaller screens, coarse pointers, reduced motion, data saver and WebGL failures use static previews.
- The desktop and planet models use quantized geometry and WebP textures packaged in GLB files. Their previews were rendered from those files. See the [desktop credit](public/desktop_pc/license.txt) and [planet credit](public/planet/license.txt) for authors and licenses.
- Poppins is served locally through Fontsource under the [SIL Open Font License](public/poppins-license.txt).
