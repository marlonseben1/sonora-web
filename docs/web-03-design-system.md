# Sonora — Design system e guidelines de UI

> ✅ Identidade **provisória: direção "Original"** do protótipo, **só tema escuro**. Os valores abaixo são os do objeto `PRESETS.original.escuro` em `docs/prototipo/index.html`; mudou lá, muda aqui. Depois são portados para o tema do MUI no `sonora-web`.

## 1. Marca

| Item | Situação |
|---|---|
| Nome | "Sonora"|
| Logo | ✅ **Disco**: `docs/brand/simbolo.svg` + nome "Sonora" em Space Grotesk 700 ao lado. O nome vira curva no SVG final do logo horizontal |
| Ícone da PWA | `docs/brand/icone-app.svg` (símbolo em 70% sobre o fundo, dentro da zona segura do maskable) → PNGs 192, 512 e maskable. Conferir o favicon de 16 px |
| Ícones de interface | ✅ **Material Icons Rounded** (`@mui/icons-material`, `*Rounded`, importados um a um). As estrelas da nota são desenho próprio |
| Tom de voz | Próximo e curto, em PT-BR, sem jargão técnico. "Escuta", não "log"; "Diário", não "histórico" |

> **Onde testar:** `docs/prototipo/index.html` (painel "Tema"). As direções Encarte e Fita e a versão clara da Original continuam lá só como referência; não estão em uso.

## 2. Cores

### 2.1 Valores (tema escuro)

| Token | Valor | Uso |
|---|---|---|
| `fundo` | `#14120F` | Fundo da página, barra de navegação |
| `superficie` | `#211D18` | Cartões, campos, modais, painel de estatísticas |
| `linha` | `#2E2922` | Bordas e divisores (borda de campo abaixo de 3:1, ver a seção de contraste) |
| `texto` | `#F4EFE6` | Texto principal |
| `texto-2` | `#A89F90` | Texto secundário, metadados, estrela vazia |
| `primaria` | `#F26B3A` | Botão principal, item ativo da navegação, links, foco |
| `sobre-primaria` | `#14120F` | Texto e ícone sobre a primária |
| `nota` | `#E9B949` | Estrelas preenchidas e barras da distribuição |
| `erro` | `#FF7A6B` | Erros, ações destrutivas |
| `sucesso` | `#7BCB8A` | "Disponível", confirmações |

### 2.2 Tokens que ainda faltam

| Token semântico | Uso |
|---|---|
| `superficieElevada` | Se um dia houver modal sobre cartão (hoje não precisa) |
| `textoDesabilitado` | Hoje é `opacity: .45` no botão |
| `aviso` (+ fundos de sucesso, erro e aviso) | Quando houver faixa de aviso colorida |
| `foco` | Anel de foco |

### 2.3 Regras de contraste (WCAG 2.2 AA)
- Texto normal ≥ 4,5:1 contra o fundo onde aparece; texto ≥ 24 px ou negrito ≥ 18,7 px ≥ 3:1.
- Ícones e bordas de campo ≥ 3:1.
- Estrela preenchida × vazia distinguíveis **também por forma** (contorno × preenchida), não só por cor.
- Toda combinação texto/fundo usada vai na tabela abaixo.

| Combinação | Contraste | Mínimo | |
|---|---|---|---|
| `texto` / `fundo` | 16,3:1 | 4,5 | ✅ |
| `texto` / `superficie` | 14,6:1 | 4,5 | ✅ |
| `texto-2` / `fundo` | 7,1:1 | 4,5 | ✅ |
| `texto-2` / `superficie` | 6,4:1 | 4,5 | ✅ |
| `sobre-primaria` / `primaria` (botão) | 6,2:1 | 4,5 | ✅ |
| `primaria` como texto / `fundo` | 6,2:1 | 4,5 | ✅ |
| `primaria` como texto / `superficie` | 5,5:1 | 4,5 | ✅ |
| `nota` / `fundo` | 10,2:1 | 3 | ✅ |
| `erro` / `fundo` | 7,3:1 | 4,5 | ✅ |
| `sucesso` / `fundo` | 9,6:1 | 4,5 | ✅ |
| `linha` / `superficie` (borda de campo) | **1,2:1** | 3 | ⚠️ mantido por decisão do dono (2026-12-15); resolver antes de abrir ao público |

## 3. Tipografia

✅ **Space Grotesk** (500 e 700) para `display` e `titulo`; **Inter** (400 a 700) para o resto.

