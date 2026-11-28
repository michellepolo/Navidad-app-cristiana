# Camino a Belén: 24 días para descubrir a Jesús

Calendario de Adviento interactivo para familias con niños de 3 a 8 años. Cada día de diciembre se enciende una estrella en el camino de Nazaret a Belén. Al tocarla, la familia lee una historia breve de la Biblia, conversa con una pregunta sencilla, hace una actividad y ora. Son de 3 a 5 minutos al día.

El 24 de diciembre se abre una celebración especial del nacimiento de Jesús con el mensaje **"Jesus is the reason for the season"** (Jesús es la razón de la Navidad).

## Cómo abrirla

En internet: https://michellepolo.github.io/Navidad-app-cristiana/

En la computadora no necesita instalar nada ni encender un servidor:

1. Abre la carpeta del proyecto.
2. Haz doble clic en `index.html`.

Los links de regalo que se crean desde el archivo local solo abren en esa computadora. Para enviar regalos de verdad, usen la app publicada.

Funciona en el navegador del celular, la tableta o la computadora. Las fuentes vienen de Google Fonts (Playfair Display para los títulos, Andika para leer y Patrick Hand para lo escrito a mano); sin internet, la app sigue funcionando con fuentes del sistema.

## Qué incluye

- **El camino**: una pintura de Belén de noche con 24 estrellas, de Nazaret (abajo) a Belén (arriba, en la colina). La estrella del día late; las completadas brillan y el camino dorado avanza con un farolito.
- **El pergamino**: al tocar una estrella nueva aparece un pergamino con sello de cera. Los niños rompen el sello y se abre la historia. Los días ya completados se abren directo.
- **Cada día**: historia (paráfrasis de la Biblia con su referencia y un enlace para leerla en BibleGateway), una idea para pensar, una pregunta para conversar, una actividad, una oración corta, la carta de la familia (si escribieron una) y un espacio para guardar lo que dijo cada niño ("Nuestro tesoro").
- **Nuestro nacimiento**: cada estrella encendida trae algo al pesebre. Son 13 luces en la ventana y 11 figuras de Lucas 2 (ángeles, María, José, pastores, ovejas y los pañales). La noche del 24 llega el niño Jesús. Al tocar una pieza de la lista, se ilumina en la escena.
- **Cartas para los niños**: en Familia, los papás escriben una nota para cualquier día. Aparece escrita a mano al final de la historia, y el pergamino avisa que hay carta.
- **Regalen este camino**: en Familia → Preparar un regalo (o desde la bienvenida), alguien que vive en otra casa, como los abuelos o un padrino, escribe "Para" y "De", elige los días y escribe una carta en cada uno. Con "Ver cómo se ve" abre el pergamino y la hoja del día tal como los verá la familia, sin marcar nada. Al final, "Crear el link" arma un link para enviar por WhatsApp o copiar. Quien lo abre ve "Para Sofía y Mateo, un regalo de los abuelos", y las cartas quedan guardadas en su camino.
- **Día 24**: un cuento de 5 páginas con Lucas 2, la página "Jesus is the reason for the season" con lluvia de estrellas, y un cierre con el nacimiento completo y el cielo de la familia.
- **Después del 24**: dos estrellas extra, los pastores (Lucas 2:17–20) y los sabios (Mateo 2:1–11).
- **Para imprimir**: 12 hojas (calendario de estrellas, páginas para colorear, corona, cupones de bondad, frasco de gratitud, tarjetas "Dios con nosotros", laberinto, adorno de estrella y certificado con el nombre de la familia).
- **Familia**: nombre de la familia, modo del calendario, sonidos, movimiento reducido, letra grande, versión de la Biblia para los enlaces (NVI, RVR1960, NTV o TLA), copia del progreso (exportar e importar) y borrar todo.
- **Escuchar**: cada día se puede leer en voz alta con la voz en español del dispositivo.

## Cómo se guarda el progreso

Todo queda en el navegador (`localStorage`, clave `camino-a-belen:v1`), incluidas las cartas de la familia. No hay cuentas ni servidores, y nada sale del dispositivo. Para pasar el progreso a otro teléfono, usen **Familia → Descargar copia** y luego **Recuperar copia** en el otro.

Si se borran los datos del navegador, se pierde el progreso. Por eso conviene guardar una copia de vez en cuando.

### Cómo viajan las cartas de un regalo

El link de regalo lleva las cartas dentro, comprimidas, después de `#regalo=`. Los navegadores no envían a ningún servidor lo que va después de `#`, así que las cartas no pasan por ningún servidor. A cambio, cualquiera que tenga el link puede leerlas. Las cartas que alguien prepara para regalar se guardan aparte de las cartas de su propio camino. Si cambian algo después de crear el link, hay que crearlo otra vez.

## Cuándo se abre cada estrella

- **Del 1 al 24 de diciembre** (modo normal): la estrella N se enciende el N de diciembre. Los días que ya pasaron quedan abiertos para ponerse al día. De enero a junio todo queda abierto para repasar; de julio a noviembre se muestra una cuenta regresiva con la opción "Empezar hoy".
- **Empezar hoy**: una estrella por día a partir de la fecha elegida.
- **Vista previa para adultos** (en Familia): abre todas las estrellas para revisar el contenido antes. Pide resolver una suma para que los niños no se adelanten.

### Probar otra fecha

Agrega `?hoy=AAAA-MM-DD` al final de la dirección. Por ejemplo:

```text
index.html?hoy=2026-12-24
```

## Principios del contenido

