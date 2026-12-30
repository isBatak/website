// Vercel sets this on every deployment; locally we fall back to the dev server
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = productionHost ? `https://${productionHost}` : 'http://localhost:3000';

export const siteName = 'isBatak';

export const siteDescription =
  "Ivica Batinić's personal website, where I write about the things I'm working on and share what I've learned.";
