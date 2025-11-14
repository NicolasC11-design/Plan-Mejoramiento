let NicolasP = ["El Quijote", "100 Años de Soledad", "Fahrenheit 451"];
console.log("Libros iniciales:", NicolasP.length); 


NicolasP.push("Moby Dick");
console.log("Después de push:", NicolasP.length); 
console.log("Libros:", NicolasP);


let NicolasLEliminado = NicolasP.pop();
console.log("Libro removido:", NicolasLEliminado); 
console.log("Libros finales:", NicolasP.length); 