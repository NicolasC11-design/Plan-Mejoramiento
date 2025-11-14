class NicolasGestionTareas {
constructor() {
this.NicolasTareas = [];
}

NicolasAgregar(NicolasTarea) {
this.NicolasTareas.push(NicolasTarea);
console.log(`Tarea agregada: "${NicolasTarea}"`);
}

NicolasCompletar(NicolasIndice) {
if (NicolasIndice >= 0 && NicolasIndice < this.NicolasTareas.length) {
this.NicolasTareas[NicolasIndice] = "7 " + this.NicolasTareas[NicolasIndice];
console.log("Tarea marcada como completada");
} else {
console.log("Índice inválido");
}
}

NicolasObtenerEstadisticas() {
const NicolasTotal = this.NicolasTareas.length;
const NicolasCompletadas = this.NicolasTareas.filter(
t => t.startsWith("7")
).length;
const Nicolaspendientes = NicolasTotal - NicolasCompletadas;

return { NicolasTotal, NicolasCompletadas, Nicolaspendientes };
}

NicolasMostrar() {
console.log("\n=== LISTA DE TAREAS ===");
this.NicolasTareas.forEach((NicolasTarea, i) => {
console.log(`${i}. ${NicolasTarea}`);
});
}
}