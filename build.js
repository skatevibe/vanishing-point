// Assemble les feuilles du thème en une seule : vp.css (une requête au lieu de sept).
// Usage : node build.js   (à relancer avant chaque version, puis importer vp.css@vX.Y.Z)
const fs = require('fs');
const parts = ['typo.css', 'fiche.css', 'ajustements.css', 'membres.css', 'connexion.css', 'recherche.css', 'forums.css'];
let out = '/* vanishing point : feuilles du thème assemblées (build.js). Ne pas modifier ici : éditer les fichiers sources. */\n';
for (const p of parts) {
  let c = fs.readFileSync(p, 'utf8').replace(/\r/g, '');
  c = c.replace(/\/\*[\s\S]*?\*\//g, '');          // commentaires
  c = c.replace(/^@import url\("https:\/\/fonts\.googleapis[^\n]*\n/gm, ''); // polices : chargées par un <link> de l'en-tête
  c = c.split('\n').map(l => l.trim()).filter(Boolean).join('\n'); // indentation et lignes vides
  out += c + '\n';
}
fs.writeFileSync('vp.css', out);
console.log('vp.css', out.length, 'octets');
