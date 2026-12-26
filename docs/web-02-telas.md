# Sonora — Mapa de telas e estados (MVP)

## 1. Catálogo de estados e feedbacks (componentes globais)

| Estado | Quando | Como aparece |
|---|---|---|
| **Carregando (primeira carga)** | Abrir uma tela pela primeira vez | Esqueleto com o formato da tela (como o "10 · Feed carregando" do protótipo) |
| **Carregando (ação)** | Salvar escuta, salvar perfil | Botão em estado "Salvando…", desabilitado, com o indicador de carregamento do botão |
| **Bloqueio de tela** | Abrir o site (sessão), entrar, concluir o onboarding | Disco girando no centro, **por cima da tela atual** com o fundo escurecido (`Loading` de `shared/ui`); nunca uma tela separada |
| **Vazio** | Diário sem escutas, perfil novo, busca sem resultado, top 4 vazio | Mensagem de estado: ilustração/ícone, título, uma frase e **uma ação** |
| **Sem conexão** | Requisição falhou por rede | **Tela inteira** com "Tentar de novo" (como o "15 · Sem conexão"). Se já havia dado na tela, mantém o dado e mostra um aviso no topo |
| **Erro geral** | 5xx ou erro inesperado | **Tela inteira** com "Tentar de novo" e "Voltar ao início" (como o "16 · Algo deu errado") |
| **Não encontrado** | `/@usuario` inexistente, álbum com MBID inválido | Tela com "Perfil não encontrado" / "Álbum não encontrado" |
| **Catálogo fora do ar** | MusicBrainz indisponível na busca | Mensagem na própria busca: "A busca está fora do ar agora. Tente em alguns minutos." O resto do site segue normal |
| **Toast de sucesso** | Escuta salva, perfil salvo, escuta excluída | Toast curto ("Escuta salva", "Perfil atualizado"). Excluir só com confirmação |
| **Erro de campo** | Validação | Mensagem embaixo do campo, foco no primeiro campo com erro |
| **Confirmação** | Excluir escuta, sair de todos os dispositivos, excluir conta | Dialog com ação destrutiva destacada |
| **Atualização disponível** | Nova versão da PWA | Faixa com "Atualizar" (nunca recarrega sozinho) |

## 2. Navegação

```
                 ┌─────────── não logado ────────────┐
/@usuario  ──▶   (sem login) Entrar, depois volta    │
/entrar    ──▶   Entrar ──Google──▶ (1º acesso?) ──sim──▶ Onboarding
                                       │não                  │
                                       ▼                     ▼
                 ┌──────────── logado (barra inferior / trilho lateral) ───────────┐
                 │  Perfil  │  Adicionar  │  Diário                                 │
                 └────┬─────┴──────┬──────┴────┬─────────────────────────────────────┘
                      │            │           │
            Editar perfil      Álbum ◀─────────┤ (tocar numa escuta abre a edição)
                 │  └─ Buscar álbum para o top 4
               Conta            └─ Registrar escuta (modal)
```

- ✅ Sem Feed no MVP. A barra tem 3 itens: inferior no celular, lateral fixa no desktop (ver seção 4).
- Rotas do site: `/entrar`, `/entrar/concluido` (a API volta para ela depois do Google; leva ao `voltarPara` ou a `/`), `/primeiro-acesso`, `/` (meu perfil), `/adicionar`, `/album/:mbid`, `/diario`, `/perfil/editar`, `/conta`, `/@:nomeUsuario`, `/@:nomeUsuario/diario`, e `/termos` e `/privacidade`, que abrem com e sem login. Rota que não existe leva a `/`.
- As rotas só aparecem depois de o site tentar voltar à sessão pelo cookie (disco girando enquanto isso): sem sessão, as de logado levam a `/entrar` (com `voltarPara`, menos depois de Sair); logado, `/entrar` leva a `/`; com o onboarding pendente, só `/primeiro-acesso` (a rota do onboarding; o nome vem da API), guardando a página aberta no `voltarPara`; ao concluir, segue para ela (ou `/`).
- Logado abrindo `/@seu-proprio-usuario` vê o próprio perfil com o botão Editar.
- O roteador não casa `/@:nomeUsuario` (pedaço fixo dentro do segmento): a rota é `/:perfil` e a tela confere o `@`; sem ele, leva a `/`. As rotas fixas (`/adicionar`, `/diario`, `/conta`…) ganham da dinâmica.
- Álbum, Editar perfil, Conta e o diário de outra pessoa ficam sem a barra inferior no celular.
- O Voltar dessas telas (e das páginas de Termos e Privacidade) volta à tela anterior no site. Quando ela é a primeira do site na aba (link aberto direto ou a volta do login com o Google), vai ao início, sem deixar a tela no histórico.

