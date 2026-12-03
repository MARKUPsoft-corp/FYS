import fs from 'node:fs';
import path from 'node:path';

const targets = [
  path.resolve('static/investir/index.html'),
  path.resolve('dist/investir/index.html'),
  path.resolve('.vercel/output/static/investir/index.html'),
  path.resolve('dist/client/investir/index.html'),
];

const OG_TITLE = 'Devenir Partenaire FYS — Ouverture Privée de 10 % du Capital';
const OG_DESC =
  "FYS ouvre 10 % de son capital à des partenaires stratégiques pour aménager son atelier de production conforme ANOR à Yaoundé et accueillir les descentes sur le terrain.";
const OG_IMAGE = 'https://www.fys-app.com/og-investir.jpg';
const OG_URL = 'https://www.fys-app.com/investir';

for (const file of targets) {
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, 'utf8');

  // Remove ALL existing title, description, og:*, and twitter:* tags to avoid duplicates
  html = html.replace(/<title>[^<]*<\/title>/gi, '');
  html = html.replace(/<meta\s+[^>]*name=["']description["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+[^>]*property=["']og:[^"']+["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+[^>]*name=["']twitter:[^"']+["'][^>]*>/gi, '');

  const metaBlock = `
  <title>${OG_TITLE}</title>
  <meta name="description" content="${OG_DESC}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:url" content="${OG_URL}" />
  <meta property="og:title" content="${OG_TITLE}" />
  <meta property="og:description" content="${OG_DESC}" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${OG_TITLE}" />
  <meta name="twitter:description" content="${OG_DESC}" />
  <meta name="twitter:image" content="${OG_IMAGE}" />
</head>`;

  html = html.replace('</head>', metaBlock);

  fs.writeFileSync(file, html, 'utf8');
  console.log(`Updated OG tags cleanly in ${file}`);
}
