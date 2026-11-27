/*
 * Camino a Belén — contenido de los 24 días.
 *
 * Reglas de este archivo:
 * - "historia" es un relato bíblico contado con palabras sencillas (paráfrasis),
 *   no una cita textual de ninguna traducción. Cada uno lleva su referencia
 *   exacta para leer el texto completo en la Biblia.
 * - "pensar", "pregunta", "actividad" y "oracion" son aplicaciones y actividades
 *   creativas: no son relatos bíblicos.
 * - "nota" aclara lo que la Biblia dice y lo que viene de la tradición o la imaginación.
 */
window.CB = window.CB || {};

CB.TIPOS = {
  colorear: { nombre: 'Colorear', icono: 'crayon' },
  dibujar: { nombre: 'Dibujar', icono: 'lapiz' },
  agradecer: { nombre: 'Agradecer', icono: 'corazon' },
  cantar: { nombre: 'Cantar', icono: 'nota' },
  bondad: { nombre: 'Acto de bondad', icono: 'manos' },
  orar: { nombre: 'Orar', icono: 'vela' },
  jugar: { nombre: 'Jugar', icono: 'juego' },
  crear: { nombre: 'Manualidad', icono: 'tijeras' }
};

CB.DIAS = [
  {
    n: 1,
    titulo: 'Dios hizo una promesa',
    escena: 'promesa',
    historia: 'Mucho antes de que naciera Jesús, Dios prometió a Abraham y al rey David que de su familia vendría un Salvador. Por eso la Biblia empieza la historia de Jesús contando que él es de esa familia.',
    ref: 'Mateo 1:1; Lucas 1:68–73',
    pensar: 'Dios siempre cumple lo que promete. ¡La Navidad es una promesa cumplida!',
    pregunta: '¿Qué es una promesa? ¿Alguien les cumplió una promesa alguna vez?',
    actividad: { tipo: 'colorear', texto: 'Impriman el calendario de estrellas y coloreen la primera. ¡Hoy empieza el camino a Belén!', imprimible: 'calendario' },
    oracion: 'Gracias, Dios, porque siempre cumples tus promesas. Amén.'
  },
  {
    n: 2,
    titulo: 'Dios escucha',
    escena: 'templo',
    historia: 'Zacarías y Elisabet amaban a Dios. Eran ancianos y no tenían hijos. Un día, mientras Zacarías servía en el templo, un ángel le dijo: —No tengas miedo. Dios escuchó tu oración: Elisabet tendrá un hijo, y lo llamarás Juan.',
    ref: 'Lucas 1:5–13',
    pensar: 'Dios escucha cada oración, ¡también la de los niños!',
    pregunta: '¿Por quién les gustaría orar hoy?',
    actividad: { tipo: 'orar', texto: 'Dibujen o escriban en un papel a las personas por las que quieren orar esta Navidad. Guárdenlo y oren por ellas cada día.' },
    oracion: 'Gracias, Dios, porque siempre me escuchas. Amén.'
  },
  {
    n: 3,
    titulo: 'Zacarías se quedó sin palabras',
    escena: 'silencio',
    historia: 'Zacarías no le creyó al ángel Gabriel. Por eso se quedó sin poder hablar hasta que naciera el bebé. Cuando salió del templo, solo podía hablar con señas.',
    ref: 'Lucas 1:18–22',
    pensar: 'Podemos confiar en Dios, aunque algo parezca muy difícil.',
    pregunta: '¿Qué quiere decir confiar? ¿En quién confían ustedes?',
    actividad: { tipo: 'jugar', texto: 'Juego de las señas: por turnos, cuenten algo sin hablar, solo con gestos, como Zacarías. Los demás adivinan.' },
    oracion: 'Dios, ayúdame a confiar en ti siempre. Amén.'
  },
  {
    n: 4,
    titulo: 'Un ángel visita a María',
    escena: 'anunciacion',
    historia: 'Dios envió al ángel Gabriel a Nazaret, a una joven llamada María, que estaba comprometida con José. El ángel le dijo: —No tengas miedo, María. Dios te ha dado su favor. Tendrás un hijo y le pondrás por nombre Jesús.',
    ref: 'Lucas 1:26–31',
    pensar: 'Dios eligió a una joven sencilla de un pueblo pequeño. Dios ve y ama a cada persona.',
    pregunta: '¿Cómo creen que se sintió María al escuchar al ángel?',
    actividad: { tipo: 'colorear', texto: 'Coloreen la hoja de María y el ángel. Mientras colorean, vuelvan a contar la historia con sus palabras.', imprimible: 'anunciacion' },
    nota: 'Lucas nos dice el nombre del ángel, Gabriel, pero no cómo se veía. Las alas de nuestros dibujos son imaginadas.',
    oracion: 'Gracias, Dios, porque me conoces y me amas. Amén.'
  },
  {
    n: 5,
    titulo: 'Un Rey para siempre',
    escena: 'corona',
    historia: 'Gabriel también le dijo a María que su hijo sería grande, que lo llamarían Hijo del Altísimo y que su reino no tendría fin.',
    ref: 'Lucas 1:32–33',
    pensar: 'Jesús es un Rey diferente: su reino de amor dura para siempre.',
    pregunta: '¿Cómo es un rey bueno? ¿En qué se parece a Jesús?',
    actividad: { tipo: 'crear', texto: 'Recorten y decoren la corona imprimible. Escriban en ella: «Jesús es Rey».', imprimible: 'corona' },
    oracion: 'Jesús, tú eres mi Rey. Amén.'
  },
  {
    n: 6,
    titulo: 'Nada es imposible para Dios',
    escena: 'imposible',
    historia: 'María preguntó: —¿Cómo será esto? El ángel le explicó que el Espíritu Santo vendría sobre ella. También le contó que Elisabet, que era de su familia y ya era anciana, iba a tener un bebé. Porque para Dios no hay nada imposible.',
    ref: 'Lucas 1:34–37',
    pensar: 'Lo que para nosotros es imposible, Dios lo puede hacer.',
    pregunta: '¿Qué cosa difícil podemos poner en las manos de Dios?',
    actividad: { tipo: 'dibujar', texto: 'Dibujen una montaña muy alta. Arriba, escriban algo difícil. Abajo, escriban: «Para Dios no hay nada imposible».' },
    oracion: 'Dios, gracias porque tú lo puedes todo. Amén.'
  },
  {
    n: 7,
    titulo: 'María dijo que sí',
    escena: 'mariaSi',
    historia: 'María respondió: —Aquí está la sierva del Señor. Que se haga conmigo como has dicho. Y el ángel se fue.',
    ref: 'Lucas 1:38',
    pensar: 'María confió en Dios y le dijo que sí. Nosotros también podemos decirle que sí a Dios.',
    pregunta: '¿Cómo podemos decirle que sí a Dios hoy?',
    actividad: { tipo: 'bondad', texto: 'Recorten los cupones de bondad. Hoy regalen uno a alguien de la familia, ¡y cúmplanlo con un «sí» alegre!', imprimible: 'bondad' },
    oracion: 'Dios, quiero decirte que sí, como María. Amén.'
  },
  {
    n: 8,
    titulo: 'Una visita especial',
    escena: 'visita',
    historia: 'María fue de prisa a visitar a Elisabet, que vivía en un pueblo de las montañas de Judá. Cuando Elisabet escuchó el saludo de María, se llenó del Espíritu Santo y dijo: —¡Bendita eres tú entre las mujeres!',
    ref: 'Lucas 1:39–42',
    pensar: 'Las buenas noticias de Dios se comparten con la familia y los amigos.',
    pregunta: '¿A quién nos gustaría visitar o llamar esta Navidad?',
    actividad: { tipo: 'bondad', texto: 'Llamen o visiten a un abuelo, una abuela o un amigo, y díganle cuánto lo quieren.' },
    oracion: 'Gracias, Dios, por mi familia y mis amigos. Amén.'
  },
  {
    n: 9,
    titulo: '¡Saltó de alegría!',
    escena: 'alegria',
    historia: 'Elisabet le contó a María que, cuando oyó su saludo, el bebé que llevaba en su vientre saltó de alegría.',
    ref: 'Lucas 1:41–44',
    pensar: '¡Jesús trae alegría! Aun antes de nacer, su llegada llenó de gozo a Elisabet y a su bebé.',
    pregunta: '¿Qué les da más alegría de la Navidad?',
    actividad: { tipo: 'cantar', texto: 'Pongan una canción de Navidad que hable de Jesús y canten y salten de alegría juntos.' },
    oracion: 'Jesús, gracias por la alegría que traes. Amén.'
  },
  {
    n: 10,
    titulo: 'La canción de María',
    escena: 'cancion',
    historia: 'María alabó a Dios con una canción. Dijo que su alma alababa al Señor y que su espíritu se alegraba en Dios, su Salvador, porque el Poderoso había hecho grandes cosas por ella.',
    ref: 'Lucas 1:46–49',
    pensar: 'Cuando Dios hace cosas buenas, podemos darle gracias cantando.',
    pregunta: '¿Qué cosas grandes ha hecho Dios por nuestra familia?',
    actividad: { tipo: 'cantar', texto: 'Inventen juntos una canción cortita para Dios, con una melodía que ya conozcan.' },
    oracion: 'Dios, te alabo porque haces cosas grandes. Amén.'
  },
  {
    n: 11,
    titulo: 'Dios cuida a los pequeños',
    escena: 'pan',
    historia: 'En su canción, María también dijo que Dios levanta a los humildes y llena de cosas buenas a los que tienen hambre.',
    ref: 'Lucas 1:52–53',
    pensar: 'Dios ama y cuida a los que tienen poco. Nosotros podemos ayudar.',
    pregunta: '¿Cómo podemos compartir con alguien que lo necesita?',
    actividad: { tipo: 'bondad', texto: 'Elijan juntos un juguete, ropa o comida para regalar a alguien que lo necesite.' },
    oracion: 'Dios, ayúdame a compartir lo que tengo. Amén.'
  },
  {
    n: 12,
    titulo: '¡Nació Juan!',
    escena: 'bebeJuan',
    historia: 'Elisabet tuvo a su bebé. Sus vecinos y familiares supieron que Dios le había mostrado su gran bondad, y se alegraron con ella.',
    ref: 'Lucas 1:57–58',
    pensar: 'Nos alegramos cuando Dios hace cosas buenas en la vida de otros.',
    pregunta: '¿Cómo se sienten cuando a alguien que quieren le pasa algo bueno?',
    actividad: { tipo: 'agradecer', texto: 'Impriman el frasco de gratitud. Cada día, escriban o dibujen dentro algo por lo que dan gracias a Dios.', imprimible: 'gratitud' },
    oracion: 'Gracias, Dios, por mi vida y la de mi familia. Amén.'
  },
  {
    n: 13,
    titulo: 'Su nombre es Juan',
    escena: 'tablilla',
    historia: 'Querían llamar al bebé Zacarías, como su papá. Pero Elisabet dijo: —Se llamará Juan. Zacarías pidió una tablilla y escribió: «Su nombre es Juan». ¡En ese momento volvió a hablar y alabó a Dios!',
    ref: 'Lucas 1:59–64',
    pensar: 'Zacarías obedeció a Dios, y lo primero que hizo al volver a hablar fue alabarlo.',
    pregunta: '¿Qué es lo primero que quieren decirle a Dios hoy?',
    actividad: { tipo: 'dibujar', texto: 'Escriban su nombre en letras grandes y decórenlo. Pregunten a papá o a mamá por qué eligieron ese nombre.' },
    oracion: 'Dios, gracias porque conoces mi nombre. Amén.'
  },
  {
    n: 14,
    titulo: 'Preparar el camino',
    escena: 'camino',
    historia: 'Zacarías cantó que su hijo Juan sería profeta del Altísimo e iría delante del Señor para preparar su camino.',
    ref: 'Lucas 1:76',
    pensar: 'Juan preparó a la gente para recibir a Jesús. Nosotros preparamos nuestro corazón para la Navidad.',
    pregunta: '¿Cómo podemos preparar nuestro corazón para Jesús?',
    actividad: { tipo: 'bondad', texto: 'Preparen el camino en casa: ordenen juntos un rincón o su cuarto, y ayuden sin que se lo pidan.' },
    oracion: 'Jesús, prepara mi corazón para ti. Amén.'
  },
  {
    n: 15,
    titulo: 'José tuvo un sueño',
    escena: 'sueno',
    historia: 'José estaba preocupado. Pero un ángel del Señor se le apareció en un sueño y le dijo: —José, hijo de David, no tengas miedo de recibir a María como tu esposa, porque el bebé que espera viene del Espíritu Santo.',
    ref: 'Mateo 1:18–20',
    pensar: 'Cuando tenemos miedo, Dios está cerca y nos ayuda.',
    pregunta: '¿Qué pueden hacer cuando sienten miedo?',
    actividad: { tipo: 'dibujar', texto: 'Dibujen algo que les dé miedo. Alrededor, escriban con letras grandes: «Dios está conmigo».' },
    oracion: 'Dios, cuando tenga miedo, ayúdame a confiar en ti. Amén.'
  },
  {
    n: 16,
    titulo: 'Jesús, el que salva',
    escena: 'nombre',
    historia: 'El ángel también le dijo a José: —María tendrá un hijo, y le pondrás por nombre Jesús, porque él salvará a su pueblo de sus pecados.',
    ref: 'Mateo 1:21',
    pensar: 'Jesús vino a perdonarnos y a ayudarnos a vivir cerca de Dios.',
    pregunta: '¿Qué quiere decir pedir perdón? ¿Y perdonar?',
    actividad: { tipo: 'bondad', texto: 'Si hoy alguien te hace enojar, intenta perdonarlo. Y si te equivocas, pide perdón con un abrazo.' },
    oracion: 'Jesús, gracias porque me perdonas. Amén.'
  },
  {
    n: 17,
    titulo: 'Emanuel: Dios con nosotros',
    escena: 'emanuel',
    historia: 'Todo esto pasó para que se cumpliera lo que Dios había dicho por medio del profeta: el niño sería llamado Emanuel, que quiere decir «Dios con nosotros».',
    ref: 'Mateo 1:22–23',
    pensar: 'En Jesús, Dios vino a estar cerca de nosotros. ¡Nunca estamos solos!',
    pregunta: '¿En qué momentos podemos recordar que Dios está con nosotros?',
    actividad: { tipo: 'crear', texto: 'Hagan las tarjetas «Dios con nosotros» y pónganlas donde las vean cada día.', imprimible: 'emanuel' },
    oracion: 'Gracias, Dios, porque estás conmigo siempre. Amén.'
  },
  {
    n: 18,
    titulo: 'José obedeció',
    escena: 'obedece',
    historia: 'Cuando José despertó, hizo lo que el ángel del Señor le había mandado: recibió a María como su esposa. Y cuando nació el niño, le puso por nombre Jesús.',
    ref: 'Mateo 1:24–25',
    pensar: 'José escuchó a Dios y obedeció enseguida.',
    pregunta: '¿Por qué es bueno obedecer a Dios?',
    actividad: { tipo: 'jugar', texto: 'Jueguen a «José dice»: solo se obedece cuando la orden empieza con «José dice…». ¡El que se equivoca, dirige la siguiente ronda!' },
    oracion: 'Dios, ayúdame a obedecerte con alegría. Amén.'
  },
  {
    n: 19,
    titulo: 'Rumbo a Belén',
    escena: 'viaje',
    historia: 'El emperador Augusto ordenó que todos se registraran, cada uno en su ciudad. José era de la familia de David, así que viajó con María desde Nazaret hasta Belén, la ciudad de David. María esperaba a su bebé.',
    ref: 'Lucas 2:1–5',
    pensar: 'Dios guiaba cada paso de María y José. También guía los nuestros.',
    pregunta: '¿Cuál ha sido el viaje más largo que han hecho?',
    actividad: { tipo: 'jugar', texto: 'Resuelvan el laberinto de Nazaret a Belén. ¿Quién llega primero?', imprimible: 'laberinto' },
    nota: 'La Biblia no dice cómo viajaron. Muchos imaginan un burrito… ¡puede ser, pero no lo sabemos!',
    oracion: 'Dios, guía mis pasos cada día. Amén.'
  },
  {
    n: 20,
    titulo: 'Belén, pequeña y especial',
    escena: 'belen',
    historia: 'Belén era un pueblo pequeño. Pero mucho antes, un profeta había escrito que de Belén saldría un guía que cuidaría al pueblo de Dios como un pastor.',
    ref: 'Mateo 2:5–6; Miqueas 5:2',
    pensar: 'Dios usa lo pequeño para hacer cosas grandes. ¡Tú también eres importante para Dios!',
    pregunta: '¿Qué cosa pequeña podemos hacer hoy para ayudar a alguien?',
    actividad: { tipo: 'colorear', texto: 'Coloreen la hoja «Belén de noche». ¿Cuántas estrellas pueden contar?', imprimible: 'belen' },
    oracion: 'Dios, úsame para hacer cosas buenas. Amén.'
  },
  {
    n: 21,
    titulo: 'Una luz en la noche',
    escena: 'luz',
    historia: 'Zacarías también cantó que, por el gran amor de Dios, nos visitaría una luz desde lo alto, para alumbrar a los que están en oscuridad y guiar nuestros pasos por el camino de la paz.',
    ref: 'Lucas 1:78–79',
    pensar: 'Jesús es como una luz que brilla en la noche. Con él no estamos a oscuras.',
    pregunta: '¿Cómo podemos ser luz para otras personas?',
    actividad: { tipo: 'agradecer', texto: 'Apaguen las luces y enciendan una linterna. Por turnos, tomen la linterna y digan algo por lo que dan gracias a Jesús.' },
    oracion: 'Jesús, brilla en mi corazón. Amén.'
  },
  {
    n: 22,
    titulo: 'No había lugar',
    escena: 'posada',
    historia: 'Mientras María y José estaban en Belén, llegó el tiempo de que naciera el bebé. Pero no había lugar para ellos en la posada.',
    ref: 'Lucas 2:6–7',
    pensar: 'Nosotros podemos hacerle lugar a Jesús en nuestro corazón y en nuestra casa.',
    pregunta: '¿Cómo podemos hacerle lugar a Jesús esta Navidad?',
    actividad: { tipo: 'bondad', texto: 'Hagan lugar para alguien: inviten a jugar a quien esté solo o compartan su asiento.' },
    nota: 'La Biblia no habla de un posadero ni de puertas cerradas. Tampoco dice «establo»: dice que acostaron al bebé en un pesebre, donde comen los animales.',
    oracion: 'Jesús, en mi corazón siempre hay lugar para ti. Amén.'
  },
  {
    n: 23,
    titulo: 'Dios nos amó tanto',
    escena: 'corazon',
    historia: 'Dios amó tanto al mundo que nos dio a su Hijo, para que todo el que cree en él tenga vida para siempre.',
    ref: 'Juan 3:16',
    pensar: 'Esta es la razón de la Navidad: Dios nos ama y nos dio a Jesús, el mejor regalo.',
    pregunta: '¿Cuál es el mejor regalo que han recibido? ¿Por qué Jesús es el mejor de todos?',
    actividad: { tipo: 'crear', texto: 'Envuelvan una cajita vacía y escriban encima: «Jesús, el mejor regalo». Pónganla junto al árbol o al nacimiento.' },
    oracion: 'Gracias, Dios, por darnos a Jesús. Amén.'
  },
  {
    n: 24,
    titulo: '¡Jesús nació!',
    escena: 'pesebre',
    celebracion: true,
    historia: 'En Belén, María tuvo a su hijo. Lo envolvió en pañales y lo acostó en un pesebre. Esa noche, un ángel les dio la buena noticia a unos pastores, muchos ángeles alabaron a Dios, y los pastores fueron de prisa a conocer al bebé.',
    ref: 'Lucas 2:6–16',
    paginas: [
      { escena: 'pesebre', texto: 'En Belén, María tuvo a su hijo. Lo envolvió en pañales y lo acostó en un pesebre.', ref: 'Lucas 2:6–7' },
      { escena: 'pastoresNoche', texto: 'Cerca de allí, unos pastores cuidaban su rebaño en el campo, de noche. Un ángel del Señor se les apareció, y la gloria del Señor los rodeó de luz.', ref: 'Lucas 2:8–9' },
      { escena: 'anuncio', texto: 'El ángel les dijo: —No tengan miedo. Les traigo una buena noticia que será de gran alegría para todo el pueblo: hoy les ha nacido un Salvador, que es Cristo el Señor.', ref: 'Lucas 2:10–11' },
      { escena: 'coro', texto: 'De repente, muchísimos ángeles alababan a Dios y decían: —¡Gloria a Dios en las alturas, y en la tierra paz!', ref: 'Lucas 2:13–14' },
      { escena: 'encuentran', texto: 'Los pastores fueron de prisa a Belén y encontraron a María, a José y al bebé acostado en el pesebre.', ref: 'Lucas 2:15–16' }
    ],
    pensar: '¡Jesús es el regalo de Dios para todos! Por eso celebramos la Navidad.',
    pregunta: '¿Cómo vamos a celebrar hoy el nacimiento de Jesús en familia?',
    actividad: { tipo: 'cantar', texto: 'Canten juntos su canción de Navidad favorita para Jesús, ¡como los ángeles! Después, coloreen el adorno «Jesus is the reason for the season».', imprimible: 'adorno' },
    nota: 'La Biblia no dice qué animales había ni en qué fecha nació Jesús. Sí dice que lo acostaron en un pesebre y que los pastores cuidaban su rebaño.',
    oracion: 'Jesús, ¡qué alegría celebrar tu nacimiento! Gracias por venir a nosotros. Amén.'
  }
];

