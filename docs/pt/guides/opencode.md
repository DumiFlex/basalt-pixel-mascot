# Os mascotes no OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · [Español](../../es/guides/opencode.md) · [Français](../../fr/guides/opencode.md) · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · **Português**

Eles vivem na caixa de mensagem do [OpenCode](https://opencode.ai), no app para computador e no terminal, e mostram o que suas sessões estão fazendo.

No app para computador:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="O app para computador do OpenCode: Nook pendura papéis num varal enquanto uma pergunta é respondida e agita uma bandeira quadriculada no fim. Bruno e Gus estão ao lado">

No terminal:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode no terminal: Nook corta uma fita e solta fogos quando a resposta fica pronta, com Rollo ao lado">

Você precisa do OpenCode 2.6 ou mais recente, e do Git. O plugin é novo e **ainda não está no npm**, então por enquanto você o adiciona a partir de uma cópia deste repositório.

## Instalação

1. Baixe o repositório, em uma pasta onde ele possa ficar:

   ```bash
   git clone https://github.com/DumiFlex/pixel-mascots.git
   ```

2. Abra o arquivo de configurações do OpenCode, ou crie-o se não existir: `~/.config/opencode/opencode.json`. No Windows, `~` é a sua pasta de usuário, `C:\Users\you`.
3. Adicione a pasta `opencode` do repositório a `plugins`, com o caminho completo. Se o arquivo tiver outras configurações, mantenha-as e adicione só esta linha:

   ```json
   {
     "plugins": ["/home/you/pixel-mascots/opencode"]
   }
   ```

   No Windows, escreva o caminho com barras normais: `"C:/Users/you/pixel-mascots/opencode"`.

4. Feche o OpenCode e abra de novo. O app para computador pergunta uma vez se deve ativar o plugin. Depois uma janela pergunta quem se muda.

## Primeiros passos

- `/mascots` abre o painel deles, `/feed` dá um petisco a todos.
- No app para computador, a patinha na barra de título tem comida, buscar coisas e truques.
- No terminal são imagens de verdade onde ele consegue mostrá-las (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 ou mais recente), e caracteres de bloco nos outros.
- Atrapalhando? **Settings › Sound**, no painel, tem um modo silencioso.
- Prefere não ver ninguém? Desligue **Settings › Mascots › Show mascots** e todos vão embora até você ligar de novo. Os níveis e as roupas ficam.

## Atualizar e remover

Para atualizar, execute `git pull` na pasta `pixel-mascots` e abra o OpenCode de novo. O app para computador pergunta mais uma vez se deve ativar o plugin.

Para remover, tire a linha de `plugins` e abra o OpenCode de novo. Depois disso você pode apagar a pasta.

## Se algo não estiver certo

- **Não tem ninguém:** confira o caminho em `opencode.json`. Tem que ser o caminho completo e terminar em `/opencode`.
- **Só no app para computador não tem nenhum:** ele perguntou se devia ativar o plugin, e precisa de um sim, também depois de cada atualização.
- **Eles ficam quadriculados no terminal:** o terminal não consegue mostrar imagens, ou você está dentro do tmux. **Settings › App** tem blocos mais finos.
- **Sumiram depois de uma atualização do OpenCode:** a interface de plugins do app para computador ainda é experimental. [Conte para nós](https://github.com/DumiFlex/pixel-mascots/issues).

Há mais no [README dele](../../../opencode/README.md) (em inglês).
