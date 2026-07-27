const fs = require("fs");

const listaObjetosCercanos = fs.readFileSync(
    "./datos/objetos_cercanos.json",
    "utf8"
);

const objetosCercanos = JSON.parse(listaObjetosCercanos);

console.log(listaObjetosCercanos);
console.log(typeof listaObjetosCercanos);

for (let i = 0; i < objetosCercanos.length; i++) {
    const objeto = objetosCercanos[i];

    console.log(`Nombre: ${objeto.nombre}`);
    console.log(`Distancia: ${objeto.distancia} km`);
}