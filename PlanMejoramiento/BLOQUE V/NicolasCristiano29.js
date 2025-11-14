class NicolasAuto {
constructor(NicolasMarca, NicolasModelo) {
this.NicolasMarca = NicolasMarca;
this.NicolasModelo = NicolasModelo;
}

NicolasObtenerDescripcion() {
return `${this.NicolasMarca} ${this.NicolasModelo}`;
}
}

export default NicolasAuto;