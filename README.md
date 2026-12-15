# Grafos aleatorios y redes complejas — 2027

Página web de la materia optativa (Departamento de Matemática, FCEN-UBA).
Sitio estático: HTML + CSS + un poco de JavaScript, sin compilación.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: datos de cursada, inscripción, programa, evaluación, bibliografía |
| `clases.html` | Cronograma de clases y material |
| `practicas.html` | Guías y entregas |
| `simulaciones.html` + `sims.js` | Simulación interactiva de la componente gigante de Erdős–Rényi |
| `recursos.html` | Libros libres, videos, software, datos |
| `galeria.html` + `galeria.js` | Galería de imágenes; lee `galeria/datos.js` |
| `galeria/` | Imágenes originales, `mini/` (miniaturas) y `grande/` (para el visor); ver `galeria/README.md` |
| `style.css` | Estilos compartidos |
| `hero.js` | Grafo geométrico aleatorio animado de la portada |

Los datos pendientes están marcados con `class="tbd"` (se ven con un borde rojo). Para encontrarlos:
`grep -n tbd *.html`

Para agregar una clase o una práctica hay una fila de ejemplo comentada en `clases.html` y `practicas.html`.
Los PDFs se pueden poner en carpetas `material/` y `practicas/` y enlazarlos con rutas relativas.

## Ver localmente

    python3 -m http.server
    # y abrir http://localhost:8000

## Publicar en GitHub Pages

    cd "Grafos Aleatorios 2027/web"
    git init -b main
    git add .
    git commit -m "Página de la materia 2027"
    gh repo create grafos-aleatorios --public --source=. --push
    gh api -X POST repos/{owner}/grafos-aleatorios/pages -f "source[branch]=main" -f "source[path]=/"

(Sin `gh`: crear el repo en github.com, hacer `git push`, y en Settings → Pages elegir
"Deploy from a branch", rama `main`, carpeta `/ (root)`.)

La página queda en `https://<usuario>.github.io/grafos-aleatorios/`.
Cada `git push` la actualiza en un minuto o dos.
