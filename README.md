# Dmytro Khokhlov — Engineering Portfolio

A responsive, bilingual (English/Ukrainian) engineering portfolio built around a modular case registry. Its first case presents ApeDex, a product developed by Digwex, through an interactive simulation of payment orchestration and a transactional ledger.

The simulation covers successful deposits, duplicate webhook protection, asynchronous fiat-to-crypto settlement, and protected withdrawals. Every event and amount is simulated; the portfolio does not connect to payment providers.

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
npm run build:pages
npm run e2e:pages
```

The portfolio's Download CV link serves a byte-for-byte copy of the original supplied PDF. Keep `public/dmytro-khokhlov-cv.pdf` as a static asset: the optional `npm run cv:pdf` command regenerates that path from `public/cv.html`.

## Publish

The GitHub Pages workflow runs on pushes to main. It sets the repository subpath as Vite's base URL so the site and original CV PDF work on project Pages.

Live site: [Dmytro Khokhlov — Engineering Portfolio](https://diimchikk.github.io/dmytro-khokhlov-portfolio/)

If needed, you can also start the Pages workflow manually from the repository's Actions tab.

## Experience attribution

Digwex is the employer and ApeDex is the cryptocurrency exchange product developed by Digwex. They appear together as one employment experience in both the portfolio and CV.