| Papel | Uso |
|---|---|
| `display` | Nome do perfil, título do álbum no detalhe |
| `titulo` | Título de tela e de seção |
| `corpo` | Texto corrido, comentários |
| `rotulo` | Botões, campos, navegação |
| `legenda` | Metadados (ano, tipo, data) |
| `numero` | Notas e estatísticas (algarismos tabulares) |

Regras: corpo ≥ 16 px no celular (evita zoom do iOS em campos), altura de linha 1,4–1,6, no máximo 2 famílias, fontes servidas pelo próprio site (sem Google Fonts em runtime, para não vazar o IP do usuário).

## 4. Espaçamento, forma, elevação, movimento

- **Espaçamento**: escala de 4 px (4, 8, 12, 16, 24, 32, 48). Margem lateral de 20 px no celular.
- **Raio**: base `--raio: 12px` (botões, campos, cartões); capa de álbum com metade (6 px); folha de modal 24 px no topo; avatar, chips e botões pequenos com raio cheio.
- **Capa de álbum**: sempre quadrada, com raio pequeno e borda sutil para capas claras sobre fundo claro (ou escuras sobre escuro).
- **Elevação**: no máximo 2 níveis (superfície e modal).
- **Movimento**: 150–250 ms, easing padrão; nada essencial depende de animação; respeita `prefers-reduced-motion`.
- **Alvos de toque**: ≥ 44 × 44 px, inclusive cada meia estrela (a estrela inteira tem ≥ 44 px e é dividida ao meio).

## 5. Componentes (`shared/ui` e módulos do `sonora-web`)

| Componente | Onde mora | Observações |
|---|---|---|
| `CapaAlbum` | `modules/entidades/catalogo` | Quadrada, ocupa a largura de quem a contém (quem usa define o tamanho: 48 na lista, 108 no cartão, a coluna no top 4, 240+ no Álbum). Capa guardada: baixa com o token quando entra na tela (`IntersectionObserver`), mostra como `blob` e libera ao sair; capa do Cover Art Archive: `<img loading="lazy">`. Se a de 500 falhar, tenta a de 250; placeholder também se o download falhar; placeholder sem capa (inicial sobre `hsl(tom 32% 34%)`, com o tom tirado do MBID, sem paleta no tema), `alt` = "Capa de {título}" |
| `CartaoAlbum` | `modules/entidades/catalogo` | Capa + título + artista (top 4, resultados) |
| `NotaEstrelas` | `modules/fluxos/escutas` | Só leitura (`role="img"`, "3,5 de 5"). A edição é o `SeletorNota`: estrelas de 50 px, toque na metade esquerda dá meia. Por trás, um `<input type="range">` nativo fora da vista ("Sua nota", `aria-valuetext="3,5 de 5"`), que o teclado e os leitores de tela do celular mudam meia estrela por vez; o anel de foco aparece em volta das estrelas |
| `CampoBusca` e `ResultadosBusca` | `modules/entidades/catalogo` | A busca no catálogo, usada pelo Adicionar e pelo Escolher álbum. Quem usa guarda o texto e a espera de 400 ms; `ResultadosBusca` mostra dica, esqueleto, fora do ar, sem conexão, erro, vazio e a lista com "Mais resultados". Sem `aoEscolher`, cada resultado abre o Álbum; com ele, tocar escolhe o álbum |
| `DialogEscolherAlbum` | `modules/entidades/catalogo` | Aberto pelo `CatalogoDialogs.escolherAlbum()`, devolve o álbum escolhido. Tela cheia no celular, 560 px no desktop; o Voltar do celular fecha |
| `EditorTop4` | `modules/fluxos/perfil` | As 4 posições do top 4 no Editar perfil: Subir, Descer e Remover por álbum, Adicionar álbum nas vazias, sempre sem buracos |
| `DialogExcluirConta` | `modules/entidades/usuario` | Aberto pelo `UsuarioDialogs.excluirConta(nomeUsuario)`: texto da carência, campo para digitar o nome de usuário e **Excluir conta** em vermelho, liberado só quando o nome confere. Chama a API e fecha com `true` quando a exclusão foi agendada |
| `DialogEscuta` | `modules/fluxos/escutas` | Registrar e editar escuta; aberto pelo `EscutasDialogs` (`registrar(album)`, `editar(escuta)`). Folha de baixo no celular, dialog de 480 px no desktop |
| `LinhaEscuta` | `modules/fluxos/escutas` | Linha do diário e das escutas recentes |
| `CabecalhoPerfil` | `modules/fluxos/perfil` | Avatar, nomes, bio, ações |
| `DistribuicaoNotas` | `modules/fluxos/perfil` | 10 barras + resumo textual para leitor de tela |
| `TituloSecao` | `shared/ui` | Título + contagem ou ação opcional ("Ver diário") |
| Campo de busca | `TextField` direto no `containers/adicionar` (por ora a única busca) | Ícone, `type="search"`, `enterkeyhint="search"`; sem o "x" nativo |
| `EmptyState` | `shared/ui` | Vazio, erro, sem conexão, não encontrado (ícone, título, texto, ação) |
| `Loading` | `shared/ui` | Pilha de bloqueios de tela, com o **disco girando** |
| `Esqueleto` | Com cada tela (perfil em `modules/fluxos/perfil`; busca e álbum nos containers) | Esqueletos de listas, perfil e álbum |
| `TextoOculto` | `shared/ui` | Texto só para o leitor de tela (o "Carregando" dos esqueletos e do `Loading`) |
| `AvatarInicial` | `shared/ui` | Círculo com a inicial (72 no perfil, 36 no rodapé da barra lateral) |
| `Dialogs` | `shared/ui` | `Dialogs.open(Componente, props)` devolve uma promessa com o resultado; `Dialogs.confirm({ titulo, texto, confirmar, cancelar?, perigo? })` devolve `true` só se confirmar. O `DialogsHost` fica na raiz do app. `useVoltarFechaDialog` faz o Voltar do celular fechar o dialog (com opção de perguntar antes) |
| `Notify` | `shared/ui` | Toasts via `sonner` |
| `BarraNavegacao` | `app/layouts` | Barra inferior (celular) e barra lateral fixa de 248 px a partir de `md`: marca, botão primário "Registrar escuta", Perfil, Diário, usuário no rodapé |
| `LayoutLogado` | `app/layouts` | Barra + área de conteúdo (máx. 1080 px; variante estreita de 680 px). Duas colunas via `Grid` a partir de `md` |

