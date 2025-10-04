let carrito = [];
let total = 0;

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  mostrarCarrito();
}

function mostrarCarrito() {
  const lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";
  total = 0;
  carrito.forEach((item, index) => {
    total += item.precio;
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio.toLocaleString()} COP `;
    
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.onclick = () => eliminarDelCarrito(index);
    
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
  document.getElementById("total").textContent = `Total: $${total.toLocaleString()} COP`;
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  mostrarCarrito();
}

function mostrarOpcionesPago() {
  document.getElementById("opcionesPago").style.display = "block";
}

function pagoEfectivo() {
  alert("Has elegido pagar en efectivo contra entrega. ¡Gracias por tu compra!");
}

function verPedidos() {
  document.getElementById("perfilInfo").innerHTML = "<p>Aquí aparecerán tus pedidos realizados.</p>";
}

function agregarCuenta() {
  document.getElementById("perfilInfo").innerHTML = "<p>Función para agregar cuenta próximamente.</p>";
}