## 3. Telas

### A. Entrar
- Nome, frase curta ("Registre os álbuns que você escuta, monte seu top 4 e acompanhe seu diário") e **Continuar com Google**.
- Linha de aceite com links para Termos e Privacidade (abrem na mesma aba; Voltar traz de volta ao Entrar).
- No Safari do iPhone fora do modo instalado: dica "Adicionar à Tela de Início".
- Erros: Google cancelado (volta sem mensagem), conta em exclusão (entrar cancela a exclusão), erro de rede.

### B. Onboarding (uma tela só; na API, "primeiro acesso")
- Nome de usuário (vem com uma sugestão livre baseada no nome do Google, RF-AUTH-09; verificação de disponibilidade enquanto digita), nome de exibição (vem preenchido com o nome do Google), aceite dos termos e declaração de **18 anos ou mais**.
- Aviso junto do campo: depois de escolher, o nome de usuário só pode ser trocado de novo em 30 dias.
- A disponibilidade é consultada 400 ms depois de parar de digitar, só com o formato válido; o resultado fica embaixo do campo ("Verificando…", "Disponível", "Já está em uso", "Esse nome é reservado" ou, se a checagem falhar, "Não foi possível verificar agora").
- Aceite e 18 anos numa caixa só; **Começar** fica desabilitado até marcar. Termos e Privacidade são links que abrem em nova aba, para não perder o que já foi digitado.
- Botão **Começar** → meu perfil vazio (ou o `voltarPara`). Nome que ficou em uso no meio do caminho volta como erro no campo. Começar trava enquanto envia.
- **Sair** discreto embaixo de Começar, para quem entrou com a conta Google errada (mesma regra do Sair da Conta).

### C. Meu perfil
- Cabeçalho: avatar com a inicial, nome de exibição, `@usuario`, bio, botões **Editar perfil** e **Compartilhar** (no celular abre a folha de compartilhar do sistema; no computador copia o link `/@usuario` e avisa "Link do perfil copiado").
- **Top 4**: 4 capas em ordem (tocar abre o Álbum). Cada espaço livre fica tracejado com um botão **+** que abre o **Escolher álbum**: o álbum escolhido entra no fim do top 4 e é salvo na hora ("Top 4 atualizado"), com o carregando da tela enquanto a API copia o álbum. Um álbum que já está no top 4 não muda nada. Reordenar e remover ficam no Editar perfil.
- **Estatísticas**: total de escutas, média, distribuição das notas em 10 barras.
- **Escutas recentes**: últimas 6 no celular e 8 no desktop, com "Ver diário".
- Vazio (perfil novo): mensagem com ação "Registrar minha primeira escuta" → Adicionar.

### D. Perfil de outra pessoa `/@usuario` (só logado)
- Igual ao C, só leitura: sem Editar, com **Compartilhar**, com a barra de navegação normal (sem item marcado). Os espaços livres do top 4 ficam só tracejados, e o "Ver diário" das escutas recentes leva ao diário da pessoa.
- Sem escutas: "Nenhuma escuta ainda" / "Quando {nome} registrar um álbum, as notas e as escutas aparecem aqui.", sem ação.
- **Diário da pessoa** em `/@usuario/diario`: a mesma lista do H, com a mesma rolagem e os mesmos estados, só leitura.
  - Cabeçalho com **Voltar**, "Diário" e o `@usuario`, que leva ao perfil. Sem a barra inferior no celular.
  - Tocar numa escuta abre o Álbum. O comentário aparece inteiro embaixo da escuta, no lugar do ícone.
  - Vazio: "Nenhuma escuta ainda" / "Quando @usuario registrar um álbum, as escutas aparecem aqui.", sem ação.
  - `/@seu-proprio-usuario/diario` leva ao Diário normal (H), com a edição.
