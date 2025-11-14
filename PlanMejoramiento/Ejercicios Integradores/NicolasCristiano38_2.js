import fs from 'fs';
import { NicolasEstudiante, NicolasRegistroEstudiantes } from './NicolasCristiano38.js';

const NicolasRegistro = new NicolasRegistroEstudiantes();


NicolasRegistro.agregar(new NicolasEstudiante("Ana", [85, 90, 88]));
NicolasRegistro.agregar(new NicolasEstudiante("Carlos", [78, 82, 80]));
NicolasRegistro.agregar(new NicolasEstudiante("María", [92, 95, 91]));


console.log("Promedio general del curso:",
NicolasRegistro.NicolasPromedioGeneral());


fs.writeFile(
'NicolasCristiano38.json',
NicolasRegistro.aJSON(),
(err) => {
if (err) {
console.error("Error al guardar:", err);
return;
}
console.log("Datos guardados exitosamente en NicolasCristiano38.json");
}
);


fs.readFile('NicolasCristiano38.json', 'utf8', (err, data) => {
if (err) {
console.log("Archivo no existe aún");
return;
}

const NicolasDatosEstudiantes = JSON.parse(data);
console.log("\nDatos cargados desde archivo:");
console.log(NicolasDatosEstudiantes);
});