**Porte para o MUI**: os tokens viram `createTheme` (palette, typography, shape, spacing, components overrides) em `src/app/tema/`. `spacing: 4`, então `theme.spacing(n)` é `4n` px e segue a escala acima (`p: 4` = 16 px). Cada token entra no tema quando a primeira tela o usa. Componentes do MUI são usados diretamente quando servem (Button, TextField, Dialog, Skeleton); o que for só nosso fica nos lugares da tabela acima.

## 6. Guidelines de UI para o Claude (vai para o `CLAUDE.md` do `sonora-web`)

## UI — regras obrigatórias

### Tokens e tema
- Nunca usar hex, rgb ou px soltos quando existe token ou valor do tema (`theme.palette`, `theme.spacing`, `theme.typography`).
- Cores sempre pelo papel semântico (`primaria`, `textoSecundario`), nunca pelo nome da cor.

### Componentes
- Antes de criar, procurar em `shared/ui` e no módulo do domínio. Criar só com um uso real; sobe para `shared/` só no segundo módulo.
- Capa de álbum sempre pelo `CapaAlbum`; nota sempre pelo `NotaEstrelas`.

### Estados (toda tela assíncrona)
- Toda tela que busca dado tem: esqueleto na primeira carga, vazio com ação, erro com "Tentar de novo" e sem conexão.
- Botão que dispara requisição mostra "Salvando…" e fica desabilitado até responder.

### Texto e i18n
- Nenhum texto de interface direto no JSX: sempre do arquivo de textos.
- Mensagens de erro vêm do `codigo` do envelope de erro (mapa no `shared/errors/normalize`), nunca da `mensagem` crua da API.
- Datas pelo dayjs com locale `pt-br` ("15 dez", "Dezembro de 2026").

### Acessibilidade
- Contraste AA, foco visível, alvos de 44 px, `aria-label` em botão só com ícone.
- Imagem decorativa com `alt=""`; capa com `alt` do título.
- Nada só por cor (estrelas, erros).
- Respeitar `prefers-reduced-motion`.

### Layout
- Mobile first; funciona de 320 px ao desktop; respeita `safe-area-inset`.
- Um único ponto de troca: `theme.breakpoints.up('md')` (900 px). Abaixo, barra inferior e uma coluna; acima, barra lateral e duas colunas onde o doc web-02 (seção 4) indicar.
- Modal de formulário: folha de baixo no celular, `Dialog` centralizado (máx. 480 px) no desktop. Toast embaixo no celular, canto inferior direito no desktop.
- Sem rolagem horizontal na página (listas horizontais só dentro de contêiner próprio).

### Segurança na UI
- Texto de usuário (bio, comentário) sempre como texto; nunca `dangerouslySetInnerHTML`.
- Nunca guardar token em `localStorage`/`sessionStorage`.
