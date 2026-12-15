// Copia en index.html la cabecera y el pie comunes de la web del Lab (plantillas/cabecera.html y plantillas/pie.html
// del repositorio youniverseslab.github.io), para que el convertidor no se quede con una versión vieja.
//   node scripts/cabecera.mjs          → actualiza index.html
//   node scripts/cabecera.mjs --check  → solo comprueba (lo usa GitHub en cada subida); falla si no coinciden
import { readFileSync, writeFileSync } from "node:fs";

const BASE = process.env.PLANTILLAS || "https://raw.githubusercontent.com/youniverseslab/youniverseslab.github.io/main/plantillas/";
const CHECK = process.argv.includes("--check");
const quitarComentario = (t) => t.replace(/^<!--[\s\S]*?-->\s*/, "").trim();
const traer = async (n) => { const r = await fetch(BASE + n); if (!r.ok) throw new Error(`No se pudo leer ${n} (${r.status})`); return quitarComentario(await r.text()); };

const [cab, pie] = await Promise.all([traer("cabecera.html"), traer("pie.html")]);
const html = readFileSync("index.html", "utf8");
// el selector de idioma es propio de cada página: se conserva el que ya tiene
const idioma = (html.match(/<div class="lang"[\s\S]*?<\/div>/) || [""])[0];
let nuevo = html.replace(/<header class="top">[\s\S]*?<\/header>/, cab.replace("{{IDIOMA}}", idioma));
nuevo = nuevo.replace(/<footer>[\s\S]*?<\/footer>/, pie);
const norm = (t) => t.replace(/\s+/g, " ");
if (norm(nuevo) === norm(html)) { console.log("✓ Cabecera y pie al día con la web del Lab."); process.exit(0); }
if (CHECK) { console.error("✗ La cabecera o el pie no coinciden con los de la web del Lab. Ejecuta: node scripts/cabecera.mjs"); process.exit(1); }
writeFileSync("index.html", nuevo);
console.log("Cabecera y pie actualizados desde la web del Lab.");
