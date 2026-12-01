import fs from 'node:fs';
import path from 'node:path';

const targets = [
  path.resolve('static/investir/index.html'),
  path.resolve('dist/investir/index.html'),
];

const OG_TITLE = 'Devenir Partenaire FYS — Ouverture Privée de 10 % du Capital';
const OG_DESC =
  "FYS ouvre 10 % de son capital à des partenaires stratégiques pour aménager son atelier de production conforme ANOR à Yaoundé et accueillir les descentes sur le terrain.";
const OG_IMAGE = 'https://www.fys-app.com/og-investir.png';
const OG_URL = 'https://www.fys-app.com/investir';

for (const file of targets) {
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, 'utf8');

  // Replace <title>...</title>
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${OG_TITLE}</title>`);

  // Replace or inject meta tags
  const replacements = [
    [/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${OG_DESC}" />`],
    [/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${OG_TITLE}" />`],
    [/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${OG_DESC}" />`],
    [/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${OG_IMAGE}" />`],
    [/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${OG_URL}" />`],
    [/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${OG_TITLE}" />`],
    [/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${OG_DESC}" />`],
    [/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${OG_IMAGE}" />`],
  ];

  for (const [regex, tag] of replacements) {
    if (regex.test(html)) {
      html = html.replace(regex, tag);
    } else {
      html = html.replace('</head>', `  ${tag}\n</head>`);
    }
  }

  fs.writeFileSync(file, html, 'utf8');
  console.log(`Updated OG tags in ${file}`);
}
