/* Catálogo de Raíz & Vidrio — datos de producto.
   Cada producto incluye `imagen` y `imagenDescripcion`: el texto que describe
   la fotografía de referencia (se usa como alt y como pie de foto accesible). */

const PRODUCTOS = [
  {
    id: "aurora",
    nombre: "Aurora",
    subtitulo: "Pipa de vidrio fumé soplada a mano",
    categoria: "vidrio",
    precio: 34.9,
    precioAntes: 42.0,
    etiqueta: "Más vendida",
    material: "Vidrio borosilicato 3.3",
    medidas: "10,5 cm de largo · 45 g",
    imagen: "assets/img/01-aurora.webp",
    imagenDescripcion:
      "Pipa de mano de vidrio soplado sobre fondo de estudio color hueso. El cristal fumé cambia de ámbar a turquesa según la luz y lleva pequeñas burbujas de aire atrapadas como decoración. Luz suave lateral izquierda y sombra de contacto muy sutil bajo la pieza.",
    resumen:
      "Cristal fumé que vira de ámbar a turquesa con el uso. Cazoleta profunda y carburador lateral.",
    descripcion:
      "Cada Aurora se sopla a mano, así que no hay dos iguales: la mezcla de plata y oro del vidrio fumé hace que el color evolucione con el tiempo. La cazoleta es profunda y de pared gruesa para que aguante el calor sin fisurarse, y el carburador lateral está colocado para usarse cómodamente con cualquier mano. La boquilla está pulida a fuego, sin cantos.",
    specs: [
      ["Material", "Vidrio borosilicato 3.3 soplado a mano"],
      ["Largo", "10,5 cm"],
      ["Peso", "45 g"],
      ["Carburador", "Lateral izquierdo/derecho indistinto"],
      ["Limpieza", "Apta para alcohol isopropílico y sal gruesa"],
      ["Incluye", "Funda acolchada y 2 filtros de malla"]
    ]
  },
  {
    id: "cascada",
    nombre: "Cascada",
    subtitulo: "Bubbler de agua con cámara de filtrado",
    categoria: "agua",
    precio: 59.9,
    etiqueta: "Novedad",
    material: "Vidrio borosilicato 3.3",
    medidas: "16 cm de alto · 210 g",
    imagen: "assets/img/02-cascada.webp",
    imagenDescripcion:
      "Bubbler de cristal transparente en vertical sobre fondo de estudio color hueso. Cámara bulbosa en la base, cuello curvado y boquilla con un aro verde de color. Iluminación difusa que marca los brillos del vidrio y deja un reflejo tenue en la superficie.",
    resumen:
      "El humo pasa por agua antes de llegar a ti: más suave, más fresco, menos raspado.",
    descripcion:
      "Un bubbler es el punto medio entre la pipa de mano y la pipa de agua grande: cabe en la palma pero filtra como una pieza de sobremesa. La cámara admite unos 40 ml de agua y el difusor perforado rompe el humo en burbujas pequeñas para enfriarlo. El cuello curvado evita salpicaduras y el aro verde de la boquilla es vidrio de color macizo, no pintura.",
    specs: [
      ["Material", "Vidrio borosilicato 3.3"],
      ["Alto", "16 cm"],
      ["Capacidad de agua", "≈ 40 ml"],
      ["Difusor", "Perforado de 6 orificios"],
      ["Peso", "210 g"],
      ["Incluye", "Cepillo de limpieza y tapón de viaje"]
    ]
  },
  {
    id: "raiz",
    nombre: "Raíz",
    subtitulo: "Pipa de madera de olivo con cazoleta metálica",
    categoria: "madera",
    precio: 44.9,
    material: "Madera de olivo mediterráneo",
    medidas: "12 cm de largo · 60 g",
    imagen: "assets/img/03-raiz.webp",
    imagenDescripcion:
      "Pipa tallada en madera de olivo apoyada en diagonal sobre fondo color hueso. Se aprecia el veteado natural de la madera, un aro de latón en el cuello y el inserto metálico de la cazoleta. Luz cálida y difusa, sombra suave por debajo.",
    resumen:
      "Madera de olivo tallada a mano, aro de latón y cazoleta desmontable de acero.",
    descripcion:
      "La madera de olivo es densa y aromática, y aguanta el calor mucho mejor que las maderas blandas. Cada pieza se talla siguiendo la veta, así que el dibujo es único. La cazoleta lleva un inserto de acero inoxidable que se desenrosca para limpiarlo, de modo que la madera nunca entra en contacto directo con la brasa. Acabado con aceite de linaza apto para uso alimentario.",
    specs: [
      ["Material", "Olivo macizo + acero inoxidable + latón"],
      ["Largo", "12 cm"],
      ["Peso", "60 g"],
      ["Cazoleta", "Inserto desmontable de acero"],
      ["Acabado", "Aceite de linaza natural"],
      ["Cuidado", "No sumergir en agua; limpiar en seco"]
    ]
  },
  {
    id: "sigilo",
    nombre: "Sigilo",
    subtitulo: "One-hitter de aluminio con estuche magnético",
    categoria: "metal",
    precio: 19.9,
    etiqueta: "Portátil",
    material: "Aluminio anodizado",
    medidas: "8 cm · 30 g con estuche",
    imagen: "assets/img/04-sigilo.webp",
    imagenDescripcion:
      "Tubo fino de aluminio anodizado negro mate junto a su estuche cilíndrico a juego con cierre magnético, colocados en paralelo sobre fondo color hueso. Textura mate del metal, luz difusa y sombras suaves.",
    resumen:
      "Una calada, cero aparato. Cabe en el bolsillo del pantalón y no huele.",
    descripcion:
      "Pensada para dosis pequeñas y para llevar encima. El tubo es de aluminio anodizado de una sola pieza, sin roscas donde se acumule residuo, y el estuche cierra con imán y junta de silicona: no se abre solo dentro de la mochila y contiene el olor. El anodizado negro no se descascarilla ni transfiere sabor.",
    specs: [
      ["Material", "Aluminio 6061 anodizado"],
      ["Largo", "8 cm"],
      ["Peso total", "30 g con estuche"],
      ["Cierre", "Magnético con junta de silicona"],
      ["Limpieza", "Varilla incluida + isopropílico"],
      ["Incluye", "Estuche, varilla y 1 recambio de junta"]
    ]
  },
  {
    id: "torre",
    nombre: "Torre",
    subtitulo: "Pipa de agua beaker de 25 cm",
    categoria: "agua",
    precio: 79.9,
    precioAntes: 95.0,
    material: "Vidrio borosilicato 5 mm",
    medidas: "25 cm de alto · 690 g",
    imagen: "assets/img/05-torre.webp",
    imagenDescripcion:
      "Pipa de agua de base cónica tipo beaker, de cristal transparente y pared gruesa, en vertical sobre fondo color hueso. Se ve el cuello con muescas para hielo y el tubo difusor extraíble. Iluminación de estudio limpia con brillos definidos en el vidrio.",
    resumen:
      "Base ancha, pared de 5 mm y muescas para hielo. La pieza estable de la casa.",
    descripcion:
      "La base cónica le da un centro de gravedad bajo: cuesta mucho volcarla, incluso llena. El vidrio de 5 mm resiste los golpes de mesa que se cargan las piezas finas, y las tres muescas del cuello sujetan cubitos para enfriar el humo antes de la boquilla. El downstem y la cazoleta son estándar de 14 mm, así que puedes cambiarlos por cualquier accesorio compatible del mercado.",
    specs: [
      ["Material", "Vidrio borosilicato de 5 mm"],
      ["Alto", "25 cm"],
      ["Diámetro de base", "12 cm"],
      ["Junta", "Estándar 14 mm hembra"],
      ["Peso", "690 g"],
      ["Incluye", "Downstem difusor y cazoleta de 14 mm"]
    ]
  },
  {
    id: "nomada",
    nombre: "Nómada",
    subtitulo: "Pipa de silicona irrompible",
    categoria: "silicona",
    precio: 24.9,
    etiqueta: "Indestructible",
    material: "Silicona de grado alimentario",
    medidas: "11 cm de largo · 70 g",
    imagen: "assets/img/06-nomada.webp",
    imagenDescripcion:
      "Pipa de silicona mate en verde bosque con la cazoleta de acero inoxidable desmontada y colocada al lado, sobre fondo color hueso. Se aprecia la textura suave y flexible del material. Luz difusa y sombra de contacto ligera.",
    resumen:
      "Se dobla, se cae, se pisa y sigue entera. Se lava en el lavavajillas.",
    descripcion:
      "Silicona de grado alimentario, la misma que se usa en moldes de horno: aguanta de -40 °C a 230 °C, no se raja y no absorbe olores. La cazoleta de acero inoxidable se saca en un segundo para limpiarla, y la pipa entera se puede meter en el lavavajillas. Es la que te llevas de camping o a la playa sin miedo.",
    specs: [
      ["Material", "Silicona platino de grado alimentario"],
      ["Largo", "11 cm"],
      ["Peso", "70 g"],
      ["Rango térmico", "-40 °C a 230 °C"],
      ["Cazoleta", "Acero inoxidable desmontable"],
      ["Limpieza", "Apta para lavavajillas"]
    ]
  },
  {
    id: "kit-esencial",
    nombre: "Kit Esencial",
    subtitulo: "Grinder, tarro y limpieza",
    categoria: "accesorios",
    precio: 39.9,
    precioAntes: 52.0,
    etiqueta: "Pack ahorro",
    material: "Aluminio, vidrio y corcho",
    medidas: "Grinder de 55 mm · tarro de 100 ml",
    imagen: "assets/img/07-kit-esencial.webp",
    imagenDescripcion:
      "Bodegón cenital de un kit de accesorios sobre superficie color hueso: grinder de aluminio de cuatro piezas abierto para ver los dientes, tarro de cristal pequeño con tapa de corcho, herramienta de limpieza de acero y una funda de microfibra doblada. Composición ordenada y luz difusa.",
    resumen:
      "Todo lo que necesitas alrededor de la pipa, en un solo pack y más barato.",
    descripcion:
      "El grinder es de cuatro piezas con tamiz y bandeja de recogida, dientes en diamante y tapa imantada. El tarro de cristal lleva junta de silicona bajo el corcho para mantener la humedad estable. Se completa con una herramienta de acero para vaciar cazoletas y una funda de microfibra que sirve tanto de bolsa de transporte como de paño de limpieza.",
    specs: [
      ["Grinder", "Aluminio de 4 piezas, 55 mm, con tamiz"],
      ["Tarro", "Vidrio de 100 ml con tapa de corcho y junta"],
      ["Herramienta", "Acero inoxidable, 12 cm"],
      ["Funda", "Microfibra 20 × 15 cm"],
      ["Ahorro", "12 € frente a comprarlo por separado"],
      ["Ideal para", "Regalo o primer equipo"]
    ]
  }
];

const CATEGORIAS = [
  { id: "todos", nombre: "Todo el catálogo" },
  { id: "vidrio", nombre: "Vidrio" },
  { id: "agua", nombre: "Pipas de agua" },
  { id: "madera", nombre: "Madera" },
  { id: "metal", nombre: "Metal" },
  { id: "silicona", nombre: "Silicona" },
  { id: "accesorios", nombre: "Accesorios" }
];
