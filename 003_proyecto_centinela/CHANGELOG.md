v0.1

Se creó la estructura.

Se definió la metodología.

Se redactó el planteamiento del problema.

--------------------------------
v0.2

## [2026-07-21]

### Agregado

- Se definió la metodología de trabajo del Proyecto Centinela.
- Se completó el algoritmo de la Funcionalidad 001.
- Se creó la estructura inicial del proyecto.
- Se creó el archivo `datos/objetos_cercanos.json`.
- Se creó el script `scripts/consulta_objetos_cercanos.js`.

### Diseño

- Se decidió utilizar un archivo JSON como fuente de datos durante la fase de desarrollo.
- Se acordó utilizar una variable `listaObjetosCercanos` para almacenar la colección de objetos.
- Se acordó utilizar una variable `objetoMasCercano` para almacenar el candidato más cercano durante el recorrido del algoritmo.

____
## [2026-07-22]

### Agregado

- Se implementó la lectura del archivo `objetos_cercanos.json` mediante `fs.readFileSync()`.
- Se verificó que `readFileSync()` devuelve un valor de tipo `string` cuando se utiliza la codificación `utf8`.
- Se realizó una introducción al uso de `JSON.parse()` para convertir el contenido JSON en estructuras de datos de JavaScript.

### Aprendizaje

- Se comprendió la diferencia entre el directorio de trabajo (`process.cwd()`) y la ubicación del archivo JavaScript al utilizar rutas relativas.
- Se resolvió el error `ENOENT` ajustando la ruta del archivo JSON.