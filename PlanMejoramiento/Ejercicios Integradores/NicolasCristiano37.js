class NicolasProducto {
constructor(NicolasNombre, NicolasPrecio, cantidad) {
this.NicolasNombre = NicolasNombre;
this.NicolasPrecio = NicolasPrecio;
this.NicolasCantidad = NicolasCantidad;
}

NicolasValorTotal() {
return this.NicolasPrecio * this.NicolasCantidad;
}

static NicolasCategoriaBase() {
return "General";
}
}

class NicolasProductoElectronico extends NicolasProducto {
constructor(NicolasNombre, NicolasPrecio, NicolasCantidad, NicolasGarantia) {
super(NicolasNombre, NicolasPrecio, NicolasCantidad);
this.garantiaMeses = NicolasGarantia;
this.NicolasCategoria = "Electrónico";
}
}

class NicolasProductoAlimenticio extends NicolasProducto {
constructor(NicolasNombre, NicolasPrecio, NicolasCantidad, NicolasFecha) {
super(NicolasNombre, NicolasPrecio, NicolasCantidad);
this.NicolasFechaVencimiento = NicolasFecha;
this.NicolasCategoria = "Alimenticio";
}
}

class NicolasInventario {
constructor() {
this.NicolasProductos = [];
}

NicolasAgregar(NicolasProducto) {
this.NicolasProductos.push(NicolasProducto);
}

NicolasBuscarPorCategoria(NicolasCategoria) {
return this.NicolasProductos.filter(
p => p.NicolasCategoria === NicolasCategoria
);
}
}