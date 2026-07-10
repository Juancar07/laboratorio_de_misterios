//Fuente del proyecto USGS Earthquake Hazards Program
//Expediente 002 Nombre del caso: PATRON SISMICO
//¿Podemos detectar grupos de terremotos que, a simple vista, parezcan tener un
//patron extraño en el tiempo, la ubicación o la profundidad?

const conteoFechas = {}; //Este es un objeto que contara la cantidad de terremotos por fecha

const terremotos = [ //Este es un array con informacion de terremotos
    { //Esta es la forma correcta de declarar un objeto
    magnitud: 4.2,
    lugar: "Guatemala",
    fecha: "2026-06-01",
    latitud: 14.6349,    
    longitud: -90.5069,
    profundidad: 30
    },

    {
    magnitud: 4.2,
    lugar: "Guatemala",
    fecha: "2026-06-01",
    latitud: 12.1119,
    longitud: -91.2369,
    profundidad: 35
    },

    {
    magnitud: 5.2,
    lugar: "Guatemala",
    fecha: "2026-06-03",
    latitud: 11.1211,
    longitud: -90.2369,
    profundidad: 35
    },

    {
    magnitud: 6.2,
    lugar: "Guatemala",
    fecha: "2026-06-03",
    latitud: 11.1320,
    longitud: -90.2369,
    profundidad: 35
    },
    
    {
    magnitud: 5.2,
    lugar: "Guatemala",
    fecha: "2026-06-03",
    latitud: 11.2320,
    longitud: -91.2369,
    profundidad: 34
    },

    {
    magnitud: 5.7,
    lugar: "Guatemala",
    fecha: "2026-06-03",
    latitud: 11.2350,
    longitud: -91.2169,
    profundidad: 25
    },

    {
    magnitud: 5.5,
    lugar: "Guatemala",
    fecha: "2026-06-03",
    latitud: 11.2332,
    longitud: -90.2369,
    profundidad: 34
    },

    {
    magnitud: 5.2,
    lugar: "Guatemala",
    fecha: "2026-06-03",
    latitud: 11.2312,
    longitud: -91.7369,
    profundidad: 34
    },
    
    {
    magnitud: 5.2,
    lugar: "Guatemala",
    fecha: "2026-06-03",
    latitud: 11.2320,
    longitud: -91.2369,
    profundidad: 34
    },

    {
    magnitud: 5.4,
    lugar: "Guatemala",
    fecha: "2026-06-03",
    latitud: 11.3326,
    longitud: -91.2769,
    profundidad: 35
    },
];


for (const terremoto of terremotos) { //Para cada terremoto en el array de terremotos
    const fecha = terremoto.fecha; //Leer y guardar la fecha del terremoto
    
