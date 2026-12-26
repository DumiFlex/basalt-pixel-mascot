# Las mascotas en DeepSeek Harness

[English](../../guides/deepseek-harness.md) · [中文](../../zh/guides/deepseek-harness.md) · [日本語](../../ja/guides/deepseek-harness.md) · **Español** · [Français](../../fr/guides/deepseek-harness.md) · [Deutsch](../../de/guides/deepseek-harness.md) · [Русский](../../ru/guides/deepseek-harness.md) · [Português](../../pt/guides/deepseek-harness.md)

Están sobre el cuadro de mensaje, muestran lo que hacen tus chats, te traen cosas, comen, crecen y juegan. Es el lugar donde más saben hacer.

<img src="../../guides/images/deepseek-harness.gif" width="800" alt="Moby sobre el cuadro de mensaje de DeepSeek Harness: cae encima cuando se envía una pregunta, lanza un chorro mientras se escribe la respuesta y canta cuando está lista">

Necesitas DeepSeek Harness (DSH) 0.2.2 o más reciente, como app de escritorio o en el navegador.

## Instalación

1. En DSH, abre **Complementos** en la barra lateral y pulsa **Agregar complemento**.
2. Escribe `dsh-pixel-mascots` e instálalo.
3. Recarga la ventana. Una ventana pequeña pregunta quién se muda primero.

<img src="../../guides/images/deepseek-harness.png" width="640" alt="DeepSeek Harness con la ventana que pregunta quién se muda primero: Salty, Rollo, Bruno, Gus, Moby, Brick, Nimbo o Nook">

O desde un terminal. DSH guarda los complementos por perfil: `web` es el del navegador, `desktop` el de la app.

```bash
dsh plugin --profile web add dsh-pixel-mascots
dsh plugin --profile desktop add dsh-pixel-mascots
```

Después reinicia DSH.

## Primeros pasos

- Haz clic en una mascota para saludarla, arrástrala para ponerla en otro sitio, o lánzala.
- Haz clic derecho en ella, o pulsa los tres puntos de al lado, para su panel: bocaditos, atuendos, lo que has encontrado y los ajustes.
- Cuando un chat te necesita, una mascota lo dice. Haz clic en ella para abrir ese chat.
- Las demás se mudan cuando las tuyas suben de nivel. Los **Ajustes** del panel pueden abrirlo todo enseguida.

¿Demasiado jaleo? La luna de la parte superior del panel las calma, y el altavoz apaga los sonidos. ¿Mejor que no haya nadie? Desactiva **Ajustes › Mascotas › Mostrar mascotas** y se irán todas hasta que lo vuelvas a activar. Los niveles y la ropa se quedan.

## Actualizar y quitar

Cuando hay una versión nueva, una de ellas te trae un paquete y el panel lo dice en una línea. El interruptor está en **Ajustes › App**.

El botón **Actualizar** del panel lleva a la página **Complementos**, donde instalas la versión nueva. Allí, en **Mascotas de píxeles**: el interruptor apaga el complemento, **Desinstalar** lo quita.

En un terminal, vuelve a añadirlo con el número de la versión que quieras:

```bash
dsh plugin --profile web add dsh-pixel-mascots@1.3.0
dsh plugin --profile web remove dsh-pixel-mascots
```

## Si algo va mal

- **No hay nadie:** recarga la ventana, y mira en la página **Complementos** si el interruptor de Mascotas de píxeles está encendido.
- **`required option '--profile <name>' not specified`:** el comando necesita `--profile web` o `--profile desktop`, como arriba.
- **Está en el navegador pero no en la app, o al revés:** instálalo también en el otro perfil.

Todo lo que saben hacer, y lo que el complemento lee y guarda, está en [su README](../../../plugin/docs/es/README.md).
