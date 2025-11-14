let NicolasEstudiantes = [
{ nombre: "Carlos", aprobado: true },
{ nombre: "Elena", aprobado: true },
{ nombre: "Pedro", aprobado: true }
];

let NicolasTodosAprobados = NicolasEstudiantes.every(NicolasEstudiante => NicolasEstudiante.aprobado === true);
console.log(NicolasTodosAprobados);

NicolasEstudiantes[1].aprobado = false;

NicolasTodosAprobados = NicolasEstudiantes.every(NicolasEstudiante=> NicolasEstudiante.aprobado === true);
console.log(NicolasTodosAprobados);


let NicolasEdades = [18, 22, 35, 19];
let NicolasTodosMayoresDeEdad = NicolasEdades.every(NicolasEdad=> NicolasEdad >= 18);
console.log(NicolasTodosMayoresDeEdad);
