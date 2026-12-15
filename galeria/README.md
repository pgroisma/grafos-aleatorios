# Galería de grafos aleatorios

- `*.png`: imágenes generadas con `codigo/generar_galeria.py` (Python: numpy, networkx, scipy, cairocffi, matplotlib; layouts con `sfdp` de Graphviz). Para regenerarlas: `cd galeria && python3 codigo/generar_galeria.py er rgg pa ws perc ust reg3 kura sbm`.
- `2022/`: imágenes de la página de 2022.
- `datos.js`: título y descripción de cada imagen (lo va a usar la pestaña "Galería" de la página).

Para agregar una imagen: copiarla a esta carpeta y sumar una entrada a `datos.js`.

La página usa `mini/` y `grande/` (WebP). Al agregar una imagen, generar esas dos versiones (600 y 1600 px) y completar en `datos.js` los campos `mini`, `grande`, `titulo`, `descripcion`, `grupo` (`simulaciones`, `sincronizacion`, `paper` u `holroyd`, que es la sección Misceláneas) y, si corresponde, `referencia`.

Los datos están en `datos.js` (y no en un .json) para que la página funcione también abriéndola directamente desde la carpeta, sin servidor.
