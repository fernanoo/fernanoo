# Imágenes de referencia

Las ocho imágenes de `assets/img/` se generaron como **referencia visual** del tipo de producto
que se vendería: no son fotos de artículos reales en stock. Sirven para maquetar la tienda y para
enseñar al fotógrafo o al proveedor qué estilo buscamos.

Todas comparten el mismo criterio: fondo liso color hueso, luz difusa lateral, sombra de contacto
muy suave, producto centrado y sin personas, texto ni humo. El hero es la única excepción
deliberada (fondo oscuro y luz cálida) porque va detrás de un titular.

Formato: WebP a calidad 66, 640 × 640 px las de producto y 1280 × 731 px la de portada.

---

## `00-hero.webp` — Portada
**Qué se ve:** bodegón de una colección de pipas artesanales sobre una superficie de pizarra
oscura: dos pipas de mano de vidrio soplado de colores, una pipa de madera, un pequeño bubbler de
cristal y un grinder de aluminio. Luz cálida de recorte entrando por la derecha, fondo carbón con
degradado suave y espacio vacío a la izquierda para el titular. Profundidad de campo corta.
**Para qué se usa:** fondo del bloque de portada, detrás del texto principal.

## `01-aurora.webp` — Aurora, pipa de vidrio fumé
**Qué se ve:** pipa de mano de vidrio borosilicato soplado a mano sobre fondo de estudio color
hueso. El cristal fumé vira de ámbar a turquesa según incide la luz y lleva pequeñas burbujas de
aire atrapadas como decoración. Boquilla pulida, luz suave desde la izquierda y sombra de contacto
muy tenue bajo la pieza. Macro nítido.
**Para qué se usa:** tarjeta y ficha del producto «Aurora».

## `02-cascada.webp` — Cascada, bubbler de agua
**Qué se ve:** bubbler de cristal transparente en vertical sobre fondo color hueso. Cámara bulbosa
en la base, cuello curvado y boquilla rematada con un aro de vidrio verde. Iluminación difusa que
marca los brillos y reflejos del cristal, con un reflejo tenue sobre la superficie.
**Para qué se usa:** tarjeta y ficha del producto «Cascada».

## `03-raiz.webp` — Raíz, pipa de madera de olivo
**Qué se ve:** pipa tallada en madera de olivo apoyada en diagonal sobre fondo color hueso. Se
aprecia el veteado natural de la madera, un aro de latón en el cuello y el inserto metálico de la
cazoleta. Luz cálida y difusa, tonos naturales, sombra blanda por debajo.
**Para qué se usa:** tarjeta y ficha del producto «Raíz».

## `04-sigilo.webp` — Sigilo, one-hitter de aluminio
**Qué se ve:** tubo fino de aluminio anodizado en negro mate junto a su estuche cilíndrico a juego
con cierre magnético, colocados en paralelo sobre fondo color hueso. Se distingue la textura mate
del metal. Luz difusa y sombras suaves.
**Para qué se usa:** tarjeta y ficha del producto «Sigilo».

## `05-torre.webp` — Torre, pipa de agua beaker
**Qué se ve:** pipa de agua de base cónica tipo *beaker*, de cristal transparente y pared gruesa,
en vertical sobre fondo color hueso. Se ven las muescas para hielo del cuello y el tubo difusor
extraíble. Iluminación de estudio limpia con brillos definidos en el vidrio.
**Para qué se usa:** tarjeta y ficha del producto «Torre».

## `06-nomada.webp` — Nómada, pipa de silicona
**Qué se ve:** pipa de silicona mate en verde bosque con la cazoleta de acero inoxidable desmontada
y colocada al lado, sobre fondo color hueso. Se percibe la textura suave y flexible del material.
Luz difusa y sombra de contacto ligera.
**Para qué se usa:** tarjeta y ficha del producto «Nómada».

## `07-kit-esencial.webp` — Kit Esencial, accesorios
**Qué se ve:** bodegón cenital de un kit de accesorios sobre superficie color hueso: grinder de
aluminio de cuatro piezas abierto para ver los dientes, tarro de cristal pequeño con tapa de
corcho, herramienta de limpieza de acero y una funda de microfibra doblada. Composición ordenada,
luz difusa uniforme.
**Para qué se usa:** tarjeta y ficha del pack «Kit Esencial».

---

## Dónde aparecen estas descripciones en el sitio

Cada texto vive en `assets/js/productos.js`, en el campo `imagenDescripcion`, y se usa en dos sitios:

1. como atributo `alt` de la imagen (accesibilidad y SEO);
2. dentro de la ficha del producto, en el bloque **«Qué muestra la foto»**.

Si sustituyes una imagen por una fotografía real, actualiza también su descripción en ese archivo
y en este documento.
