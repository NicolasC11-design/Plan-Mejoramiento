class NicolasAuto {
constructor(NicolasMarca, NicolasModelo) {
this.NicolasMarca = NicolasMarca;
this.NicolasModelo = NicolasModelo;
}

static NicolasInformacionGeneral() {
return "Clase base para gestión de vehículos";
}
}

console.log(NicolasAuto.NicolasInformacionGeneral());

const NicolasCarro = new NicolasAuto("Ford", "Focus");        
