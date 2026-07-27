v0.1

Se creó la estructura.

Se definió la metodología.

Se redactó el planteamiento del problema.

--------------------------------
v0.2

# CHANGELOG

## [2026-07-21]

### Agregado

- Se completó el algoritmo de la Funcionalidad 001.
- Se creó el archivo `datos/objetos_cercanos.json`.
- Se creó el script `scripts/consulta_objetos_cercanos.js`.
- Se inicializó el proyecto como aplicación Node.js mediante `package.json`.

### Decisiones de diseño

- El desarrollo iniciará utilizando un archivo JSON de prueba antes de consumir la API de la NASA.
- El archivo de datos se almacenará en `datos/objetos_cercanos.json`.
- El script principal de la Funcionalidad 001 será `scripts/consulta_objetos_cercanos.js`.
- La colección de objetos se almacenará en la variable `listaObjetosCercanos`.
- El candidato durante la búsqueda se almacenará en la variable `objetoMasCercano`.
- El algoritmo iniciará tomando el primer objeto como referencia y recorrerá el arreglo desde el segundo elemento.
- Para la primera versión se utilizará lectura síncrona del archivo JSON con el objetivo de simplificar el desarrollo y validar el algoritmo.
- Se decidió adoptar la filosofía del proyecto: **"Primero hacer que funcione. Después refactorizar."**

### Aprendizaje

- Se estudió la estructura de la instrucción `const fs = require("fs");`.
- Se realizó la primera consulta a la documentación oficial de Node.js.
- Se comprendió el concepto de rutas relativas entre carpetas del proyecto.

____

## [2026-07-25]

### Agregado

- Se consolidó la comprensión de `JSON.parse()` como mecanismo para convertir un texto JSON en estructuras de datos de JavaScript.
- Se estudió la diferencia conceptual entre un **Array** y un **Objeto**.
- Se identificó que `objetosCercanos` es un **Array** cuyos elementos son **Objetos**.
- Se aprendió a acceder a un objeto mediante su índice (`objetosCercanos[0]`).
- Se aprendió a acceder a las propiedades de un objeto utilizando el operador punto (`objetosCercanos[0].nombre` y `objetosCercanos[0].distancia`).
- Se realizó una introducción al funcionamiento del ciclo `for`.
- Se comprendió el propósito de las tres partes del `for`: inicialización, condición y actualización.
- Se estudió la propiedad `.length` para obtener la cantidad de elementos de un arreglo.
- Se diseñó el algoritmo para encontrar el objeto con la menor distancia antes de comenzar su implementación.
- Se comprendió la diferencia entre el directorio de trabajo (`process.cwd()`) y la ubicación del archivo JavaScript al utilizar rutas relativas.
- Se resolvió el error `ENOENT` ajustando la ruta del archivo JSON.