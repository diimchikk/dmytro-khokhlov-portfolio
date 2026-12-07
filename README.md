# Dmytro Khokhlov — Engineering Portfolio

A bilingual (English/Ukrainian), responsive portfolio for selected backend and full-stack engineering work. The site includes searchable project case studies, light/dark themes, and a downloadable one-page CV.

## Run locally

```sh
npm ci
npm run dev
```

## Verify and build

```sh
npm test
npm run e2e
npm run build
npm run cv:pdf
```

The public CV is generated from `public/cv.html` with `npm run cv:pdf`. The source CV is not included in this repository. The public copy intentionally leaves out a personal phone number.

## Publish

Pushes to `main` build the site and deploy it to GitHub Pages using the workflow in `.github/workflows/pages.yml`. The build sets the repository subpath as Vite's base URL so the site and CV PDF work on project Pages.

Live site: [Dmytro Khokhlov — Engineering Portfolio](https://diimchikk.github.io/dmytro-khokhlov-portfolio/)

If needed, you can also start the Pages workflow manually from the repository's Actions tab.

## Experience attribution

Digwex is the employer and ApeDex is the cryptocurrency exchange product developed by Digwex. They appear together as one employment experience in both the portfolio and CV.
