//Algoritmo para recorrer terremotos por fecha del evento

1. Incio: programaTerremotos
2. Crear registro vacio para conteoFechas{} //se crea un objeto vacio
3. Para cada terremoto: //ingresamos a un cicloº for
	3.1 leer la fecha del terremoto //propiedad del objeto
	3.2 ¿Existe la fecha en el conteoFechas? //Condicion
		3.2.1 No 
			crear la fecha en conteoFechas //propiedad dinamica
			asignar contador inicial = 1 //asignacion
		3.2.2 Si 
			aumentar en 1 el contador de esa fecha //acumulacion
4. Mostrar conteoFechas //imprimir en consola
5. Fin
	
	