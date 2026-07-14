# NASA CNEOS

## ¿Qué significa CNEOS?

**CNEOS** son las siglas de **Center for Near-Earth Object Studies** (Centro para el Estudio de Objetos Cercanos a la Tierra).

Este centro pertenece al **Jet Propulsion Laboratory (JPL)** de la NASA y trabaja en apoyo de la **Planetary Defense Coordination Office (PDCO)**, la oficina encargada de coordinar las actividades de defensa planetaria de los Estados Unidos.

Su principal responsabilidad es analizar la trayectoria de los objetos cercanos a la Tierra (Near-Earth Objects o NEOs), calcular sus órbitas con gran precisión y determinar si alguno representa un riesgo de impacto para nuestro planeta.

### ¿Por qué es importante para Proyecto Centinela?

CNEOS será una de las principales fuentes de información del Proyecto Centinela, ya que proporciona datos científicos sobre los asteroides y cometas que se aproximan a la Tierra, incluyendo sus órbitas y posibles riesgos de impacto.

---

## ¿Cuál es su función principal?

La función principal del CNEOS es calcular y mantener las órbitas de los objetos cercanos a la Tierra utilizando observaciones enviadas por observatorios de todo el mundo.

Con estos cálculos, el centro puede predecir la posición futura de cada objeto, estimar la distancia mínima a la Tierra durante sus aproximaciones y evaluar si existe alguna probabilidad de impacto en el futuro.

Además, el CNEOS desarrolla herramientas y sistemas que permiten monitorear continuamente estos objetos y publicar la información para la comunidad científica y el público en general.

### ¿Por qué es importante para Proyecto Centinela?

Nuestro programa utilizará esta información para verificar si existe algún objeto conocido que pueda representar un riesgo para la Tierra en una fecha específica, como el **29 de agosto de 2027**.

---

## ¿Qué información publica?

El CNEOS pone a disposición del público una gran cantidad de información relacionada con los Objetos Cercanos a la Tierra (Near-Earth Objects o NEOs). Esta información es utilizada por científicos, agencias espaciales e investigadores para analizar el comportamiento de estos objetos y evaluar posibles riesgos para nuestro planeta.

Entre los principales datos publicados se encuentran:

### Lista de Objetos Cercanos a la Tierra (NEOs)

Contiene un registro de los asteroides y cometas cuya órbita se aproxima a la Tierra. Para cada objeto se incluyen datos como su nombre, designación, tamaño estimado y parámetros orbitales.

### Aproximaciones Cercanas (Close Approaches)

Muestra las fechas en que un objeto pasará cerca de la Tierra u otros planetas. Para cada aproximación se publica información como:

- Fecha y hora del acercamiento.
- Distancia mínima respecto a la Tierra.
- Velocidad relativa.
- Cuerpo celeste al que se aproxima.
- Tipo de órbita.

### Evaluación del Riesgo de Impacto

El CNEOS calcula la probabilidad de impacto de los objetos conocidos durante los próximos cien años. Estos cálculos se actualizan constantemente conforme se reciben nuevas observaciones.

### Elementos Orbitales

Publica los parámetros que describen la órbita de cada objeto, permitiendo predecir su posición futura con gran precisión.

### Objetos Potencialmente Peligrosos (PHA)

Mantiene un listado de los **Potentially Hazardous Asteroids (PHA)**, es decir, asteroides cuyo tamaño y distancia mínima de aproximación requieren un monitoreo permanente.

### APIs y servicios de consulta

La NASA ofrece servicios web que permiten consultar parte de esta información de forma automática mediante solicitudes HTTP, facilitando que programas externos puedan obtener datos actualizados.

### ¿Por qué es importante para Proyecto Centinela?

Toda esta información será la base de datos científica que utilizará Proyecto Centinela. Gracias a estos registros será posible consultar automáticamente qué objetos pasarán cerca de la Tierra, conocer sus características y verificar si existe algún riesgo asociado a una fecha específica de investigación.

## ¿Qué sistemas utiliza?