/* Estrellas sorpresa: se encienden al completar el día 24 o desde el 25 de diciembre. */
CB.EXTRAS = [
  {
    n: 25,
    extra: true,
    titulo: 'Los pastores contaron la noticia',
    escena: 'cuentan',
    historia: 'Los pastores contaron a todos lo que el ángel les había dicho sobre el niño. María guardaba todo esto en su corazón. Los pastores regresaron alabando a Dios por todo lo que habían visto y oído.',
    ref: 'Lucas 2:17–20',
    pensar: 'La mejor noticia se comparte: ¡Jesús nació!',
    pregunta: '¿A quién le podemos contar por qué celebramos la Navidad?',
    actividad: { tipo: 'colorear', texto: 'Coloreen la hoja de los pastores y el ángel, y regálenla a alguien junto con la buena noticia.', imprimible: 'pastores' },
    oracion: 'Dios, ayúdame a contarles a otros de Jesús. Amén.'
  },
  {
    n: 26,
    extra: true,
    titulo: 'Los sabios siguieron la estrella',
    escena: 'sabios',
    historia: 'Unos sabios del oriente vieron la estrella del rey que había nacido y fueron a adorarlo. La estrella iba delante de ellos hasta que se detuvo sobre el lugar donde estaba el niño. ¡Se llenaron de alegría! Entraron en la casa, vieron al niño con María, su madre, lo adoraron y le dieron oro, incienso y mirra.',
    ref: 'Mateo 2:1–11',
    pensar: 'Los sabios buscaron a Jesús y le dieron lo mejor. Nosotros podemos darle nuestro corazón.',
    pregunta: '¿Qué regalo, que no se compra, le podemos dar a Jesús?',
    actividad: { tipo: 'bondad', texto: 'Cada uno elija un regalo para Jesús que no se compra: ayudar, abrazar, compartir u obedecer. ¡Y háganlo hoy!' },
    nota: 'La Biblia no dice que los sabios eran tres ni que eran reyes. Dice que trajeron tres regalos y que llegaron a una casa, después de que Jesús nació.',
    oracion: 'Jesús, te doy mi corazón. Amén.'
  }
];

