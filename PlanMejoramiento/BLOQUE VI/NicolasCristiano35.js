import fs from 'fs';

const NicolasArchivo = "NicolasCristiano31.txt";

if (fs.existsSync(NicolasArchivo)) {
try {
fs.unlinkSync(NicolasArchivo);
console.log(`Archivo '${NicolasArchivo}' eliminado exitosamente`);
} catch (err) {
console.error("Error al eliminar:", err);
}
} else {
console.log(`El archivo '${NicolasArchivo}' no existe`);
}