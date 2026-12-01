# Imágenes propias de personajes (opcional)

Por defecto, cada personaje muestra una foto del actor o actriz tomada de Wikimedia Commons
(licencia libre, con crédito en la ficha).

Si quieres mostrar otra imagen, por ejemplo el personaje en su versión de cómic:

1. Copia la imagen en esta carpeta, por ejemplo `doom.jpg`.
2. En `src/data/personajes.js`, dentro del personaje, agrega la línea
   `imagen: '/personajes/doom.jpg',`

La imagen propia reemplaza a la foto del actor. Si la ruta falla, se muestran las iniciales.
Ojo: el arte de cómics y los fotogramas de las películas tienen derechos de autor;
si subes el repo a GitHub, esas imágenes quedan públicas.
