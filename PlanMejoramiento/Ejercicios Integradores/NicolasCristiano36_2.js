const NicolasMisTareas = new NicolasGestionTareas();

NicolasMisTareas.agregar("Estudiar JavaScript");
NicolasMisTareas.agregar("Hacer ejercicio");
NicolasMisTareas.agregar("Preparar presentación");

NicolasMisTareas.mostrar();

NicolasMisTareas.completar(0);

NicolasMisTareas.mostrar();

const NicolasStats = NicolasMisTareas.obtenerEstadisticas();
console.log("\n=== ESTADÍSTICAS ===");
console.log(`Total: ${NicolasStats.total}`);
console.log(`Completadas: ${NicolasStats.completadas}`);
console.log(`Pendientes: ${NicolasStats.pendientes}`);