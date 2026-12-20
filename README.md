# Convertidor · YOUNIVERSES Lab

Convierte audio, vídeo, imágenes, documentos y PDF en el navegador, sin subir nada.

👉 **https://youniverseslab.github.io/convertidor**

Se publica en la ruta `/convertidor` de la web del Lab y usa archivos comunes de la web principal
([youniverseslab.github.io](https://github.com/youniverseslab/youniverseslab.github.io)): `/estilos.css`, `/site.js`, `/i18n.js` e iconos.

**Cabecera y pie:** son los mismos que en la web principal (`plantillas/` de ese repositorio). Si se cambian allí, basta con ejecutar `node scripts/cabecera.mjs` para traerlos a `index.html`. GitHub lo comprueba en cada subida y cada lunes, y avisa si se han quedado distintos.

Sin dependencias ni instalación: HTML, CSS y JavaScript.

**Librerías incluidas** (en `vendor/`, con sus licencias): pdf.js, pdf-lib y heic2any 0.0.4 (fotos HEIC de iPhone; antes venía de jsDelivr). Siguen viniendo de jsDelivr, solo cuando se usan, el motor ffmpeg (audio y vídeo, unos 30 MB) y Transformers.js (quitar fondo con IA, que además descarga su modelo).

## Licencia

El código de Convertidor es software libre: puedes usarlo, estudiarlo, modificarlo y compartirlo bajo los términos de la [GNU General Public License, versión 3 o posterior](LICENSE). Si distribuyes una versión modificada, también debe ser software libre bajo la misma licencia y con su código disponible.

Copyright © 2026 YOUNIVERSES. El nombre, el logotipo y la marca YOUNIVERSES no forman parte de la licencia: no se pueden usar sin permiso (por ejemplo, para presentar como oficial una versión modificada).

Lo de terceros conserva su propia licencia:

- `vendor/`: pdf.js, pdf-lib y heic2any, cada una con su licencia en esa carpeta.
- ffmpeg y Transformers.js se descargan de jsDelivr solo al usarlos, con sus propias licencias.
