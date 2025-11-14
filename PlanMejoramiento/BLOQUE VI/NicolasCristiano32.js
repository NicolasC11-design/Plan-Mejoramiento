import fs from 'fs';

const NicolasNuevaLinea =
"--- Nueva entrada: Verificación OK\n";

fs.appendFile('NicolasCristiano31.txt', NicolasNuevaLinea, (err) => {
if (err) {
console.error("Error:", err);
return;
}
console.log("Dato agregado (APPEND)");
});