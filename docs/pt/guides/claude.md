# Os mascotes no Claude

[English](../../guides/claude.md) · [中文](../../zh/guides/claude.md) · [日本語](../../ja/guides/claude.md) · [Español](../../es/guides/claude.md) · [Français](../../fr/guides/claude.md) · [Deutsch](../../de/guides/claude.md) · [Русский](../../ru/guides/claude.md) · **Português**

Eles vivem na caixa de mensagem, na aba Code do app para computador do [Claude](https://claude.com/download), e reagem ao que o Claude está fazendo.

<img src="../../guides/images/claude.gif" width="800" alt="Brick assenta tijolos enquanto uma pergunta é respondida e dança no fim. Gus e Rollo trabalham ao lado">

Filmado na nossa janela de teste, com um chat inventado.

Você precisa do Claude Code 2.1.331 ou mais recente. Eles aparecem nas sessões do seu próprio computador, não na nuvem nem em um terminal.

## Instalação

Em um terminal:

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

Se você só tem o app para computador, adicione à mão. Abra o arquivo de configurações do Claude Code, ou crie-o se não existir: `~/.claude/settings.json`. No Windows, `~` é a sua pasta de usuário, `C:\Users\voce`. Se o arquivo tiver outras configurações, mantenha-as e adicione estas duas:

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" }, "autoUpdate": true }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

Com `autoUpdate`, o Claude Code busca as versões novas sozinho.

Depois comece uma sessão nova na aba Code. Uma sessão que já está aberta não os recebe. Se você os adicionou à mão, são necessárias duas sessões novas: a primeira só os baixa.

## Primeiros passos

- `/mascots` abre o painel deles: cuidados, roupas, achados e configurações.
- Pegue um com o mouse e solte, ou jogue-o.
- O som fica desligado até você ligar em **Settings › Sound**.
- Prefere não ver ninguém? Desligue **Settings › Mascots › Show mascots** e todos vão embora até você ligar de novo. Os níveis e as roupas ficam.

## Atualizar e remover

Quando há uma versão nova, um deles traz um pacote para você, e o painel mostra uma linha sobre ela. O botão para ligar e desligar isso fica em **Settings › App**.

Com `"autoUpdate": true` no arquivo de configurações, como acima, o Claude Code os atualiza sozinho. Senão:

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

Depois comece uma sessão nova.

Para remover:

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

Se você os adicionou à mão, tire as duas entradas do arquivo de configurações.

## Se algo não estiver certo

- **Não tem ninguém:** sessões na nuvem e projetos compartilhados não conseguem mostrá-los. Comece uma sessão nova no seu próprio computador.
- **Eles aparecem cortados em cima:** o Claude dá a eles uma faixa de altura fixa acima da caixa de mensagem, e nada fora dela.
- **Outra coisa:** `/mascots facts` anota o que eles veem. Coloque isso em [uma issue](https://github.com/DumiFlex/pixel-mascots/issues).

Há mais no [README dele](../../../claude/README.md) (em inglês).

Feito por fãs. Sem vínculo com a Anthropic.
