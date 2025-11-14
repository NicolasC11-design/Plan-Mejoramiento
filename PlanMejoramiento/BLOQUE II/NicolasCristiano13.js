let NicolasClientes = ["Cliente A", "Cliente B", "Cliente C"];
console.log("Cola inicial:", NicolasClientes);


let NicolasAtendido = NicolasClientes.shift();
console.log("Cliente atendido:", NicolasAtendido);
console.log("Cola después de shift:", NicolasClientes);


NicolasClientes.unshift("Cliente Prioritario");
console.log("Cola final:", NicolasClientes);