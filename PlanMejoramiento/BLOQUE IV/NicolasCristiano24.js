class NicolasAuto {
constructor(NicolasMarca, NicolasVelocidadInicial) {
this.NicolasMarca = NicolasMarca;
this._NicolasVelocidad = NicolasVelocidadInicial;
}

set NicolasVelocidad(NicolasValor) {
if (NicolasValor >= 0) {
this._NicolasVelocidad = NicolasValor;
} else {
console.log("Error: Velocidad no puede ser negativa");
}
}

get NicolasVelocidad() {
return this._NicolasVelocidad;
}
}

const carro = new NicolasAuto("Ford", 80);
console.log("Velocidad:", carro.NicolasVelocidad); 
carro.NicolasVelocidad = 120; 
carro.NicolasVelocidad = -50; 