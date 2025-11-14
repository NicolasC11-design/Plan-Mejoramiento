let NicolasProductos = [
{ nombre: "Leche", agotado: true },
{ nombre: "Pan", agotado: false },
{ nombre: "Huevos", agotado: false }
];

let NicolasHayAgotados = NicolasProductos.some(NicolasProducto =>NicolasProducto.agotado === true);
console.log(NicolasHayAgotados);


let NicolasHayProductosCaros = NicolasProductos.some(NicolasProducto => NicolasProducto.precio >
100);
console.log(NicolasHayProductosCaros);


let NicolasNumeros = [10, 25, 30, 45];
let NicolasHayNumerosGrandes = NicolasNumeros.some(NicolasNum=> NicolasNum > 40);
console.log(NicolasHayNumerosGrandes);
