class NicolasAuto {
constructor(NicolasMarca, NicolasModelo) {
this.NicolasMarca = NicolasMarca;
this.NicolasModelo = NicolasModelo;
}

NicolasObtenerDescripcion() {
return `Marca: ${this.NicolasMarca}, Modelo: ${this.NicolasModelo}`;
}
}

const NicolasMiAuto = new NicolasAuto("Toyota", "Corolla");
console.log(NicolasMiAuto.NicolasObtenerDescripcion());


export default NicolasAuto;