# Маскоты в Claude

[English](../../guides/claude.md) · [中文](../../zh/guides/claude.md) · [日本語](../../ja/guides/claude.md) · [Español](../../es/guides/claude.md) · [Français](../../fr/guides/claude.md) · [Deutsch](../../de/guides/claude.md) · **Русский** · [Português](../../pt/guides/claude.md)

Они живут на поле сообщения во вкладке Code приложения [Claude](https://claude.com/download) для компьютера и реагируют на то, что делает Claude.

<img src="../../guides/images/claude.gif" width="800" alt="Пока готовится ответ, Brick кладёт кирпичи, а в конце танцует. Рядом работают Gus и Rollo">

Снято в нашем тестовом окне, чат выдуман.

Нужен Claude Code 2.1.331 или новее. Они появляются в сессиях на твоём компьютере, но не в облаке и не в терминале.

## Установка

В терминале:

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

Если у тебя только приложение для компьютера, добавь плагин вручную. Открой файл настроек Claude Code или создай его, если его нет: `~/.claude/settings.json`. В Windows `~` — это твоя папка пользователя, `C:\Users\you`. Если в файле есть другие настройки, оставь их и добавь эти две:

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" }, "autoUpdate": true }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

С `autoUpdate` Claude Code сам загружает новые версии.

Затем начни новую сессию во вкладке Code. В уже открытой сессии они не появятся. Если они добавлены вручную, понадобятся две новые сессии: первая только скачивает их.

## Первые шаги

- `/mascots` открывает их панель: уход, наряды, находки и настройки.
- Подними кого-нибудь мышью и отпусти или брось.
- Звук выключен, пока ты не включишь его в **Settings › Sound**.
- Лучше совсем без них? Выключи **Settings › Mascots › Show mascots**, и все уйдут, пока ты не включишь его снова. Уровни и одежда останутся.

## Обновить и удалить

Когда выходит новая версия, кто-нибудь из них приносит посылку, а в панели появляется строка о ней. Переключатель для этого — в **Settings › App**.

С `"autoUpdate": true` в файле настроек, как выше, Claude Code обновляет их сам. Иначе:

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

Затем начни новую сессию.

Чтобы удалить:

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

Если они добавлены вручную, убери обе записи из файла настроек.

## Если что-то не так

- **Никого нет:** сессии в облаке и общие проекты не могут их показать. Начни новую сессию на своём компьютере.
- **Они обрезаны сверху:** Claude даёт им полосу постоянной высоты над полем сообщения и ничего за её пределами.
- **Что-то другое:** `/mascots facts` записывает, что они видят. Приложи это к [issue](https://github.com/DumiFlex/pixel-mascots/issues).

Подробнее в [его README](../../../claude/README.md) (на английском).

Сделано фанатами. Не связано с Anthropic.
