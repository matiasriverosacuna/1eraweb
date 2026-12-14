const productos = [
  {
    nombre: "Mesa de centro de vidrio",
    precio: 50,
    medidas: "50 x 60 cm, 40 cm de alto",
    material: "Vidrio y plástico",
    estado: "Nueva",
    imagen: "img/mesa.png",
    enlacePago: "https://buy.stripe.com/test_6oU4gz3Lt003aoo9OXgbm00"
  }
];

const contenedor = document.getElementById("productos");

productos.forEach(p => {
  contenedor.innerHTML += `
    <div class="tarjeta">
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>${p.material} · ${p.medidas} · ${p.estado}</p>
      <p class="precio">€${p.precio}</p>
      <a href="${p.enlacePago}">Comprar</a>
    </div>`;
});