let semana = 1;
const semanasDeseguimiento = 4;
let propuestasAtendidas = 0;

console.log("Seguimiento comunitario durante semanal");

while (semana <= semanasDeseguimiento) {
    
    console.log("Semana de seguimiento numero:", semana);

    propuestasAtendidas = propuestasAtendidas + 2;

    console.log("Propuestas atendidas hasta ahora:", propuestasAtendidas);

    semana++;
}

console.log("Seguimiento comunitario completado.");
console.log("Total de propuestas atendidas:", propuestasAtendidas);