class NicolasBaseDeDatos {
constructor(NicolasUrl) {
if (NicolasBaseDeDatos.instancia) {
return NicolasBaseDeDatos.instancia;
}

this.NicolasUrl = NicolasUrl;
this.conectado = true;
NicolasBaseDeDatos.instancia = this;
}
}

const Nicolasdb1 = new NicolasBaseDeDatos("servidor_prod");
const Nicolasdb2 = new NicolasBaseDeDatos("servidor_test");

console.log("URL db1:", Nicolasdb1.NicolasUrl); 
console.log("URL db2:", Nicolasdb2.NicolasUrl); 
console.log("¿Misma instancia?", Nicolasdb1 === Nicolasdb2); 