function NicolasEsMayorDeEdad(NicolasEdad) {
if (NicolasEdad >= 18) {
return true;
} else {
return false;
}
}

function NicolasEsMayorDeEdadSimple(NicolasEdad) {
return NicolasEdad >= 18;
}

console.log("Edad 20:", NicolasEsMayorDeEdad(20)); 
console.log("Edad 16:", NicolasEsMayorDeEdad(16)); 