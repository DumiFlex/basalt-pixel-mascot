# Las mascotas en tu escritorio de Windows

[English](../../guides/windows.md) · [中文](../../zh/guides/windows.md) · [日本語](../../ja/guides/windows.md) · **Español** · [Français](../../fr/guides/windows.md) · [Deutsch](../../de/guides/windows.md) · [Русский](../../ru/guides/windows.md) · [Português](../../pt/guides/windows.md)

Una app propia: caminan por la barra de tareas y el borde superior de tus ventanas, uses el programa que uses.

<img src="../../guides/images/windows.gif" width="800" alt="Un escritorio de Windows: Cobble viaja sobre una ventana que se mueve, Rollo camina por otra, Bruno salta desde la barra de tareas y Gus vuela hasta una ventana">

Es una primera versión de prueba para Windows 10 y 11 y **todavía no se ha publicado**, así que no hay descarga. Puedes compilarla tú.

## Compilar e instalar

Necesitas [Git](https://git-scm.com) y [Node.js](https://nodejs.org) 24. En PowerShell:

```powershell
git clone https://github.com/DumiFlex/pixel-mascots.git
cd pixel-mascots
npm ci
cd desktop
npm ci
npm run dist
```

El instalador queda en `desktop\dist`, con el nombre `Pixel-Mascots-Setup-` y la versión. Nadie lo ha firmado, así que Windows puede avisarte: **Más información** y luego **Ejecutar de todas formas**. Para probarlas sin instalar, usa `npm start` en lugar de la última línea.

## Primeros pasos

- Haz clic en una mascota para hacerle cosquillas, arrástrala adonde quieras, haz clic derecho para su panel. El icono junto al reloj también abre el panel. En su menú las mandas a todas fuera y las traes de vuelta.
- **Settings › Places** dice de cada programa, en **Programs**, si pueden estar sobre sus ventanas. DeepSeek Harness queda fuera desde el principio, porque puede tener sus propias mascotas.
- Allí están también las pantallas que pueden usar. **Settings › App** dice si arrancan con Windows.
- Cuando algo llena la pantalla, un juego o una película, se van y vuelven después.
- ¿Mejor que no haya nadie? Desactiva **Settings › Mascots › Show mascots** y se irán todas hasta que lo vuelvas a activar. Los niveles y la ropa se quedan.

<img src="../../guides/images/windows.png" width="320" alt="El panel de la app: Cobble de pudin de Navidad, y sombreros para probar">

## Actualizar y quitar

Para actualizar, ejecuta `git pull` en la carpeta `pixel-mascots`, compílala otra vez y ejecuta el instalador nuevo. Para quitarla, desinstala **Pixel Mascots** en la configuración de Windows. Los niveles y la ropa se quedan en `%APPDATA%\Pixel Mascots`; borra esa carpeta si ya no los quieres.

## Si algo va mal

- **No se mueven:** las animaciones están desactivadas en Windows. **Settings › App** tiene un interruptor para que se muevan igualmente.
- **Evitan un programa:** mira al final de **Settings › Places**.

Lo que sabe de ti, y cómo está hecha, está en [su README](../../../desktop/README.md) (en inglés).