- Não logado: vai para **Entrar** e, depois do login (e do onboarding, se for conta nova), volta para o perfil do link.
- Não encontrado: estado "Perfil não encontrado".

### E. Adicionar / busca
- Campo de busca com foco ao abrir sem busca (voltando do Álbum com a busca na tela, sem foco, para o teclado não cobrir os resultados; tocar em Adicionar de novo limpa o campo e o foca), espera de 400 ms depois da última tecla, mínimo 2 caracteres ("Digite pelo menos 2 letras."). Enter busca na hora e fecha o teclado.
- O texto buscado fica na URL (`/adicionar?q=…`), trocando a entrada do histórico: voltar do Álbum reabre a mesma busca.
- 20 resultados por vez; **"Mais resultados"** traz a página seguinte enquanto houver. Falha ao trazer mais vira toast e mantém o que já veio.
- Resultados: capa, título e "tipo · artista · ano", com uma seta. **Só álbuns e EPs**. **Sem estrela de favoritar**.
- Rodapé: "Resultados do catálogo MusicBrainz. Capas via Cover Art Archive." (atribuição).
- Tocar num resultado → Álbum.
- Sem resultado: "Nada encontrado para “…”. Confira a grafia ou busque pelo artista."
- Catálogo fora do ar: mensagem da seção 1, num aviso dentro da busca. Sem conexão e erro: mensagem de estado com "Tentar de novo".

### F. Álbum
- Capa grande (a de 500 px), título, artistas e "tipo · ano". Topo com o botão de voltar (volta à página anterior; aberto por link direto, vai ao início).
- **Registrar escuta** (botão principal). **Sem "Favoritar"**.
- **Minhas escutas** deste álbum: data, nota, comentário; nota atual em destaque. Tocar numa escuta → editar.
- **Faixas**: número, título, duração (m:ss; "–" quando o catálogo não sabe). Com mais de um disco, separadas por "Disco 1", "Disco 2", cada um numerado a partir de 1.
- Estados: esqueleto, sem conexão, erro, **"Álbum não encontrado"** ("Esse link não leva a nenhum álbum. Pode ter um erro de digitação ou ele saiu do catálogo." + "Voltar ao início") e **"Catálogo fora do ar"** ("O MusicBrainz não respondeu agora. Tente em alguns minutos." + "Tentar de novo") quando não há cópia do álbum.
- Álbum mesclado no MusicBrainz: a URL passa a usar o MBID que a API devolveu, sem criar entrada no histórico.

### G. Registrar / editar escuta (modal)
- Título do álbum e artista no topo.
- **Ouvido em**: hoje por padrão; o seletor de data nativo do aparelho, nunca no futuro (a partir de 1900, o limite da API).
- **Nota obrigatória**: 5 estrelas com meia estrela (toque na metade esquerda = meia). **Salvar escuta** fica desabilitado até escolher a nota. Leitor de tela: "Sua nota, 3,5 de 5".
- **Comentário** opcional, até 500 caracteres, com contador.
- **Cancelar** e **Salvar escuta** (travado enquanto envia, para não duplicar). Na edição: **Excluir escuta** (só confirmação).
- Fechar com alteração pendente (Cancelar, Esc, fundo ou Voltar) pergunta: "Descartar as mudanças?" / "O que você preencheu nesta escuta vai se perder." / **Continuar editando** e **Descartar**.
- Abrir o modal empurra uma entrada no histórico: o **Voltar do celular fecha o modal** em vez de sair da página.
- Excluir pergunta: "Excluir esta escuta?" / "A nota e o comentário somem do seu diário. Não dá para desfazer." / **Excluir**.
- Toasts: "Escuta salva", "Escuta atualizada", "Escuta excluída". Erro de campo da API vai para o campo; escuta que sumiu, álbum não encontrado, catálogo fora do ar e sem conexão viram toast.

