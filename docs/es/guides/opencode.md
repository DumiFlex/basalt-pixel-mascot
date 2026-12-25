# Las mascotas en OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · **Español** · [Français](../../fr/guides/opencode.md) · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

Viven sobre el cuadro de mensaje de [OpenCode](https://opencode.ai), en la app de escritorio y en el terminal, y muestran lo que hacen tus sesiones.

En la app de escritorio:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="La app de escritorio de OpenCode: Nook tiende papeles en una cuerda mientras se responde una pregunta y agita una bandera a cuadros al terminar. Bruno y Gus están al lado">

En el terminal:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode en el terminal: Nook corta una cinta y lanza fuegos artificiales cuando la respuesta está lista, con Rollo al lado">

Necesitas OpenCode 2.6 o más reciente, y Git. El plugin es nuevo y **todavía no está en npm**, así que por ahora lo añades desde una copia de este repositorio.

## Instalación

1. Descarga el repositorio, en una carpeta donde pueda quedarse:

   ```bash
   git clone https://github.com/DumiFlex/pixel-mascots.git
   ```

2. Abre el archivo de ajustes de OpenCode, o créalo si no existe: `~/.config/opencode/opencode.json`. En Windows, `~` es tu carpeta de usuario, `C:\Users\you`.
3. Añade la carpeta `opencode` del repositorio a `plugins`, con su ruta completa. Si el archivo tiene otros ajustes, déjalos y añade solo esta línea:

   ```json
   {
     "plugins": ["/home/you/pixel-mascots/opencode"]
   }
   ```

   En Windows, escribe la ruta con barras normales: `"C:/Users/you/pixel-mascots/opencode"`.

4. Cierra OpenCode y ábrelo de nuevo. La app de escritorio pregunta una vez si quieres activar el plugin. Luego una ventana pregunta quién se muda.

## Primeros pasos

- `/mascots` abre su panel, `/feed` da un bocadito a todas.
- En la app de escritorio, la pata de la barra de título tiene comida, traer cosas y trucos.
- En el terminal son imágenes de verdad donde puede mostrarlas (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 o más reciente), y caracteres de bloque en los demás.
- ¿Estorban? **Settings › Sound**, en el panel, tiene un modo silencioso.
- ¿Mejor que no haya nadie? Desactiva **Settings › Mascots › Show mascots** y se irán todas hasta que lo vuelvas a activar. Los niveles y la ropa se quedan.

## Actualizar y quitar

Para actualizar, ejecuta `git pull` en la carpeta `pixel-mascots` y abre OpenCode de nuevo. La app de escritorio vuelve a preguntar si quieres activar el plugin.

Para quitarlo, borra la línea de `plugins` y abre OpenCode de nuevo. Después puedes borrar la carpeta.

## Si algo va mal

- **No hay nadie:** revisa la ruta en `opencode.json`. Tiene que ser la ruta completa y terminar en `/opencode`.
- **Solo faltan en la app de escritorio:** preguntó si querías activar el plugin, y necesita un sí, también después de cada actualización.
- **Se ven cuadradas en el terminal:** el terminal no puede mostrar imágenes, o estás dentro de tmux. **Settings › App** tiene bloques más finos.
- **Desaparecieron tras una actualización de OpenCode:** su interfaz de plugins para la app de escritorio todavía es experimental. [Cuéntanoslo](https://github.com/DumiFlex/pixel-mascots/issues).

Hay más en [su README](../../../opencode/README.md) (en inglés).
