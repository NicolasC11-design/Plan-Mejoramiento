let NicolasFrutas = ["Manzana", "Naranja", "Banana","Kiwi"];
NicolasFrutas.sort();
console.log(NicolasFrutas);

let NicolasNumeros = [40, 100, 1, 5, 25, 10];

NicolasNumeros.sort(function(a, b) {
return a - b;
});
console.log(NicolasNumeros);



NicolasNumeros.sort((a, b) => b - a);
console.log(NicolasNumeros);


let NicolasProductos = [
{ nombre: "Mouse", precio: 25 },
{ nombre: "Laptop", precio: 1200 },
{ nombre: "Teclado", precio: 75 }
];

NicolasProductos.sort((NicolasA, NicolasB) => NicolasA.precio - NicolasB.precio);
console.log(NicolasProductos);
