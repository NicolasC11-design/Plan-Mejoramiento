export class NicolasEstudiante {
constructor(NicolasNombre, NicolasCalificaciones) {
this.NicolasNombre = NicolasNombre;
this.NicolasCalificaciones = NicolasCalificaciones;
}

NicolasPromedio() {
const NicolasSuma = this.NicolasCalificaciones.reduce(
(NicolasACC, NicolasCal) => NicolasACC + NicolasCal, 0
);
return (NicolasSuma / this.NicolasCalificaciones.length).toFixed(2);
}
}

export class NicolasRegistroEstudiantes {
constructor() {
this.NicolasEstudiantes = [];
}

NicolasAgregar(NicolasEstudiante) {
this.NicolasEstudiantes.push(NicolasEstudiante);
}

NicolasBuscar(NicolasNombre) {
return this.NicolasEstudiantes.find(e => e.NicolasNombre === NicolasNombre);
}

NicolasPromedioGeneral() {
const NicolasPromedios = this.NicolasEstudiantes.map(e =>
parseFloat(e.NicolasPromedio())
);
const NicolasSuma = NicolasPromedios.reduce((NicolasA, NicolasB) => NicolasA + NicolasB, 0);
return (NicolasSuma / NicolasPromedios.length).toFixed(2);
}

Nicolas_aJSON() {
return JSON.stringify(this.NicolasEstudiantes, null, 2);
}
}