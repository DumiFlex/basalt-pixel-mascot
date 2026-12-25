# Маскоты в OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · [Español](../../es/guides/opencode.md) · [Français](../../fr/guides/opencode.md) · [Deutsch](../../de/guides/opencode.md) · **Русский** · [Português](../../pt/guides/opencode.md)

Они живут на поле сообщения [OpenCode](https://opencode.ai), в приложении для компьютера и в терминале, и показывают, чем заняты твои сессии.

В приложении для компьютера:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="Приложение OpenCode: пока готовится ответ, Nook развешивает листки на верёвке, а в конце машет клетчатым флагом. Рядом стоят Bruno и Gus">

В терминале:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode в терминале: когда ответ готов, Nook разрезает ленту и запускает фейерверк, рядом Rollo">

Нужен OpenCode 2.6 или новее.

## Установка

В терминале:

```bash
opencode plugin add opencode-pixel-mascots
```

Если у тебя только приложение для компьютера, добавь плагин вручную. Открой файл настроек OpenCode или создай его, если его нет: `~/.config/opencode/opencode.json`. В Windows `~` — это твоя папка пользователя, `C:\Users\you`. Если в файле есть другие настройки, оставь их и добавь только эту строку:

```json
{
  "plugins": ["opencode-pixel-mascots"]
}
```

Закрой OpenCode и запусти его снова. Приложение один раз спросит, включить ли плагин. Затем окно спросит, кто вселяется.

## Первые шаги

- `/mascots` открывает их панель, `/feed` даёт всем угощение.
- В приложении лапка в строке заголовка умеет кормить, просить что-нибудь принести и показывать трюки.
- В терминале это настоящие картинки там, где он умеет их показывать (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 или новее), а в остальных — блочные символы.
- Мешают? В **Settings › Sound** в панели есть тихий режим.
- Лучше совсем без них? Выключи **Settings › Mascots › Show mascots**, и все уйдут, пока ты не включишь его снова. Уровни и одежда останутся.

## Обновить и удалить

Чтобы обновить:

```bash
opencode plugin update opencode-pixel-mascots
```

Затем запусти OpenCode снова. Приложение ещё раз спросит, включить ли плагин.

Чтобы удалить, убери его из `plugins` в файле настроек или выполни эту команду и запусти OpenCode снова:

```bash
opencode plugin remove opencode-pixel-mascots
```

## Если что-то не так

- **Никого нет:** загляни в `opencode.json`. `opencode-pixel-mascots` должен быть в `plugins`.
- **Нет только в приложении:** оно спрашивало, включить ли плагин, и ему нужно «да», и после каждого обновления тоже.
- **В терминале они угловатые:** терминал не умеет показывать картинки, или ты внутри tmux. В **Settings › App** есть блоки помельче.
- **Они пропали после обновления OpenCode:** его интерфейс плагинов для приложения пока экспериментальный. [Напиши нам](https://github.com/DumiFlex/pixel-mascots/issues).

Подробнее в [его README](../../../opencode/README.md) (на английском).
