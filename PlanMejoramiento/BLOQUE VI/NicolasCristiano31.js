import fs from 'fs';

const NicolasFecha = new Date().toISOString();
const NicolasContenido = `Log creado: ${NicolasFecha}\n`;

fs.writeFile('NicolasCristiano31.txt', NicolasContenido, (err) => {
if (err) {
console.error("Error:", err);
return;
}
console.log("Archivo creado exitosamente (CREATE)");
});