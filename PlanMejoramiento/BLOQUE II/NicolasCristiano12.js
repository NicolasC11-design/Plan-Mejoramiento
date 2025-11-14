let NicolasM = [
[1, 2, 3],
[4, 5, 6],
[7, 8, 9]
];

function NicolasImprimirMatriz(NicolasARR) {
for (let i = 0; i < NicolasARR.length; i++) {
for (let j = 0; j < NicolasARR[i].length; j++) {
console.log(`[${i}][${j}] = ${NicolasARR[i][j]}`);
}
}
}

NicolasImprimirMatriz(NicolasM);