# Os mascotes no OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · [Español](../../es/guides/opencode.md) · [Français](../../fr/guides/opencode.md) · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · **Português**

Eles vivem na caixa de mensagem do [OpenCode](https://opencode.ai), no app para computador e no terminal, e mostram o que suas sessões estão fazendo.

No app para computador:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="O app para computador do OpenCode: Nook pendura papéis num varal enquanto uma pergunta é respondida e agita uma bandeira quadriculada no fim. Bruno e Gus estão ao lado">

No terminal:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode no terminal: Nook corta uma fita e solta fogos quando a resposta fica pronta, com Rollo ao lado">

Você precisa do OpenCode 2.6 ou mais recente.

## Instalação

Em um terminal:

```bash
opencode plugin add opencode-pixel-mascots@latest
```

Com `@latest` no fim, o OpenCode procura uma versão nova uma vez por dia e a instala sozinho.

Se você só tem o app para computador, adicione à mão. Abra o arquivo de configurações do OpenCode, ou crie-o se não existir: `~/.config/opencode/opencode.json`. No Windows, `~` é a sua pasta de usuário, `C:\Users\voce`. Se o arquivo tiver outras configurações, mantenha-as e adicione só esta linha:

```json
{
  "plugins": ["opencode-pixel-mascots@latest"]
}
```

Feche o OpenCode e abra de novo. O app para computador pergunta uma vez se deve ativar o plugin. Depois uma janela pergunta quem se muda.

## Primeiros passos

- `/mascots` abre o painel deles, `/feed` dá um petisco a todos.
- No app para computador, a patinha na barra de título tem comida, buscar coisas e truques.
- No terminal são imagens de verdade onde ele consegue mostrá-las (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 ou mais recente), e caracteres de bloco nos outros.
- Atrapalhando? **Settings › Sound**, no painel, tem um modo silencioso.
- Prefere não ver ninguém? Desligue **Settings › Mascots › Show mascots** e todos vão embora até você ligar de novo. Os níveis e as roupas ficam.

## Atualizar e remover

Quando há uma versão nova, um deles traz um pacote para você, e o painel mostra uma linha sobre ela. O botão para ligar e desligar isso fica em **Settings › App**.

Com `@latest`, como acima, isso acontece sozinho. Para atualizar na hora, clique em **Update** no painel do terminal, ou execute:

```bash
opencode plugin update opencode-pixel-mascots
```

Depois abra o OpenCode de novo. O app para computador pergunta mais uma vez se deve ativar o plugin.

Para remover, tire-o de `plugins` no arquivo de configurações, ou execute isto, e abra o OpenCode de novo:

```bash
opencode plugin remove opencode-pixel-mascots@latest
```

Não há `@latest` no seu arquivo de configurações? Então tire-o daqui também.

## Se algo não estiver certo

- **Não tem ninguém:** olhe no `opencode.json`. `opencode-pixel-mascots` tem que estar em `plugins`.
- **Só no app para computador não tem nenhum:** ele perguntou se devia ativar o plugin, e precisa de um sim, também depois de cada atualização.
- **Eles ficam quadriculados no terminal:** o terminal não consegue mostrar imagens, ou você está dentro do tmux. **Settings › App** tem blocos mais finos.
- **Sumiram depois de uma atualização do OpenCode:** a interface de plugins do app para computador ainda é experimental. [Conte para nós](https://github.com/DumiFlex/pixel-mascots/issues).

Há mais no [README dele](../../../opencode/README.md) (em inglês).
