const NicolasVerificarAcceso = (NicolasEdad) => NicolasEdad >= 18 ? "Permitido" :"Denegado";

console.log("17 años:",
NicolasVerificarAcceso(17));


console.log("35 años:",
NicolasVerificarAcceso(35));
