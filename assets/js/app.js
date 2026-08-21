/* Raíz & Vidrio — lógica de la tienda.
   Estado en memoria + localStorage. Sin dependencias externas. */

(function () {
  "use strict";

  var CLAVE_EDAD = "rv_edad_verificada";
  var CLAVE_CARRITO = "rv_carrito";

  var carrito = leer(CLAVE_CARRITO, []);
  var filtroActivo = "todos";

  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------- Almacenamiento tolerante a fallos ---------- */

  function leer(clave, porDefecto) {
    try {
      var crudo = localStorage.getItem(clave);
      return crudo ? JSON.parse(crudo) : porDefecto;
    } catch (e) {
      return porDefecto;
    }
  }

  function guardar(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch (e) {
      /* Modo privado o almacenamiento bloqueado: seguimos solo en memoria. */
    }
  }

  /* ---------- Utilidades ---------- */

  var formatoEuro = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

  function precio(valor) { return formatoEuro.format(valor); }

  function buscarProducto(id) {
    for (var i = 0; i < PRODUCTOS.length; i++) {
      if (PRODUCTOS[i].id === id) return PRODUCTOS[i];
    }
    return null;
  }

  var temporizadorBrindis;
  function avisar(mensaje) {
    var brindis = $("#brindis");
    brindis.textContent = mensaje;
    brindis.classList.add("visible");
    clearTimeout(temporizadorBrindis);
    temporizadorBrindis = setTimeout(function () {
      brindis.classList.remove("visible");
    }, 2600);
  }

  /* ---------- Verificación de edad ---------- */

  function iniciarPuerta() {
    var puerta = $("#puerta");
    if (leer(CLAVE_EDAD, false) === true) {
      puerta.remove();
      return;
    }
    puerta.hidden = false;
    document.body.classList.add("sin-scroll");

    $("#puerta-si").addEventListener("click", function () {
      guardar(CLAVE_EDAD, true);
      puerta.remove();
      document.body.classList.remove("sin-scroll");
    });

    $("#puerta-no").addEventListener("click", function () {
      $("#puerta-rechazo").classList.remove("oculto");
      $("#puerta-si").disabled = true;
      $("#puerta-no").disabled = true;
    });
  }

  /* ---------- Catálogo ---------- */

  function pintarFiltros() {
    var contenedor = $("#filtros");
    contenedor.innerHTML = "";
    CATEGORIAS.forEach(function (categoria) {
      var boton = document.createElement("button");
      boton.className = "filtro";
      boton.type = "button";
      boton.textContent = categoria.nombre;
      boton.setAttribute("aria-pressed", String(categoria.id === filtroActivo));
      boton.addEventListener("click", function () {
        filtroActivo = categoria.id;
        pintarFiltros();
        pintarCatalogo();
      });
      contenedor.appendChild(boton);
    });
  }

  function pintarCatalogo() {
    var grid = $("#catalogo-grid");
    grid.innerHTML = "";

    PRODUCTOS.filter(function (p) {
      return filtroActivo === "todos" || p.categoria === filtroActivo;
    }).forEach(function (producto) {
      grid.appendChild(crearTarjeta(producto));
    });
  }

  function crearTarjeta(producto) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    var insignia = producto.etiqueta
      ? '<span class="tarjeta__insignia">' + producto.etiqueta + "</span>"
      : "";
    var antes = producto.precioAntes
      ? "<s>" + precio(producto.precioAntes) + "</s>"
      : "";

    tarjeta.innerHTML =
      '<figure class="tarjeta__figura">' +
        insignia +
        '<img src="' + producto.imagen + '" width="640" height="640" loading="lazy" alt="' + producto.imagenDescripcion + '">' +
      "</figure>" +
      '<div class="tarjeta__cuerpo">' +
        '<h3 class="tarjeta__titulo">' + producto.nombre + "</h3>" +
        '<p class="tarjeta__sub">' + producto.subtitulo + "</p>" +
        '<p class="tarjeta__resumen">' + producto.resumen + "</p>" +
        '<div class="tarjeta__precio"><strong>' + precio(producto.precio) + "</strong>" + antes + "</div>" +
        '<div class="tarjeta__acciones">' +
          '<button class="btn btn--fantasma" data-ver="' + producto.id + '">Ver ficha</button>' +
          '<button class="btn btn--primario" data-anadir="' + producto.id + '">Añadir</button>' +
        "</div>" +
      "</div>";

    tarjeta.querySelector("[data-ver]").addEventListener("click", function () {
      abrirModal(producto.id);
    });
    tarjeta.querySelector("[data-anadir]").addEventListener("click", function () {
      anadir(producto.id);
    });

    return tarjeta;
  }

  /* ---------- Ficha de producto ---------- */

  function abrirModal(id) {
    var producto = buscarProducto(id);
    if (!producto) return;

    var especificaciones = producto.specs.map(function (par) {
      return '<li><span class="clave">' + par[0] + '</span><span class="valor">' + par[1] + "</span></li>";
    }).join("");

    var antes = producto.precioAntes ? "<s>" + precio(producto.precioAntes) + "</s>" : "";

    $("#modal-contenido").innerHTML =
      '<figure class="modal__figura">' +
        '<img src="' + producto.imagen + '" width="640" height="640" alt="' + producto.imagenDescripcion + '">' +
      "</figure>" +
      '<div class="modal__detalle">' +
        '<h2 id="modal-titulo">' + producto.nombre + "</h2>" +
        '<p class="modal__sub">' + producto.subtitulo + "</p>" +
        '<p class="modal__precio">' + precio(producto.precio) + antes + "</p>" +
        '<p class="modal__descripcion">' + producto.descripcion + "</p>" +
        '<div class="foto-nota">' +
          "<strong>Qué muestra la foto</strong>" +
          "<p>" + producto.imagenDescripcion + "</p>" +
        "</div>" +
        '<ul class="especificaciones">' + especificaciones + "</ul>" +
        '<button class="btn btn--primario btn--bloque" data-anadir-modal="' + producto.id + '">Añadir al carrito · ' + precio(producto.precio) + "</button>" +
      "</div>";

    $("#modal-contenido").querySelector("[data-anadir-modal]").addEventListener("click", function () {
      anadir(producto.id);
      cerrarModal();
    });

    $("#modal").classList.remove("oculto");
    document.body.classList.add("sin-scroll");
  }

  function cerrarModal() {
    $("#modal").classList.add("oculto");
    if ($("#panel-carrito").classList.contains("oculto")) {
      document.body.classList.remove("sin-scroll");
    }
  }

  /* ---------- Carrito ---------- */

  function anadir(id) {
    var linea = null;
    for (var i = 0; i < carrito.length; i++) {
      if (carrito[i].id === id) { linea = carrito[i]; break; }
    }
    if (linea) {
      linea.cantidad += 1;
    } else {
      carrito.push({ id: id, cantidad: 1 });
    }
    guardar(CLAVE_CARRITO, carrito);
    pintarCarrito();
    avisar(buscarProducto(id).nombre + " añadido al carrito");
  }

  function cambiarCantidad(id, delta) {
    carrito = carrito.map(function (linea) {
      if (linea.id === id) linea.cantidad += delta;
      return linea;
    }).filter(function (linea) {
      return linea.cantidad > 0;
    });
    guardar(CLAVE_CARRITO, carrito);
    pintarCarrito();
  }

  function quitar(id) {
    carrito = carrito.filter(function (linea) { return linea.id !== id; });
    guardar(CLAVE_CARRITO, carrito);
    pintarCarrito();
  }

  function total() {
    return carrito.reduce(function (suma, linea) {
      var producto = buscarProducto(linea.id);
      return producto ? suma + producto.precio * linea.cantidad : suma;
    }, 0);
  }

  function unidades() {
    return carrito.reduce(function (suma, linea) { return suma + linea.cantidad; }, 0);
  }

  function pintarCarrito() {
    var lineas = $("#carrito-lineas");
    lineas.innerHTML = "";

    if (carrito.length === 0) {
      lineas.innerHTML = '<p class="vacio">Todavía no has añadido nada.</p>';
    } else {
      carrito.forEach(function (item) {
        var producto = buscarProducto(item.id);
        if (!producto) return;

        var fila = document.createElement("div");
        fila.className = "linea-carrito";
        fila.innerHTML =
          '<img src="' + producto.imagen + '" alt="" loading="lazy">' +
          "<div>" +
            '<div class="linea-carrito__nombre">' + producto.nombre + "</div>" +
            '<div class="linea-carrito__precio">' + precio(producto.precio) + " · unidad</div>" +
            '<div class="cantidad">' +
              '<button type="button" data-menos aria-label="Quitar una unidad">−</button>' +
              "<span>" + item.cantidad + "</span>" +
              '<button type="button" data-mas aria-label="Añadir una unidad">+</button>' +
            "</div>" +
          "</div>" +
          "<div>" +
            "<div>" + precio(producto.precio * item.cantidad) + "</div>" +
            '<button class="linea-carrito__quitar" type="button" data-quitar>Quitar</button>' +
          "</div>";

        fila.querySelector("[data-menos]").addEventListener("click", function () { cambiarCantidad(item.id, -1); });
        fila.querySelector("[data-mas]").addEventListener("click", function () { cambiarCantidad(item.id, 1); });
        fila.querySelector("[data-quitar]").addEventListener("click", function () { quitar(item.id); });

        lineas.appendChild(fila);
      });
    }

    $("#carrito-total").textContent = precio(total());
    $("#carrito-cuenta").textContent = String(unidades());
    $("#finalizar").disabled = carrito.length === 0;
  }

  function abrirCarrito() {
    pintarCarrito();
    $("#panel-carrito").classList.remove("oculto");
    document.body.classList.add("sin-scroll");
  }

  function cerrarCarrito() {
    $("#panel-carrito").classList.add("oculto");
    if ($("#modal").classList.contains("oculto")) {
      document.body.classList.remove("sin-scroll");
    }
  }

  /* ---------- Arranque ---------- */

  function iniciar() {
    iniciarPuerta();
    pintarFiltros();
    pintarCatalogo();
    pintarCarrito();

    $("#anio").textContent = String(new Date().getFullYear());

    $("#abrir-carrito").addEventListener("click", abrirCarrito);
    $("#carrito-cerrar").addEventListener("click", cerrarCarrito);
    $("#carrito-velo").addEventListener("click", cerrarCarrito);
    $("#modal-cerrar").addEventListener("click", cerrarModal);

    $("#modal").addEventListener("click", function (evento) {
      if (evento.target === this) cerrarModal();
    });

    $("#finalizar").addEventListener("click", function () {
      avisar("Demo: aquí empezaría el pago y la verificación de edad y destino.");
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") {
        cerrarModal();
        cerrarCarrito();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