El CNEOS utiliza diferentes sistemas informáticos para analizar y monitorear los Objetos Cercanos a la Tierra (NEOs). Dos de los más importantes son **Sentry** y **Scout**, los cuales cumplen funciones diferentes pero complementarias.

---

### Sentry

Sentry es el sistema de monitoreo de impactos a largo plazo desarrollado por el Jet Propulsion Laboratory (JPL) de la NASA.

Su función consiste en analizar todos los objetos cercanos a la Tierra cuya órbita ya ha sido confirmada. Para cada objeto, calcula miles de posibles trayectorias futuras considerando las pequeñas incertidumbres existentes en las observaciones astronómicas.

Con estos cálculos, Sentry determina si existe alguna posibilidad de que el objeto impacte la Tierra durante los próximos cien años.

Cuando identifica un posible riesgo, el objeto se incorpora a la **Tabla de Riesgo (Risk Table)** publicada por CNEOS. Sin embargo, esto no significa que el impacto vaya a ocurrir. En la mayoría de los casos, nuevas observaciones permiten calcular la órbita con mayor precisión y el objeto termina siendo eliminado de la lista de riesgo.

---

### Scout

Scout es un sistema de evaluación rápida diseñado para analizar objetos recién descubiertos cuya órbita todavía no ha sido confirmada.

Cuando un observatorio detecta un posible nuevo asteroide, las primeras observaciones contienen incertidumbres importantes. Scout analiza inmediatamente todas las trayectorias compatibles con esas observaciones y determina si existe algún riesgo de impacto durante los próximos días o semanas.

Una vez que el objeto recibe suficientes observaciones y su órbita queda confirmada, deja de ser monitoreado por Scout y pasa al sistema Sentry para su seguimiento a largo plazo.

---
## ¿Qué API ofrece?

El CNEOS pone a disposición de investigadores y desarrolladores una colección de **APIs (Application Programming Interfaces)** que permiten consultar información astronómica de forma automática mediante solicitudes HTTP.

Estas APIs devuelven la información en formato **JSON**, uno de los formatos más utilizados en el desarrollo de aplicaciones web y programas en JavaScript.

Gracias a estas interfaces es posible obtener datos actualizados sin necesidad de copiar información manualmente desde el sitio web de la NASA.

Entre las APIs más importantes se encuentran:

### SBDB Close-Approach Data API (CAD API)

Esta API permite consultar las aproximaciones cercanas de asteroides y cometas a la Tierra y a otros cuerpos del Sistema Solar.

La información que devuelve incluye:

- Nombre o designación del objeto.
- Fecha y hora de la aproximación.
- Distancia mínima respecto a la Tierra.
- Velocidad relativa.
- Magnitud absoluta.
- Diámetro estimado (cuando está disponible).

Esta será una de las APIs más importantes para Proyecto Centinela, ya que permitirá consultar automáticamente los objetos que pasarán cerca de la Tierra en un intervalo de fechas determinado.

---

### Scout API

Permite consultar la información generada por el sistema Scout para objetos recién descubiertos.

Devuelve datos sobre:

- Objetos en observación.
- Probabilidades iniciales de impacto.
- Elementos orbitales preliminares.
- Gráficas y resultados del análisis realizado por Scout.

---

### Otras APIs disponibles

El servicio SSD/CNEOS también ofrece otras interfaces especializadas, entre ellas:

- Small-Body Database (SBDB)
- Horizons
- Fireball Data
- NHATS (Near-Earth Object Human Space Flight Accessible Targets)
- Observability
- Mission Design

Cada una está diseñada para un tipo específico de consulta relacionada con cuerpos menores del Sistema Solar.

### ¿Por qué es importante para Proyecto Centinela?

Proyecto Centinela utilizará estas APIs para obtener información científica directamente desde los servidores oficiales de la NASA.

En lugar de ingresar manualmente los datos de un asteroide, el programa podrá enviar una solicitud HTTP, recibir la respuesta en formato JSON y analizar automáticamente la información para identificar aproximaciones cercanas o posibles riesgos de impacto.

Este enfoque permitirá que los datos utilizados por el programa estén actualizados y provengan de una fuente oficial.