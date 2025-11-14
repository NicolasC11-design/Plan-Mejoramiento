import fs from 'fs';

function NicolasActualizarContenido(NicolasNuevoContenido) {
fs.writeFile('NicolasCristiano31.txt', NicolasNuevoContenido, (err) => {
if (err) {
console.error("Error:", err);
return;
}
console.log("Archivo actualizado (UPDATE)");
});
}

const NicolasContenidoActualizado =
"Registro actualizado: " +
new Date().toLocaleString() + "\n";

NicolasActualizarContenido(NicolasContenidoActualizado);