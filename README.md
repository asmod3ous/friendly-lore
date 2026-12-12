# Epic Seven — lore compendium / compendio del lore

Sitio estático bilingüe (español / inglés) con todo el lore de Epic Seven, desde la cosmología hasta el Episodio 6, Parte 2 «Apocalipsis de Ceniza» (11/12/2026).

Static bilingual (Spanish / English) site with the full Epic Seven lore, from the cosmology to Episode 6, Part 2 "Ashen Apocalypse" (11 Dec 2026).

## Estructura / Structure

```
index.html      página / page
app.js          lógica (timeline, personajes, glosario, variantes, búsqueda)
style.css       estilos
data/lore.json  base de datos / database (fuente principal)
data/lore.js    misma DB como `window.LORE = …` (para abrir sin servidor)
.nojekyll       evita que GitHub Pages procese el sitio con Jekyll
```

## Publicar en GitHub Pages

1. Sube todos los archivos a la raíz de un repositorio (incluida la carpeta `data` y `.nojekyll`).
2. **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
3. El sitio queda en `https://USUARIO.github.io/REPO/`.

## Esquema de la base de datos / Database schema

```jsonc
{
  "meta": { "title": {"es","en"}, "pdfDate", "updated", "note": {"es","en"}, "sources": [{name,url,src}] },
  "arcs": [{
    "id": "ep3",                 // howto, cosmos, chrono, era1, era5, era6, ep1, ep1e, ep2…ep6b, future, variants, glossary, sources
    "kind": "story|reference",
    "group": "ep3",              // color / filtro
    "chr": 9, "rel": 6,          // orden cronológico interno / orden de publicación
    "date":  {"es","en"}, "title": {"es","en"}, "place": {"es","en"},
    "pdfTitle": "…",             // título original del PDF
    "new": true,                 // si recibió añadidos posteriores al PDF
    "intro":    [ Block ],
    "sections": [{
      "id": "ep3-s4", "kind": "chapter|section", "num": "4" | null,
      "title": {"es","en","ko?"},
      "annex":  [{ "name": {"es","en"}, "desc": {"es","en"} }],   // anexo de personajes
      "blocks": [ Block ],
      "new": true
    }]
  }]
}
// Block = { "type": "para|bullet|sub", "text": {"es","en"}, "hidden": true?, "new": true?, "src": "o"|"f"? }
//   hidden → historia oculta · src "o" = oficial, "f" = foros (spoilers de fans, pueden tener errores)
```

Para editar el contenido cambia `data/lore.json` y vuelve a generar `data/lore.js` con:

```bash
python3 -c "import json;d=open('data/lore.json',encoding='utf-8').read();open('data/lore.js','w',encoding='utf-8').write('window.LORE = '+d+';\n')"
```

Retratos del calendario: [epic7db.com](https://epic7db.com) (si alguno no carga se muestran las iniciales).

Proyecto de fans sin relación con Smilegate. / Fan project, not affiliated with Smilegate.
