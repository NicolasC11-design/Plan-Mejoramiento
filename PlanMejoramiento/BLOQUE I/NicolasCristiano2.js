let NicolasCristiano1 = prompt("Ingrese primer valor:");
let NicolasCristiano2 = prompt("Ingrese segundo valor:");

let Nicolas1 = parseInt(NicolasCristiano1, 10);
let Nicolas2 = parseInt(NicolasCristiano2, 10);

if (isNaN(Nicolas1) || isNaN(Nicolas2)) {
alert("Por favor ingrese números válidos");
} else {
let NicolasC = Nicolas1 + Nicolas2;
alert(`El resultado de ${Nicolas1} + ${Nicolas2} = ${NicolasC}`);
}