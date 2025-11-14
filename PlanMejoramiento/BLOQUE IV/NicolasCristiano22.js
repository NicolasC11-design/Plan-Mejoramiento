class NicolasVehiculoElectrico extends Auto {
constructor(NicolasMarca, NicolasModelo, NicolasAutonomia) {
super(NicolasMarca, NicolasModelo);
this.NicolasAutonomiaBateria = NicolasAutonomia;
}

NicolasmostrarInfo() {
return `${super.obtenerDescripcion()},
Autonomía: ${this.NicolasAutonomiaBateria} km`;
}
}

const tesla = new NicolasVehiculoElectrico(
"Tesla", "Model 3", 500
);
console.log(tesla.NicolasmostrarInfo());