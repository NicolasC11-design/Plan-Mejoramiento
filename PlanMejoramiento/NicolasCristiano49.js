let NicolasUsuarios = [
{ id: 1, nombre: "Ana", activo: true },
{ id: 2, nombre: "Juan", activo: false },
{ id: 3, nombre: "María", activo: true }
];

let NicolasUsuarioActivo = NicolasUsuarios.find(NicolasUsuario =>NicolasUsuario.activo === true);
console.log(NicolasUsuarioActivo);

let NicolasUsuarioInexistente = NicolasUsuarios.find(NicolasUsuario=> NicolasUsuario.id === 99);
console.log(NicolasUsuarioInexistente);

let NicolasPrimerNumeroPar = [1, 3, 4, 5, 6].find(NicolasNumm=> NicolasNumm % 2 === 0);
console.log(NicolasPrimerNumeroPar);
