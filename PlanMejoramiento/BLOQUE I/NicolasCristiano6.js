const NicolasTI = 0.15;

let NicolasPS = prompt("Ingrese el precio:");
let NicolasP = Number(NicolasPS);

if (!isNaN(NicolasP)) {
let NicolasI = NicolasP * NicolasTI;
let NicolasT = NicolasP + NicolasI;

console.log("Precio base:", NicolasP);
console.log("Impuesto (15%):", NicolasI.toFixed(2));
console.log("Total a pagar:", NicolasT.toFixed(2));
} else {
console.log("Error: Entrada inválida");
}