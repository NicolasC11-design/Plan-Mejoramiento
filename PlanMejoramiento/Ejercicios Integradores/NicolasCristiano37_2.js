const NicolasTienda = new NicolasInventario();

NicolasTienda.agregar(new NicolasProductoElectronico("Laptop", 1200, 5, 24));
NicolasTienda.agregar(new NicolasProductoElectronico("Mouse", 25, 20, 12));

NicolasTienda.agregar(new NicolasProductoAlimenticio("Leche", 3, 50, "2024-12-31"));
NicolasTienda.agregar(new NicolasProductoAlimenticio("Pan", 2, 30, "2024-12-15"));

const NicolasElectronicos = NicolasTienda.NicolasBuscarPorCategoria("Electrónico");
console.log("\n=== PRODUCTOS ELECTRÓNICOS ===");
NicolasElectronicos.forEach(p => {
console.log(`${p.NicolasNombre} - $${p.NicolasPrecio} - Stock: ${p.NicolasCantidad}`);
console.log(`Garantía: ${p.NicolasGarantiaMeses} meses`);
console.log(`Valor total: $${p.NicolasValorTotal()}\n`);
});

const NicolasValorTotal = NicolasTienda.Nicolasproductos.reduce(
(Nicolassum, NicolasP) => Nicolassum + NicolasP.NicolasValorTotal(), 0
);
console.log(`Valor total del inventario: $${NicolasValorTotal}`);