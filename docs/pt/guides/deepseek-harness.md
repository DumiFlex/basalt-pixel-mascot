# Os mascotes no DeepSeek Harness

[English](../../guides/deepseek-harness.md) · [中文](../../zh/guides/deepseek-harness.md) · [日本語](../../ja/guides/deepseek-harness.md) · [Español](../../es/guides/deepseek-harness.md) · [Français](../../fr/guides/deepseek-harness.md) · [Deutsch](../../de/guides/deepseek-harness.md) · [Русский](../../ru/guides/deepseek-harness.md) · **Português**

Eles ficam na caixa de mensagem, mostram o que seus chats estão fazendo, trazem coisas para você, comem, crescem e brincam. É o lugar onde sabem fazer mais.

<img src="../../guides/images/deepseek-harness.gif" width="800" alt="Moby na caixa de mensagem do DeepSeek Harness: ele cai nela quando uma pergunta é enviada, solta um jato d'água enquanto a resposta é escrita e canta quando ela fica pronta">

Você precisa do DeepSeek Harness (DSH) 0.2.2 ou mais recente, como app para computador ou no navegador.

## Instalação

1. No DSH, abra **Plug-ins** na barra lateral e clique em **Adicionar plug-in**.
2. Digite `dsh-pixel-mascots` e instale.
3. Recarregue a janela. Uma janela pequena pergunta quem se muda primeiro.

<img src="../../guides/images/deepseek-harness.png" width="640" alt="DeepSeek Harness com a janela que pergunta quem se muda primeiro: Salty, Rollo, Bruno, Gus, Moby, Brick, Nimbo ou Nook">

Ou em um terminal. O DSH guarda os plug-ins por perfil: `web` é o do navegador, `desktop` o do app.

```bash
dsh plugin --profile web add dsh-pixel-mascots
dsh plugin --profile desktop add dsh-pixel-mascots
```

Depois, reinicie o DSH.

## Primeiros passos

- Clique em um mascote para dizer oi, arraste para colocá-lo em outro lugar, ou arremesse.
- Clique com o botão direito nele, ou nos três pontos ao lado, para abrir o painel: petiscos, roupas, o que você encontrou e as configurações.
- Quando um chat precisa de você, um mascote avisa. Clique nele para abrir esse chat.
- Os outros se mudam conforme os seus sobem de nível. Os **Ajustes** do painel podem liberar tudo na hora.

Agitação demais? A lua no topo do painel os acalma, o alto-falante desliga os sons. Prefere não ver ninguém? Desligue **Ajustes › Mascotes › Mostrar mascotes** e todos vão embora até você ligar de novo. Os níveis e as roupas ficam.

## Atualizar e remover

Quando há uma versão nova, um deles traz um pacote para você, e o painel mostra uma linha sobre ela. O botão para ligar e desligar isso fica em **Ajustes › App**.

O botão **Atualizar** do painel leva à página **Plug-ins**, onde você instala a versão nova. Lá, em **Mascotes de pixel**: o botão liga e desliga o plug-in, **Desinstalar** o remove.

Em um terminal, adicione de novo com o número da versão que você quer:

```bash
dsh plugin --profile web add dsh-pixel-mascots@1.3.0
dsh plugin --profile web remove dsh-pixel-mascots
```

## Se algo não estiver certo

- **Não tem ninguém:** recarregue a janela, e veja na página **Plug-ins** se o botão de Mascotes de pixel está ligado.
- **`required option '--profile <name>' not specified`:** o comando precisa de `--profile web` ou `--profile desktop`, como acima.
- **Está no navegador mas não no app, ou o contrário:** instale também no outro perfil.

Tudo o que eles sabem fazer, e o que o plug-in lê e guarda, está no [README dele](../../../plugin/docs/pt/README.md).
