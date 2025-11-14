let NicolasNumeros = [10, 20, 30, 40];

NicolasNumeros.forEach(function(NicolasNumero, NicolasIndex) {
console.log(`El número en la posición ${NicolasIndex}
es ${NicolasNumero}`);
});

let NicolasProductos = [
{ NicolasNombre: "Laptop", NicolasPrecio: 1200 },
{ NicolasNombre: "Mouse", NicolasPrecio: 25 },
{ NicolasNombre: "Teclado", NicolasPrecio: 75 }
];

NicolasProductos.forEach(NicolasProducto => {
console.log(`Producto: ${NicolasProducto.NicolasNombre},
Precio: $${NicolasProducto.NicolasPrecio}`);
});
