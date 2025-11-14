function NicolasClasificarTemperatura(NicolasFahrenheit) {
if (NicolasFahrenheit >= 14 && fahrenheit < 32) {
return "Temperatura baja";
} else if (NicolasFahrenheit >= 32 && NicolasFahrenheit < 68) {
return "Temperatura adecuada";
} else if (NicolasFahrenheit >= 68 && NicolasFahrenheit < 96) {
return "Temperatura alta";
} else {
return "Temperatura desconocida";
}
}

console.log(NicolasClasificarTemperatura(25)); 
console.log(NicolasClasificarTemperatura(50)); 
console.log(NicolasClasificarTemperatura(85)); 