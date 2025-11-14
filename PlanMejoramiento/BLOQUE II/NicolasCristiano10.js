function NicolasSumaArreglo(NicolasARR) {
let NicolasS = 0;
for (let i = 0; i < NicolasARR.length; i++) {
NicolasS += NicolasARR[i];
}
return NicolasS;
}

let NicolasV = [100, 200, 300, 400, 500];
console.log("Total:", NicolasSumaArreglo(NicolasV));
