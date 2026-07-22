const fs = require("fs");

const listaObjetosCercanos = fs.readFileSync("./datos/objetos_cercanos.json", "utf8");
console.log(listaObjetosCercanos);
console.log(typeof listaObjetosCercanos);