### H. Diário
- Agrupado por mês ("Dezembro de 2026") e dia ("Hoje · 15 dez", "Ontem · 14 dez", "12 dez").
- Cada linha: capa pequena, título, artista, nota em estrelas, ícone se tem comentário. Tocar abre a edição da escuta (não leva ao Álbum); salvar ou excluir atualiza a lista.
- Rolagem infinita (cursor): a página seguinte é pedida antes de o fim da lista aparecer, com linhas de esqueleto no fim enquanto chega. Se ela falhar, a lista para de pedir e mostra "Não deu para carregar as escutas mais antigas." com **Tentar de novo**.
- Carregando: linhas de esqueleto. Sem conexão e erro: mensagem com **Tentar de novo**.
- Vazio: "Seu diário começa na primeira escuta" / "Registre o primeiro álbum que você ouvir e ele aparece aqui, separado por dia." + **Registrar um álbum** → Adicionar.

### I. Editar perfil
- Cabeçalho com **Cancelar** e **Salvar**. Cancelar, o Voltar do celular ou um link com mudanças não salvas pergunta: "Descartar as mudanças?" / "O que você mudou no perfil vai se perder." / **Continuar editando** e **Descartar**. Sem mudanças, volta direto.
- Nome de exibição, nome de usuário (disponibilidade ao vivo, "Seu nome atual" com o nome de agora; bloqueado com "Você pode trocar de novo a partir de 15 jan" se a última escolha tiver menos de 30 dias), bio com contador.
- **Álbuns favoritos (top 4)**: 4 posições numeradas; cada uma com capa, título, artista, **Subir**, **Descer** e **Remover**; posição vazia com **Adicionar álbum**. Reordenar só pelas setas por enquanto (arrastar fica para depois). Cada mudança leva o foco ao botão que faz sentido depois dela.
  - **Adicionar álbum** abre o modal **Escolher álbum** (tela cheia no celular, 560 px no desktop) com a mesma busca do Adicionar; tocar num resultado fecha o modal com ele. O Voltar do celular fecha o modal. Escolher um álbum que já está no top 4 leva ele para o fim.
  - Sem buracos: **Remover** faz os álbuns de baixo subirem, e as posições vazias ficam sempre no fim.
  - Ao escolher um álbum na busca, a posição já aparece preenchida com o que veio da busca (capa, título, artista). Ao mesmo tempo, o site pede o detalhe do álbum em segundo plano, sem esperar a resposta nem mostrar erro: isso faz a API copiar o álbum do MusicBrainz antes do **Salvar**. Sem isso, salvar com álbuns que ninguém abriu ainda pode levar uns 20 segundos (a API copia um de cada vez, na fila de 1 req/s ao MusicBrainz).
  - **Salvar** fica travado e com carregando enquanto grava: se a cópia em segundo plano não terminou ou falhou, a API copia o álbum no próprio salvar.
- **Salvar** manda só o que mudou, nas duas rotas ao mesmo tempo (nomes e bio; top 4). Tudo certo: vai para o Meu perfil, no lugar da tela de editar (o Voltar de lá não reabre o formulário), já com os dados novos e "Perfil atualizado" (sem mudanças, vai sem toast). Enquanto salva, Cancelar, o link para Conta e o Voltar do celular ficam travados. Se uma parte falhar, a tela fica com o erro (no campo ou em toast) e a outra já ficou salva; salvar de novo manda só o que falta. Álbum do top 4 que não existe: "Um álbum do top 4 não foi encontrado" / "Remova-o e escolha de novo.". Álbum repetido no top 4: "Há um álbum repetido no top 4" / "Remova um deles e salve de novo.". Nome de usuário trocado antes da hora (a conta guardada estava velha): o campo trava com a data liberada e volta ao nome atual.
- Carregando o top 4: esqueleto. Sem conexão e erro: mensagem com **Tentar de novo**.
- **Sem "Músicas favoritas"**.
- Link para **Conta**.

### J. Conta
- Cabeçalho com **Voltar**, que volta para a tela de onde a pessoa veio (Editar perfil ou, no desktop, a que estava aberta); aberta por link direto, vai ao Meu perfil.
- Sair, sair de todos os dispositivos.
  - Sair só acaba a sessão quando a API confirma (só ela apaga o cookie). Se falhar, toast "Não foi possível sair agora" (com o motivo embaixo) e a pessoa continua logada para tentar de novo.
  - Sair de todos pergunta antes: "Sair de todos os dispositivos?" / "Você vai precisar entrar de novo em todos os aparelhos, inclusive neste." / **Sair de todos**. Depois vai para Entrar. Se falhar, toast "Não foi possível sair dos dispositivos agora".
  - Enquanto uma saída está a caminho, as duas e o Excluir conta ficam travados, com "Saindo…".