CB.IMPRIMIBLES = [
  { id: 'calendario', titulo: 'Calendario de estrellas', desc: 'Colorea una estrella cada día del camino.', dia: 1 },
  { id: 'anunciacion', titulo: 'María y el ángel', desc: 'Página para colorear.', dia: 4 },
  { id: 'corona', titulo: 'Corona «Jesús es Rey»', desc: 'Para recortar, decorar y usar.', dia: 5 },
  { id: 'bondad', titulo: 'Cupones de bondad', desc: 'Ocho cupones para regalar y cumplir.', dia: 7 },
  { id: 'gratitud', titulo: 'Frasco de gratitud', desc: 'Escribe o dibuja por qué das gracias.', dia: 12 },
  { id: 'emanuel', titulo: 'Tarjetas «Dios con nosotros»', desc: 'Para recortar y poner a la vista.', dia: 17 },
  { id: 'laberinto', titulo: 'Laberinto a Belén', desc: 'De Nazaret a Belén por el camino.', dia: 19 },
  { id: 'belen', titulo: 'Belén de noche', desc: 'Página para colorear.', dia: 20 },
  { id: 'pesebre', titulo: 'Jesús en el pesebre', desc: 'Página para colorear.', dia: 24 },
  { id: 'adorno', titulo: 'Adorno de estrella', desc: '«Jesus is the reason for the season».', dia: 24 },
  { id: 'pastores', titulo: 'Los pastores y el ángel', desc: 'Página para colorear.', dia: 25 },
  { id: 'certificado', titulo: 'Certificado del camino', desc: 'Con el nombre de su familia.', dia: 24 }
];

