
// npm install prompt-sync

const prompt = require("prompt-sync")();

// Productos 
const productos = {
  1: { nombre: "Papas fritas", precio: 17 },
  2: { nombre: "Vaso de frutas", precio: 25 },
  3: { nombre: "Jugo de naranja", precio: 30 },
  4: { nombre: "Agua de Jamaica", precio: 15 },
  5: { nombre: "Torta de Jamón", precio: 25 },
};

const IVA = 0.16;
let carrito = []; 

function mostrarMenu() {
  console.log("\n--- Bienvenido al Kiosko ---");
  for (const [clave, prod] of Object.entries(productos)) {
    console.log(`${clave}. ${prod.nombre} - $${prod.precio}`);
  }
  console.log("0. Terminar compra");
}


while (true) {
  mostrarMenu();
  let opcion = parseInt(prompt("Seleccione un producto (0 para terminar): "));

  if (isNaN(opcion)) {
    console.log(" Ingrese un número válido.");
    continue;
  }

  if (opcion === 0) {
    break;
  } else if (productos[opcion]) {
    let cantidad = parseInt(
      prompt(`Ingrese cantidad de '${productos[opcion].nombre}': `)
    );

    if (isNaN(cantidad) || cantidad < 1) {
      console.log("Cantidad inválida.");
      continue;
    }

    carrito.push({
      nombre: productos[opcion].nombre,
      precio: productos[opcion].precio,
      cantidad: cantidad,
      total: productos[opcion].precio * cantidad,
    });

    console.log(
      `Agregado: ${cantidad} x ${productos[opcion].nombre} = $${productos[opcion].precio * cantidad}`
    );
  } else {
    console.log("Opción no válida.");
  }
}


let subtotal = carrito.reduce((acc, item) => acc + item.total, 0);
let totalIVA = subtotal * IVA;
let total = subtotal + totalIVA;


console.log("\n--- Ticket de compra ---");
console.log("Producto              Cant.   P.Unit   Total");
console.log("------------------------------------------------");

carrito.forEach((item) => {
  console.log(
    `${item.nombre.padEnd(20)} ${item.cantidad
      .toString()
      .padEnd(6)} $${item.precio.toString().padEnd(6)} $${item.total}`
  );
});

console.log("------------------------------------------------");
console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(`IVA (16%): $${totalIVA.toFixed(2)}`);
console.log(`TOTAL: $${total.toFixed(2)}`);
console.log("\n¡Gracias por su compra!");