1. **No se inventan hechos bíblicos.** Los 24 días no son 24 acontecimientos distintos. Recorren los relatos de Lucas 1–2 y Mateo 1–2, con algunos días de reflexión sobre la misma historia (por ejemplo, Lucas 1:78–79 y Juan 3:16).
2. **Las historias son paráfrasis.** Cada una está marcada como "Relato de la Biblia, contado con palabras sencillas" y trae la referencia exacta para leer el texto completo.
3. **Lo imaginativo se distingue.** Las ilustraciones llevan la etiqueta "Ilustración imaginada", y las actividades, preguntas y oraciones aparecen como sugerencias para la familia, no como texto bíblico.
4. **El nacimiento separa lo bíblico de lo imaginado.** Cada figura muestra su cita de Lucas 2. Una nota aclara que las luces de la ventana y la forma de las figuras son imaginadas, y que la Biblia no dice qué animales había junto al pesebre: las ovejas recuerdan los rebaños de los pastores.
5. **Notas "¿Lo dice la Biblia?"** aclaran detalles de la tradición que el texto no menciona: el burrito, el posadero, el establo, los animales en el pesebre, las alas de los ángeles, la fecha del 25 de diciembre y que la Biblia no dice que los sabios fueran tres ni reyes.

### Los 24 días

| Día | Título | Referencia | Actividad |
| --- | --- | --- | --- |
| 1 | Dios hizo una promesa | Mateo 1:1; Lucas 1:68–73 | Colorear |
| 2 | Dios escucha | Lucas 1:5–13 | Orar |
| 3 | Zacarías se quedó sin palabras | Lucas 1:18–22 | Jugar |
| 4 | Un ángel visita a María | Lucas 1:26–31 | Colorear |
| 5 | Un Rey para siempre | Lucas 1:32–33 | Manualidad |
| 6 | Nada es imposible para Dios | Lucas 1:34–37 | Dibujar |
| 7 | María dijo que sí | Lucas 1:38 | Acto de bondad |
| 8 | Una visita especial | Lucas 1:39–42 | Acto de bondad |
| 9 | ¡Saltó de alegría! | Lucas 1:41–44 | Cantar |
| 10 | La canción de María | Lucas 1:46–49 | Cantar |
| 11 | Dios cuida a los pequeños | Lucas 1:52–53 | Acto de bondad |
| 12 | ¡Nació Juan! | Lucas 1:57–58 | Agradecer |
| 13 | Su nombre es Juan | Lucas 1:59–64 | Dibujar |
| 14 | Preparar el camino | Lucas 1:76 | Acto de bondad |
| 15 | José tuvo un sueño | Mateo 1:18–20 | Dibujar |
| 16 | Jesús, el que salva | Mateo 1:21 | Acto de bondad |
| 17 | Emanuel: Dios con nosotros | Mateo 1:22–23 | Manualidad |
| 18 | José obedeció | Mateo 1:24–25 | Jugar |
| 19 | Rumbo a Belén | Lucas 2:1–5 | Jugar |
| 20 | Belén, pequeña y especial | Mateo 2:5–6; Miqueas 5:2 | Colorear |
| 21 | Una luz en la noche | Lucas 1:78–79 | Agradecer |
| 22 | No había lugar | Lucas 2:6–7 | Acto de bondad |
| 23 | Dios nos amó tanto | Juan 3:16 | Manualidad |
| 24 | ¡Jesús nació! | Lucas 2:6–16 | Cantar |

Extras: 25, Los pastores contaron la noticia (Lucas 2:17–20); 26, Los sabios siguieron la estrella (Mateo 2:1–11).

## Accesibilidad

- Diseño pensado primero para el celular, con botones de al menos 44 px.
- Respeta el movimiento reducido del sistema y además tiene la opción "Siempre reducido".
- Diálogos nativos con foco controlado, navegación con teclado (flechas en la celebración) y textos alternativos en las ilustraciones.
- Opción de letra grande y lectura en voz alta.

## En internet

La app está publicada con GitHub Pages:

```text
https://michellepolo.github.io/Navidad-app-cristiana/
```

Cada cambio que se sube a la rama `main` se publica solo en uno o dos minutos. El archivo `.nojekyll` le dice a GitHub que publique los archivos tal cual. Para probar otro día en línea, agrega `?hoy=2026-12-07` al final del link.

Si algún día la app se muda a otro sitio, los links de regalo que ya se compartieron siguen apuntando a esta dirección. Por eso conviene dejar aquí una página que redirija, conservando lo que va después de `#`.

## Estructura

```text
index.html             Estructura de la app y degradados compartidos
css/estilos.css        Estilos, animaciones, movimiento reducido e impresión
js/contenido.js        Los 24 días, los extras, los imprimibles, los cupones y las piezas del nacimiento
js/ilustraciones.js    Escenas SVG, el mapa sobre la pintura, las figuras del nacimiento y los íconos
js/imprimibles.js      Las 12 hojas para imprimir (SVG tamaño carta)
js/app.js              Estado, calendario, mapa, diálogos, celebración y ajustes
img/belen-noche.jpg    Pintura del mapa y de la bienvenida
img/pergamino.jpg      Pergamino con sello de cera
img/pesebre.jpg        Cuarto del pesebre para el nacimiento
img/icono.svg          Ícono de la app
manifest.webmanifest   Datos para instalarla en la pantalla de inicio
```

Para cambiar un día, edita su entrada en `js/contenido.js`. Las escenas se eligen por nombre (`escena: 'visita'`) y están en `CB.escenas` dentro de `js/ilustraciones.js`.

Las tres pinturas (`img/*.jpg`) se generaron con inteligencia artificial para esta app. Las figuras del nacimiento están dibujadas con código encima del cuarto del pesebre.
