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

___
# SESSION STATE

## Estado del proyecto

Proyecto Centinela continúa desarrollando la Funcionalidad 001.

Pregunta que responde:

> ¿Cuál es el objeto más cercano a la Tierra hoy?

---

## Completado

- Lectura del archivo `objetos_cercanos.json` con `fs.readFileSync()`.
- Comprensión del funcionamiento de rutas relativas.
- Identificación del tipo de dato devuelto por `readFileSync()` (`string`).
- Introducción a `JSON.parse()`.

---

## Próxima sesión

Objetivos:

1. Convertir el contenido del archivo utilizando `JSON.parse()`.
2. Verificar el tipo de dato resultante.
3. Confirmar que `objetosCercanos` es un arreglo de objetos.
4. Recorrer el arreglo para identificar el objeto más cercano.

---

## Observaciones

Se confirmó mediante experimentación que un archivo JSON es leído inicialmente como texto y debe convertirse a una estructura de datos de JavaScript antes de poder manipularse.