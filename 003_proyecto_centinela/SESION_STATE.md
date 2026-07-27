# SESSION STATE

Proyecto
Proyecto Centinela

Versión
0.1

Estado
🟢 En desarrollo

Fase actual
Desarrollo

Módulo actual
Obtención de datos NASA

Tarea actual
Implementar obtenerDatosNASA.js

Última sesión
2026-07-18

Próximo paso
Consumir la API de la NASA y almacenar los datos.

Observaciones

Sin bloqueos.

___

# SESSION STATE

## Estado del proyecto

Proyecto Centinela continúa desarrollando la Funcionalidad 001.

Pregunta que responde:

> ¿Cuál es el objeto más cercano a la Tierra hoy?

---

## Completado

- Planteamiento del problema.
- Justificación.
- Objetivo general.
- Alcance versión 1.0.
- Algoritmo general.
- Organización de carpetas.
- Definición de nombres de archivos.
- Definición de variables principales.
- Inicialización del proyecto Node.js (`package.json`).
- Primera consulta a la documentación oficial de Node.js.
- Comprensión de rutas relativas (`../datos/objetos_cercanos.json`).
- Comprensión de la instrucción:

```javascript
const fs = require("fs");
```

---

## Próxima sesión

Implementar la lectura del archivo `objetos_cercanos.json`.

Objetivos:

1. Leer el archivo utilizando `fs.readFileSync()`.
2. Comprender qué devuelve `readFileSync()`.
3. Determinar el tipo de dato recibido.
4. Convertir el contenido JSON al tipo de dato adecuado.
5. Verificar que `listaObjetosCercanos` contiene correctamente los objetos.

---

## Observaciones

Durante la sesión se definió una nueva dinámica de aprendizaje:

- El estudiante diseñará primero el algoritmo.
- El código se analizará línea por línea únicamente cuando el estudiante indique: **"No lo tengo claro."**
- Cada nueva instrucción de JavaScript se descompondrá para comprender el propósito de cada una de sus partes antes de continuar.

<<<<<<< HEAD
___
=======
____

>>>>>>> b7d36a9 (Comprende arrays, objetos y prepara búsqueda del objeto más cercano)
# SESSION STATE

## Estado del proyecto

Proyecto Centinela continúa desarrollando la Funcionalidad 001.

Pregunta que responde:

> ¿Cuál es el objeto más cercano a la Tierra hoy?

---

## Completado

<<<<<<< HEAD
- Lectura del archivo `objetos_cercanos.json` con `fs.readFileSync()`.
- Comprensión del funcionamiento de rutas relativas.
- Identificación del tipo de dato devuelto por `readFileSync()` (`string`).
- Introducción a `JSON.parse()`.
=======
- Conversión del contenido JSON mediante `JSON.parse()`.
- Comprensión de la diferencia entre Arrays y Objetos.
- Identificación de que `objetosCercanos` es un Array de Objetos.
- Acceso a elementos del arreglo mediante índices.
- Acceso a propiedades de los objetos mediante el operador punto.
- Introducción al ciclo `for`.
- Comprensión del papel de la variable de control (`i`).
- Comprensión del uso de `.length` para recorrer un arreglo completo.
- Diseño del algoritmo para identificar el objeto más cercano.
>>>>>>> b7d36a9 (Comprende arrays, objetos y prepara búsqueda del objeto más cercano)

---

## Próxima sesión

Objetivos:

<<<<<<< HEAD
1. Convertir el contenido del archivo utilizando `JSON.parse()`.
2. Verificar el tipo de dato resultante.
3. Confirmar que `objetosCercanos` es un arreglo de objetos.
4. Recorrer el arreglo para identificar el objeto más cercano.
=======
1. Implementar el primer ciclo `for` que recorra `objetosCercanos`.
2. Crear la variable `objetoMasCercano`.
3. Inicializar `objetoMasCercano` con el primer elemento del arreglo.
4. Comparar la distancia del objeto actual con la distancia de `objetoMasCercano`.
5. Actualizar `objetoMasCercano` cuando se encuentre un objeto más cercano.
6. Mostrar el resultado final del algoritmo.
>>>>>>> b7d36a9 (Comprende arrays, objetos y prepara búsqueda del objeto más cercano)

---

## Observaciones

<<<<<<< HEAD
Se confirmó mediante experimentación que un archivo JSON es leído inicialmente como texto y debe convertirse a una estructura de datos de JavaScript antes de poder manipularse.
=======
Durante esta sesión se dejó de trabajar únicamente con lectura de archivos y se comenzó a manipular estructuras de datos de JavaScript.

El algoritmo fue diseñado primero de forma conceptual y posteriormente se inició el estudio de las herramientas necesarias para implementarlo.

Se confirmó que la estrategia correcta consiste en recorrer el arreglo completo manteniendo una referencia al mejor candidato encontrado hasta el momento.

---

## Aprendizaje

- Un Array es una colección ordenada cuyos elementos se consultan mediante índices.
- Un Objeto almacena información mediante propiedades.
- Es posible combinar ambas estructuras utilizando expresiones como:

```javascript
objetosCercanos[0].nombre
```

- El ciclo `for` permite recorrer automáticamente todos los elementos de un arreglo.
- La propiedad `.length` devuelve la cantidad de elementos almacenados en un arreglo y permite construir algoritmos independientes del tamaño de los datos.
>>>>>>> b7d36a9 (Comprende arrays, objetos y prepara búsqueda del objeto más cercano)
