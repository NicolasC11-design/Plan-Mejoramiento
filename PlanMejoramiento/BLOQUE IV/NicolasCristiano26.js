class NicolasDireccion {
constructor(NicolasCalle, NicolasCodigoPostal) {
this.NicolasCalle = NicolasCalle;
this.NicolasCodigoPostal = NicolasCodigoPostal;
}
}

class NicolasCliente {
constructor(NicolasNombre, NicolasDireccion) {
this.NicolasNombre = NicolasNombre;
this.NicolasDireccion = NicolasDireccion;
}

NicolasMostrarUbicacion() {
console.log(`${this.NicolasNombre} vive en:
${this.NicolasDireccion.Calle},
CP ${this.NicolasDireccion.CodigoPostal}`);
}
}

const NicolasMiDireccion = new NicolasDireccion(
"Avenida Central 456", "10101"
);
const nicolas = new NicolasCliente("Nicolas Cristiano", NicolasMiDireccion);
nicolas.NicolasMostrarUbicacion();