CB.CUPONES = [
  ['Te ayudo a poner la mesa', 'plato'],
  ['Un abrazo gigante', 'corazon'],
  ['Recojo mis juguetes sin que me lo pidan', 'caja'],
  ['Te hago un dibujo', 'lapiz'],
  ['Comparto mi juguete favorito', 'estrella'],
  ['Oramos juntos por ti', 'vela'],
  ['Te leo o te cuento un cuento', 'libro'],
  ['Te ayudo en lo que necesites', 'manos']
];

/* Nuestro nacimiento: cada día completado trae una pieza al pesebre.
   Las figuras vienen de Lucas 2. Las luces de la ventana son imaginadas. */
CB.FIGURAS = {
  angel1: { nombre: 'Un ángel', ref: 'Lucas 2:9–12' },
  maria: { nombre: 'María', ref: 'Lucas 2:5–7' },
  oveja1: { nombre: 'Una oveja', ref: 'Lucas 2:8' },
  angel2: { nombre: 'Otro ángel', ref: 'Lucas 2:13–14' },
  oveja2: { nombre: 'Un corderito', ref: 'Lucas 2:8' },
  jose: { nombre: 'José', ref: 'Lucas 2:4–5' },
  oveja3: { nombre: 'Otra oveja', ref: 'Lucas 2:8' },
  pastor: { nombre: 'Un pastor', ref: 'Lucas 2:8–16' },
  panales: { nombre: 'Los pañales', ref: 'Lucas 2:7' },
  pastora: { nombre: 'Una pastora', ref: 'Lucas 2:15–16' },
  jesus: { nombre: 'El niño Jesús', ref: 'Lucas 2:7' }
};
CB.NACIMIENTO = (function () {
  const fig = { 4: 'angel1', 7: 'maria', 9: 'oveja1', 10: 'angel2', 11: 'oveja2', 15: 'jose', 17: 'oveja3', 20: 'pastor', 22: 'panales', 23: 'pastora', 24: 'jesus' };
  const lista = [];
  let luz = 0;
  for (let n = 1; n <= 24; n++) lista.push({ n: n, id: fig[n] || 'luz' + ++luz });
  return lista;
})();