- Exportar meus dados: baixa na hora o JSON com o nome que a API manda (`sonora-<usuário>-<data>.json`), com "Exportando…" enquanto isso e o toast "Arquivo … baixado". Passou das 5 do dia: "Limite de exportações" / "Dá para exportar até 5 vezes por dia. Tente de novo mais tarde.".
- Excluir conta: dialog "Excluir sua conta?" / "Sua conta some do ar agora e é apagada de vez em 7 dias, com todas as escutas. Entrar de novo nesse prazo cancela.", com "Digite **<usuário>** para confirmar". **Excluir conta** só libera quando o nome confere. Nome recusado pela API: erro no campo; outro erro: toast e o dialog fica aberto. Deu certo: vai para Entrar com "Exclusão agendada para daqui a 7 dias".
- Links: **Termos de Uso** (`/termos`) e **Política de Privacidade** (`/privacidade`), por enquanto com "Em breve" até os textos existirem; **Sobre o catálogo (MusicBrainz)** abre o site do MusicBrainz em nova aba.
- "Entrou como <e-mail>" no fim.

## 4. Versão desktop

Vale a partir de **900 px** de largura (o `md` do MUI). Abaixo disso é a versão celular descrita na seção 3. No protótipo, o seletor **Celular / Desktop** na lateral troca a moldura.

**Moldura das telas logadas**: barra lateral fixa de 248 px à esquerda + conteúdo à direita, limitado a 1080 px e centralizado.

| Barra lateral (de cima para baixo) | Comportamento |
|---|---|
| Marca "Sonora" | Símbolo do disco + nome |
| Botão primário **Registrar escuta** | Abre Adicionar (busca). É o mesmo destino do "Adicionar" do celular |
| Perfil · Diário | Item atual com fundo de superfície e ícone na cor primária |
| Usuário (avatar, nome, @) no rodapé | Abre Conta |

| Tela | Desktop |
|---|---|
| A. Entrar | Duas colunas: disco à esquerda; nome, texto e "Continuar com Google" à direita. Sem a dica do iPhone |
| B. Onboarding | Coluna estreita, centralizada na altura, sem barra lateral |
| C. Meu perfil / D. Perfil de outra pessoa | Coluna esquerda (até 360 px): cabeçalho, ações, top 4, notas. Coluna direita: escutas recentes em grade (8 no desktop, 6 no celular). Os dois com a barra lateral |
| E. Adicionar | Coluna estreita |
| F. Álbum | Esquerda: capa grande, título, artista, "Registrar escuta". Direita: suas escutas e faixas. Barra lateral marca a origem, que o link guarda no `state` da rota: aberto de um perfil (o seu ou o de outra pessoa) ou do diário de outra pessoa, marca Perfil. Da busca, nada fica marcado ("Registrar escuta" já é o destaque); o seu Diário não leva ao Álbum. Aberto por link direto, nada fica marcado |
| G. Registrar / editar escuta | **Dialog centralizado** de até 480 px, sem a alça da folha. Mesmo conteúdo e mesmas regras |
| H. Diário | Coluna estreita (até 680 px), mesma lista do celular, com destaque ao passar o mouse |
| I. Editar perfil | Título à esquerda; Cancelar e Salvar (botão primário) à direita. Esquerda: nome, usuário, bio, link para Conta. Direita: top 4 |
| J. Conta | Coluna estreita (até 680 px), barra lateral com o usuário marcado |
| Estados | Iguais, centralizados na área de conteúdo. O esqueleto de carregamento segue as duas colunas do perfil |

- Listas e cartões ganham estado de *hover*; foco visível continua igual.
- No app real, a ordem dos itens no DOM acompanha a ordem visual de cada versão (no protótipo a barra é reordenada com CSS para reaproveitar o markup).
