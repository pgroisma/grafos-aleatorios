// Datos de la galería: título, descripción, grupo e imágenes de cada figura.
// Para agregar una imagen, sumá un objeto a esta lista.
window.GALERIA = [
 {
  "archivo": "erdos-renyi-componente-gigante.png",
  "titulo": "Erdős–Rényi: la componente gigante",
  "descripcion": "G(n, c/n) con n = 2500 y c = 1,6. En celeste, la componente gigante; alrededor, las componentes chicas (árboles en su mayoría). Sin vértices aislados.",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/erdos-renyi-componente-gigante.webp",
  "mini": "galeria/mini/erdos-renyi-componente-gigante.webp"
 },
 {
  "archivo": "grafo-geometrico-distancias.png",
  "titulo": "Grafo geométrico aleatorio: distancias en el grafo",
  "descripcion": "7000 puntos uniformes en el cuadrado, unidos si están a distancia menor que r (grado medio ≈ 5,5). La componente más grande está coloreada por distancia en el grafo a un vértice central.",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/grafo-geometrico-distancias.webp",
  "mini": "galeria/mini/grafo-geometrico-distancias.webp"
 },
 {
  "archivo": "preferential-attachment-arbol.png",
  "titulo": "Preferential attachment",
  "descripcion": "Árbol de Barabási–Albert con 4000 vértices (m = 1). El tamaño y el color de cada vértice crecen con su grado: aparecen los hubs.",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/preferential-attachment-arbol.webp",
  "mini": "galeria/mini/preferential-attachment-arbol.webp"
 },
 {
  "archivo": "small-world-watts-strogatz.png",
  "titulo": "Small world de Watts–Strogatz",
  "descripcion": "Anillo de 360 vértices, cada uno unido a sus 3 vecinos de cada lado, con probabilidad de recableado 0,04. En amarillo, los atajos.",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/small-world-watts-strogatz.webp",
  "mini": "galeria/mini/small-world-watts-strogatz.webp"
 },
 {
  "archivo": "percolacion-critica.png",
  "titulo": "Percolación crítica",
  "descripcion": "Percolación por sitios en una grilla de 400 × 400 cerca del umbral (p = 0,5927). Los clusters más grandes, en colores intensos.",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/percolacion-critica.webp",
  "mini": "galeria/mini/percolacion-critica.webp"
 },
 {
  "archivo": "arbol-generador-uniforme.png",
  "titulo": "Árbol generador uniforme",
  "descripcion": "Árbol generador uniforme de una grilla de 150 × 150 (algoritmo de Wilson), coloreado por distancia en el árbol a la raíz, en el centro.",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/arbol-generador-uniforme.webp",
  "mini": "galeria/mini/arbol-generador-uniforme.webp"
 },
 {
  "archivo": "grafo-3-regular-aleatorio.png",
  "titulo": "Grafo 3-regular aleatorio",
  "descripcion": "Grafo 3-regular aleatorio con 700 vértices, dibujado con un layout de fuerzas (sfdp).",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/grafo-3-regular-aleatorio.webp",
  "mini": "galeria/mini/grafo-3-regular-aleatorio.webp"
 },
 {
  "archivo": "kuramoto-grafo-geometrico.png",
  "titulo": "Kuramoto en un grafo geométrico",
  "descripcion": "12000 osciladores de Kuramoto idénticos en un grafo geométrico aleatorio sobre el toro, a partir de fases al azar. El color es la fase: se ven vórtices y defectos.",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/kuramoto-grafo-geometrico.webp",
  "mini": "galeria/mini/kuramoto-grafo-geometrico.webp"
 },
 {
  "archivo": "bloques-estocastico.png",
  "titulo": "Modelo de bloques estocástico",
  "descripcion": "5 comunidades de 220 vértices; probabilidad de conexión 0,035 dentro de cada bloque y 0,0009 entre bloques.",
  "origen": "generada con codigo/generar_galeria.py",
  "grupo": "simulaciones",
  "grande": "galeria/grande/bloques-estocastico.webp",
  "mini": "galeria/mini/bloques-estocastico.webp"
 },
 {
  "archivo": "sincronizacion/grafo-geometrico-luciernagas.png",
  "titulo": "Un grafo geométrico aleatorio: ¿quién ve a quién?",
  "descripcion": "Luciérnagas desparramadas al azar en el plano. Cada una ve a las que están dentro de un radio ε (el disco sombreado) y se une con ellas. El resultado es un grafo geométrico aleatorio, el grafo de interacciones que usamos para el modelo de Kuramoto.",
  "origen": "charla Sincronización, UNLP",
  "grupo": "sincronizacion",
  "grande": "galeria/grande/grafo-geometrico-luciernagas.webp",
  "mini": "galeria/mini/grafo-geometrico-luciernagas.webp"
 },
 {
  "archivo": "sincronizacion/ola-lago-q-2.png",
  "titulo": "Una ola que da dos vueltas",
  "descripcion": "Osciladores de Kuramoto en un grafo geométrico aleatorio sobre un anillo, «alrededor de un lago». La ola da q = −2 vueltas. Teorema [De Vita, Fernández Bonder, Groisman, 2025]: para cada número de vueltas q, con probabilidad que tiende a 1 cuando n → ∞, hay una ola estable que da q vueltas alrededor del lago; el enjambre no siempre se sincroniza. En el modelo de Kuramoto cada oscilador (una «luciérnaga») ajusta su fase hacia la de sus vecinos; acá los vecinos son los puntos cercanos de un grafo geométrico aleatorio. En naranja, las luciérnagas que están destellando: las que tienen la fase cerca de 0.",
  "origen": "charla Sincronización, UNLP",
  "grupo": "sincronizacion",
  "grande": "galeria/grande/ola-lago-q-2.webp",
  "mini": "galeria/mini/ola-lago-q-2.webp",
  "referencia": "C. De Vita, J. Fernández Bonder y P. Groisman, «Topology driven twisted states for the Kuramoto model in random geometric graphs»."
 },
 {
  "archivo": "sincronizacion/grafo-geometrico-esfera.png",
  "titulo": "Luciérnagas en una esfera",
  "descripcion": "Grafo geométrico aleatorio sobre la esfera. Teorema [Groisman, Huang, De Vita, 2025]: para Kuramoto en un grafo geométrico aleatorio sobre S², si las condiciones iniciales aproximan una función suave u₀: S² → S¹, entonces con probabilidad 1, para n grande, el sistema se sincroniza. La razón es topológica: la esfera es simplemente conexa, así que toda función S² → S¹ es homotópica a una constante y no hay olas que el sistema no pueda deshacer.",
  "origen": "charla Sincronización, UNLP",
  "grupo": "sincronizacion",
  "grande": "galeria/grande/grafo-geometrico-esfera.webp",
  "mini": "galeria/mini/grafo-geometrico-esfera.webp"
 },
 {
  "archivo": "sincronizacion/kuramoto-toro.png",
  "titulo": "Estado torcido en un toro",
  "descripcion": "Un equilibrio estable de Kuramoto en un grafo geométrico aleatorio sobre un toro: las franjas de luciérnagas encendidas dan vueltas alrededor del toro. En una superficie M con agujeros, cada clase de homotopía de funciones M → S¹ se realiza, con alta probabilidad, por un estado torcido estable cercano al mapa armónico de esa clase. En el modelo de Kuramoto cada oscilador (una «luciérnaga») ajusta su fase hacia la de sus vecinos; acá los vecinos son los puntos cercanos de un grafo geométrico aleatorio. En naranja, las luciérnagas que están destellando: las que tienen la fase cerca de 0.",
  "origen": "charla Sincronización, UNLP",
  "grupo": "sincronizacion",
  "grande": "galeria/grande/kuramoto-toro.webp",
  "mini": "galeria/mini/kuramoto-toro.webp",
  "referencia": "C. De Vita, J. Fernández Bonder y P. Groisman, «Topology driven twisted states for the Kuramoto model in random geometric graphs»."
 },
 {
  "archivo": "sincronizacion/kuramoto-dos-toros.png",
  "titulo": "Toro fino y toro grueso",
  "descripcion": "Dos toros disjuntos con el mismo radio central y tubos de radio 0,45 (fino) y 0,85 (grueso), cada uno con una vuelta meridiana +1; el grafo tiene dos componentes, así que las dos dinámicas son independientes. La misma clase de homotopía se ve completamente distinta: bandas angostas en el tubo fino y anchas en el grueso. La geometría fija la densidad de la torsión; la topología solo fija la clase. n = 7000, ε = 0,25. En el modelo de Kuramoto cada oscilador (una «luciérnaga») ajusta su fase hacia la de sus vecinos; acá los vecinos son los puntos cercanos de un grafo geométrico aleatorio. En naranja, las luciérnagas que están destellando: las que tienen la fase cerca de 0.",
  "origen": "charla Sincronización, UNLP",
  "grupo": "sincronizacion",
  "grande": "galeria/grande/kuramoto-dos-toros.webp",
  "mini": "galeria/mini/kuramoto-dos-toros.webp",
  "referencia": "C. De Vita, J. Fernández Bonder y P. Groisman, «Topology driven twisted states for the Kuramoto model in random geometric graphs»."
 },
 {
  "archivo": "sincronizacion/kuramoto-genero-2-mixto.png",
  "titulo": "Superficie de género 2: clase mixta",
  "descripcion": "Los dos toros pegados en una superficie de género 2 con asas de distinto grosor. La clase es mixta: una vuelta longitudinal alrededor del agujero del asa fina y una vuelta meridiana alrededor del tubo del asa gruesa. Dos tipos distintos de generadores de H¹ conviven en un único equilibrio estable: los cuatro números de vueltas (dos longitudes, dos meridianos) son perillas independientes. n = 7000, ε = 0,25. En el modelo de Kuramoto cada oscilador (una «luciérnaga») ajusta su fase hacia la de sus vecinos; acá los vecinos son los puntos cercanos de un grafo geométrico aleatorio. En naranja, las luciérnagas que están destellando: las que tienen la fase cerca de 0.",
  "origen": "charla Sincronización, UNLP",
  "grupo": "sincronizacion",
  "grande": "galeria/grande/kuramoto-genero-2-mixto.webp",
  "mini": "galeria/mini/kuramoto-genero-2-mixto.webp",
  "referencia": "C. De Vita, J. Fernández Bonder y P. Groisman, «Topology driven twisted states for the Kuramoto model in random geometric graphs»."
 },
 {
  "archivo": "sincronizacion/kuramoto-genero-3.png",
  "titulo": "Superficie de género 3",
  "descripcion": "Un grafo geométrico aleatorio sobre una superficie de género 3 (b₁ = 6). La fase inicial da vueltas (+1, −1, +1) alrededor de los tres agujeros, muy deformada por perturbaciones y ruido. El flujo gradiente de Kuramoto la relaja al estado torcido estable de la misma clase de homotopía, una versión discreta del mapa armónico a valores en el círculo, lejos del estado sincronizado. n = 4000, ε = 0,30. En el modelo de Kuramoto cada oscilador (una «luciérnaga») ajusta su fase hacia la de sus vecinos; acá los vecinos son los puntos cercanos de un grafo geométrico aleatorio. En naranja, las luciérnagas que están destellando: las que tienen la fase cerca de 0.",
  "origen": "charla Sincronización, UNLP",
  "grupo": "sincronizacion",
  "grande": "galeria/grande/kuramoto-genero-3.webp",
  "mini": "galeria/mini/kuramoto-genero-3.webp",
  "referencia": "C. De Vita, J. Fernández Bonder y P. Groisman, «Topology driven twisted states for the Kuramoto model in random geometric graphs»."
 },
 {
  "archivo": "2022/2022_06_recortada.webp",
  "titulo": "Deformación armónica de la triangulación de Delaunay",
  "descripcion": "Cada punto s del proceso de Poisson se reemplaza por H(s), manteniendo las aristas de la triangulación de Delaunay original: cada vértice queda en el baricentro de sus vecinos. Dado un proceso de Poisson en el plano, se busca una función H que mueva cada punto s a H(s) de modo que cada punto quede en el baricentro de sus vecinos de Delaunay y que H(s) − s sea sublineal. Las coordenadas de H son funciones armónicas en la triangulación, que se obtienen como límite del proceso harness de Hammersley: cada punto, a tiempos de Poisson, actualiza su altura al promedio de las de sus vecinos.",
  "origen": "página 2022",
  "grupo": "paper",
  "referencia": "Del paper P. A. Ferrari, R. M. Grisi y P. Groisman, «Harmonic deformation of Delaunay triangulations», Stochastic Processes and their Applications (2012), arXiv:1012.1677.",
  "grande": "galeria/grande/2022_06.webp",
  "mini": "galeria/mini/2022_06.webp"
 },
 {
  "archivo": "2022/2022_02.webp",
  "titulo": "Deformación armónica: detalle",
  "descripcion": "Un zoom de la imagen anterior, con otros colores: se ven los vértices de la triangulación deformada, cada uno en el baricentro de sus vecinos. Dado un proceso de Poisson en el plano, se busca una función H que mueva cada punto s a H(s) de modo que cada punto quede en el baricentro de sus vecinos de Delaunay y que H(s) − s sea sublineal. Las coordenadas de H son funciones armónicas en la triangulación, que se obtienen como límite del proceso harness de Hammersley: cada punto, a tiempos de Poisson, actualiza su altura al promedio de las de sus vecinos.",
  "origen": "página 2022",
  "grupo": "paper",
  "referencia": "Del paper P. A. Ferrari, R. M. Grisi y P. Groisman, «Harmonic deformation of Delaunay triangulations», Stochastic Processes and their Applications (2012), arXiv:1012.1677.",
  "grande": "galeria/grande/2022_02.webp",
  "mini": "galeria/mini/2022_02.webp"
 },
 {
  "archivo": "2022/2022_03_recortada.webp",
  "titulo": "Curvas de nivel de γ − h",
  "descripcion": "Se parte del plano γ(x, y) = x y se lo deja evolucionar con el proceso harness hasta su límite h, una función armónica con inclinación (1, 0). La figura muestra una interpolación lineal de γ − h: en azul los valores negativos, en rojo los positivos y en negro la frontera (engrosada) entre ambos. Dado un proceso de Poisson en el plano, se busca una función H que mueva cada punto s a H(s) de modo que cada punto quede en el baricentro de sus vecinos de Delaunay y que H(s) − s sea sublineal. Las coordenadas de H son funciones armónicas en la triangulación, que se obtienen como límite del proceso harness de Hammersley: cada punto, a tiempos de Poisson, actualiza su altura al promedio de las de sus vecinos.",
  "origen": "página 2022",
  "grupo": "paper",
  "referencia": "Del paper P. A. Ferrari, R. M. Grisi y P. Groisman, «Harmonic deformation of Delaunay triangulations», Stochastic Processes and their Applications (2012), arXiv:1012.1677.",
  "grande": "galeria/grande/2022_03.webp",
  "mini": "galeria/mini/2022_03.webp"
 },
 {
  "archivo": "2022/2022_05.webp",
  "titulo": "Teselación de Voronoi de los puntos armónicos",
  "descripcion": "Celdas de Voronoi de los puntos H(s). No es necesariamente el dual del grafo armónico, porque la deformación armónica de la triangulación no tiene por qué ser la triangulación de Delaunay de los puntos deformados; en las simulaciones, sin embargo, los triángulos que no son de Delaunay son muy pocos. Dado un proceso de Poisson en el plano, se busca una función H que mueva cada punto s a H(s) de modo que cada punto quede en el baricentro de sus vecinos de Delaunay y que H(s) − s sea sublineal. Las coordenadas de H son funciones armónicas en la triangulación, que se obtienen como límite del proceso harness de Hammersley: cada punto, a tiempos de Poisson, actualiza su altura al promedio de las de sus vecinos.",
  "origen": "página 2022",
  "grupo": "paper",
  "referencia": "Del paper P. A. Ferrari, R. M. Grisi y P. Groisman, «Harmonic deformation of Delaunay triangulations», Stochastic Processes and their Applications (2012), arXiv:1012.1677.",
  "grande": "galeria/grande/2022_05.webp",
  "mini": "galeria/mini/2022_05.webp"
 },
 {
  "archivo": "holroyd/percolacion-bootstrap.gif",
  "titulo": "Percolación bootstrap",
  "descripcion": "Un cuadrado de 300 × 300 sitios. Al principio se infecta al azar el 5 % de los sitios. En cada paso se infecta todo sitio que tenga al menos dos de sus cuatro vecinos infectados, y los infectados no se curan nunca. El color indica en qué momento se infectó cada sitio. Para cuadrados L × L con proporción inicial c / log L, el cuadrado termina completamente infectado con probabilidad que tiende a 1 si c > λ = π²/18 ≈ 0,548 y a 0 si c < λ. Curiosamente, simulaciones con casi mil millones de sitios sugerían λ ≈ 0,245: la convergencia al límite es lentísima.",
  "referencia": "Imagen de Alexander E. Holroyd (aeholroyd.org), reproducida con su permiso.",
  "origen": "aeholroyd.org, con permiso del autor",
  "grupo": "holroyd",
  "grande": "galeria/grande/percolacion-bootstrap.webp",
  "mini": "galeria/mini/percolacion-bootstrap.webp"
 },
 {
  "archivo": "holroyd/asignacion-estable.gif",
  "titulo": "Un matrimonio estable entre Poisson y Lebesgue",
  "descripcion": "300 centros al azar en un cuadrado (con los lados opuestos identificados, como un toro). Cada centro recibe un territorio de la misma área, dibujado con anillos concéntricos de dos colores. La idea: todos los centros hacen crecer un círculo a la misma velocidad y se quedan con lo que encuentran, salvo lo ya reclamado, hasta completar su cuota. Sin cuota se obtendrían las celdas de Voronoi. El resultado es la única partición estable en el sentido de Gale y Shapley: no hay un punto y un centro que se prefieran mutuamente por sobre lo que les tocó. Hay territorios no conexos y algunos llegan muy lejos de su centro.",
  "referencia": "Imagen de Alexander E. Holroyd (aeholroyd.org), reproducida con su permiso. Basada en trabajos de C. Hoffman, A. E. Holroyd e Y. Peres.",
  "origen": "aeholroyd.org, con permiso del autor",
  "grupo": "holroyd",
  "grande": "galeria/grande/asignacion-estable.webp",
  "mini": "galeria/mini/asignacion-estable.webp"
 },
 {
  "archivo": "holroyd/redes-de-ordenamiento.gif",
  "titulo": "Una red de ordenamiento aleatoria",
  "descripcion": "Una red de ordenamiento de n elementos es una sucesión de n(n − 1)/2 transposiciones de elementos adyacentes que lleva la identidad a la permutación inversa. La imagen muestra trayectorias de una ventana deslizante a mitad de camino, módulo una rotación uniforme, en una red de ordenamiento uniforme de 10 000 elementos.",
  "referencia": "Imagen de Alexander E. Holroyd (aeholroyd.org), reproducida con su permiso.",
  "origen": "aeholroyd.org, con permiso del autor",
  "grupo": "holroyd",
  "grande": "galeria/grande/redes-de-ordenamiento.webp",
  "mini": "galeria/mini/redes-de-ordenamiento.webp"
 }
];
