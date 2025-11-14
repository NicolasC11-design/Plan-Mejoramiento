let NicolasPrecios = [10.50, 25.75, 5.20, 15.00];

let NicolasTotalPrecios =NicolasPrecios.reduce(function(NicolasAcumulador,NicolasPrecioActual)
 {return NicolasAcumulador + NicolasPrecioActual;}, 0); 

console.log(NicolasTotalPrecios);


let NicolasPalabras = ["Hola", "mundo", "JavaScript"];

let NicolasFraseCompleta = NicolasPalabras.reduce((NicolasAcumulador, NicolasPalabra) => NicolasAcumulador + " " + NicolasPalabra);
console.log(NicolasFraseCompleta);


let NicolasVotos = ['JavaScript', 'Python', 'JavaScript','C++', 'Python', 'JavaScript'];

let NicolasRecuentoVotos = NicolasVotos.reduce((NicolasAcc, NicolasVoto) =>{NicolasAcc[NicolasVoto] = (NicolasAcc[NicolasVoto] || 0) + 1;
    return NicolasAcc;}, {});
acumulador
console.log(NicolasRecuentoVotos);
