for (let i = 1; i <= 60; i++) {
    const numero = i.toString().padStart(5, '0');
    const url = `https://www.usap.gov/videoclipsandmaps/SouthPoleWebcam/spole${numero}.jpg`;

    const respuesta = await fetch(url);

    const ultimaModificacion = respuesta.headers.get('last-modified');

    console.log(`Investigando imagen ${numero}: status ${respuesta.status} | ${ultimaModificacion}...`);
}