<a href="https://dumiflex.github.io/pixel-mascots/together.html"><img src="https://dumiflex.github.io/pixel-mascots/site/banner.gif" width="100%" alt="Las ocho mascotas en fila, tramando algo"></a>

# Mascotas de píxeles para DeepSeek Harness

[English](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/README.md) · [中文](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/zh/README.md) · [日本語](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ja/README.md) · **Español** · [Français](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/fr/README.md) · [Deutsch](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/de/README.md) · [Русский](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ru/README.md) · [Português](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/pt/README.md)

Ocho pequeñas mascotas que viven sobre tu cuadro de mensaje. Muestran lo que hacen tus chats, te avisan cuando uno te necesita, y entre tanto comen, crecen, juegan y se meten en líos.

## Instalación

En DSH, abre **Complementos**, pulsa **Agregar complemento**, escribe este nombre y recarga la ventana:

```
dsh-pixel-mascots
```

O desde un terminal, y luego reinicia DSH:

```bash
dsh plugin --profile web add dsh-pixel-mascots      # en el navegador
dsh plugin --profile desktop add dsh-pixel-mascots  # en la app de escritorio
```

Necesitas DSH 0.2.2 o más reciente. Cuando hay una versión nueva, una mascota te trae un paquete y el panel te lleva a la página **Complementos**. ¿Te atascas? La [guía](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/es/guides/deepseek-harness.md) tiene todos los pasos.

<img src="https://dumiflex.github.io/pixel-mascots/docs/guides/images/deepseek-harness.gif" width="800" alt="Moby sobre el cuadro de mensaje de DeepSeek Harness: cae encima cuando se envía una pregunta, lanza un chorro mientras se escribe la respuesta y canta cuando está lista">

## Quién se muda

|                                                                                        |                                                                  |                                                                                         |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| <img src="https://dumiflex.github.io/pixel-mascots/site/cobble.svg" width="40" alt=""> | [**Salty**](https://dumiflex.github.io/pixel-mascots/)           | una pequeña roca con un sombrero grande                                                 |
| <img src="https://dumiflex.github.io/pixel-mascots/site/rollo.svg" width="40" alt="">  | [**Rollo**](https://dumiflex.github.io/pixel-mascots/rollo.html) | un camaleón que también se cuelga de la barra de título                                 |
| <img src="https://dumiflex.github.io/pixel-mascots/site/bruno.svg" width="40" alt="">  | [**Bruno**](https://dumiflex.github.io/pixel-mascots/bruno.html) | un capibara, y el pájaro que hace todo el trabajo                                       |
| <img src="https://dumiflex.github.io/pixel-mascots/site/gus.svg" width="40" alt="">    | [**Gus**](https://dumiflex.github.io/pixel-mascots/gus.html)     | un ganso que se lleva cosas que no son suyas                                            |
| <img src="https://dumiflex.github.io/pixel-mascots/site/moby.svg" width="40" alt="">   | [**Moby**](https://dumiflex.github.io/pixel-mascots/moby.html)   | nuestra versión de DeepSeek: una ballena pequeña que se tragó casi todo lo que perdiste |
| <img src="https://dumiflex.github.io/pixel-mascots/site/brick.svg" width="40" alt="">  | [**Brick**](https://dumiflex.github.io/pixel-mascots/brick.html) | nuestra versión de Claude: un pequeño bloque de arcilla                                 |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nimbo.svg" width="40" alt="">  | [**Nimbo**](https://dumiflex.github.io/pixel-mascots/nimbo.html) | nuestra versión de ChatGPT: una nube con una cara en una pantalla                       |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nook.svg" width="40" alt="">   | [**Nook**](https://dumiflex.github.io/pixel-mascots/nook.html)   | nuestra versión de OpenCode: una casita, y hay alguien en casa                          |

Tú eliges la primera. Las demás llegan cuando sube de nivel, o todas a la vez con un ajuste.

## Qué te dan

- **Ves lo que hacen tus chats.** Piensan, escriben y usan herramientas a la vez que la respuesta. Cuando un chat te necesita, una mascota lo dice, y un clic en ella abre ese chat.
- **Es divertido tenerlas cerca.** Dales de comer, lánzalas, vístelas y mira lo que se hacen entre ellas.
- **Hay mucho por descubrir.** Cada mascota tiene sus propios secretos y logros.
- **No te estorban.** Se quedan quietas mientras escribes, se apartan de los botones y tienen un modo silencioso. El sonido se apaga con un clic.
- **Puedes añadir las tuyas.** [Haz una](https://dumiflex.github.io/pixel-mascots/make.html) con unas pocas imágenes, sin programar.

## Cómo se usa

- **Haz clic** en una mascota para saludarla, **arrástrala** para ponerla en otro sitio, o lánzala.
- **Clic derecho** en ella, o los tres puntos de al lado, para su panel: bocaditos, atuendos, hallazgos y ajustes.
- En el panel, la luna las calma, el altavoz es el sonido, y el signo más deja entrar a alguien nuevo.

Funciona por su cuenta y junto al complemento Claude Code Style.

<details>
<summary><b>Todo lo que hacen</b></summary>

- **Estado.** Piensan, escriben y usan herramientas a la vez que la respuesta. Los subagentes aparecen como pequeños ayudantes. Cuando un chat te necesita, una mascota lo dice, y al hacer clic en ella se abre ese chat.
- **Cuidados.** Las respuestas terminadas dan bocaditos. Dar de comer y jugar da experiencia. Se pueden mezclar un sombrero, algo en el cuello y, en el caso de Salty, un bastón. Nadie pasa hambre y nunca se pierde nada.
- **Jugar.** Lánzalas, hazles cosquillas, pásales el balón. Lo que te traen hace algo cuando haces clic; si lo dejas por ahí, lo usan ellas.
- **Mirar.** Cuando tu puntero se acerca lo miran, unas con los ojos, otras con toda la cabeza. Un ajuste lo desactiva.
- **Juntas.** Hacen fiestas, carreras y peleas de bolas de nieve, se disfrazan de héroes, huyen de la roca de Salty y del ovillo de Rollo, y usan, patean o roban las cosas de las demás. También juegan al escondite y al fútbol, se bañan y se hacen fotos de grupo, se cambian los sombreros, miran los secretos de las demás y les roban el protagonismo, y acaban siendo amigas o rivales. En las carreras y el fútbol, el pájaro de Bruno es el árbitro, con tarjetas amarillas y rojas. La banda tiene un instrumento para cada una y a Gus al micrófono. Y cuando el espía cuelga de su cable, alguien lo corta.
- **Caracteres.** Gus persigue a los demás, despierta a graznidos a los que duermen y roba peces (Salty pesca peces de lava). A Bruno le da igual, Rollo se hace invisible, Salty devuelve el golpe. Moby duerme a todos cantando, sobre Bruno se está bien, y quien resbala por el hielo deja un poco para que resbalen los demás.
- **Ritmo.** Los easter eggs, los juegos y otras escenas grandes esperan su turno, y las bromas raras siguen siendo raras.
- **Monedas.** Cada nivel nuevo trae una moneda, también cada día que os veis, y muy de vez en cuando una mascota encuentra una. Los atuendos, los colores y los nuevos tipos de bocaditos cuestan de 1 a 5.
- **Temporadas.** Año Nuevo, San Valentín, primavera, Pascua, verano, otoño, Halloween, Navidad e invierno traen a cada una algo que ponerse. Es gratis cuando llega la temporada y se lo quedan, o lo compras antes. En días de fiesta se ponen solas algo pequeño, cada día otra cosa, y el disfraz entero en el propio día.
- **Mudarse.** Tú eliges tu primera mascota. Las demás llegan cuando las que tienes suben de nivel, o antes por 5 monedas. Un ajuste lo abre todo enseguida.
- **Hallazgos.** Cada mascota tiene sus propios secretos y logros. Uno que ya encontraste se puede apagar, para que solo salga cuando haces clic en él.
- **Las tuyas.** En los ajustes, _Añadir una mascota_ acepta un archivo de mascota, un pet de Codex o una hoja de Aseprite. La ves moverse antes de que se mude, y lees qué falla cuando algo falla. Dos animaciones bastan para empezar, y una lista de pasos le da easter eggs, movimientos especiales y escenas con las demás. También mira tu puntero, y puede tener una de diez voces ya hechas, sonidos en sus imágenes y un instrumento para la banda. [Haz una](https://dumiflex.github.io/pixel-mascots/make.html): sin programar.
- **De otros plugins.** Hardware Monitor, Comfy Chat y Clean Paste traen sombreros, snacks, trucos y sitios donde ponerse, y las mascotas reaccionan a ellos: sudan cuando tu tarjeta gráfica se calienta. Una etiqueta dice de dónde viene cada cosa, y cada plugin tiene un interruptor. [Para tu propio plugin](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/other-plugins.md).
- **Sonido.** Activado desde el principio, a medio volumen: Gus grazna, Moby canta y el pájaro de Bruno pía, como en una consola portátil antigua. Elige una mascota y te saluda. El altavoz de la parte superior del panel lo apaga, y el control de debajo ajusta el volumen. Suenan igual en los dos oídos. Si quieres oírlas desde el lado donde están, elige estéreo en los ajustes. Cada animación tiene sus sonidos, los easter eggs tienen melodías propias, y juntas cantan un villancico, cada una con su voz y su parte. No se oye nada mientras escribes, en modo silencioso o cuando la página está oculta.
- **Calma.** Déjalas sentadas, solo asomadas por el borde, o escondidas, siempre o entre dos horas. De serie se quedan quietas mientras escribes.

Gus, Moby, Brick y Nimbo suben volando a tus mensajes y a las tarjetas de la barra lateral, Rollo se cuelga bajo la barra de título, todas trepan a lo que se muestra junto al chat, y puedes poner a cualquiera en cualquier sitio. Cuando una página desaparece bajo sus pies, caen y vuelven a subir.

Se apartan de los botones que tienen detrás, y se vuelven transparentes cuando tu puntero está sobre uno.

En un chat, el panel se abre como una pestaña de la barra lateral derecha (la de DSH o la de dsh-better-sidebar), y en otros sitios como una ventana pequeña; un ajuste hace que sea siempre una ventana. En los ajustes, «Empezar de nuevo» borra el progreso de una mascota o de todas.

</details>

## Qué lee y qué guarda

Lee el estado de tus chats en esta ventana (en marcha, en espera, listo), no lo que hay escrito en ellos. Una vez al día hace que DSH pregunte a npm por la versión más reciente; se desactiva en **Ajustes › App**. Aparte de eso, no envía nada. Los ajustes y el progreso se guardan en tu perfil de DSH y en este navegador.

Las mascotas que añades son archivos en `pixel-mascots`, dentro de tu carpeta de DSH (`~/.dsh`), así que todos los navegadores las tienen, y solo tú llegas a ellas con la sesión iniciada. Donde DSH no tiene servidor web, las guarda este navegador. Un archivo de mascota contiene imágenes y una lista de pasos, y nada de lo que hay en él se ejecuta nunca como un programa.

## Más

[Novedades](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/CHANGELOG.md) (en inglés) · [Verlas todas en vivo](https://dumiflex.github.io/pixel-mascots/together.html) · [Mascotas en Claude, ChatGPT, OpenCode y en Windows](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/es/guides/README.md) · [Informar de un problema](https://github.com/DumiFlex/pixel-mascots/issues)

Para usarlo desde el repositorio, clónalo y añade la carpeta `plugin`: `dsh plugin --profile web add path/to/pixel-mascots/plugin`.

## Créditos

Salty es una mascota hecha por fans y basada en la mascota de [Basalt](https://github.com/jesdga95/basalt). Sin relación con el proyecto Basalt. Moby es una mascota hecha por fans y basada en la ballena de DeepSeek. Sin relación con DeepSeek. Brick es una mascota hecha por fans y basada en Claude, y en Clawd, la mascota de Claude Code. Sin relación con Anthropic. Nimbo es una mascota hecha por fans y basada en ChatGPT, y en el compañero de la app Codex. Sin relación con OpenAI. Nook es una mascota hecha por fans y basada en el logotipo de OpenCode. Sin relación con el proyecto OpenCode.

Algunos trucos de Gus se inspiran en Desktop Goose y Untitled Goose Game. Sin relación con ellos. Algunos trucos de Moby se inspiran en la ballena de Docker. Sin relación con ellos. Muchos easter eggs y disfraces son un guiño a películas, juegos y memes, todos con dibujos nuestros: mira los [créditos](https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md) (en inglés).

El código y los dibujos están bajo la licencia MIT. [NOTICE.md](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/NOTICE.md) dice en qué se basan las mascotas.
