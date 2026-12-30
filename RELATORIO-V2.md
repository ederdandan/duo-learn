# Duo Learn v2.0.0 — relatório de entrega e testes (29–30/12/2026)

Autorização do Eder (29/12/2026 à noite): deixar o app 100% funcionando,
subir no GitHub Pages, rodar bateria de pelo menos 20 testes de carga,
corrigir o que aparecer. Ele testa no aparelho em 30/12/2026.

## O que entrou

- **4 trilhas** (Crianças, Adolescentes nova, Adultos, 60+) × **20 lições A1**
  em micro-histórias = 80 lições, 3 chunks novos por lição com reaparição
  programada, diálogo-escuta sem texto → prática guiada (5 exercícios) →
  micro-dica → produção guiada por checklist no aparelho, sem IA.
- **Eixo de nível**: perfil guarda trilha + nível; nivelamento curto sem
  punição ou autodeclaração; A2/B1 aparecem como "em breve — comece pelo A1"
  (estrutura pronta, conteúdo é a próxima etapa rumo às 40 lições/trilha/nível).
- **Pacote A inteiro**: áudio da resposta só depois de responder; validação
  nunca aceita frase sem a negação (fronteira de palavra); missões sempre
  viáveis (combo persiste no dia, revisão só vencida, treino não farma
  missão); subir limite de corações não enche na hora; erro ao salvar avisa;
  dado corrompido preservado, nunca sobrescrito; versão 2.0.0 visível +
  buscar atualização.
- **Banco local**: chave `duo-learn:v2` versionada, migração da v1 sem perder
  perfis/XP/progresso (chave v1 nunca apagada), duas abas com merge por
  evento `storage`, backup exportar/importar com merge que relata o que
  entrou, histórico podado.
- **Prática sob demanda**: gerador local recombina só chunks aprendidos
  (offline, custo zero), XP de treino decrescente (10→…→0), revisão
  espaçada Leitner, as 360 perguntas antigas viraram banco de revisão/treino,
  ranking separado por trilha.
- **PWA/privacidade**: SW novo sem misturar versões, offline do núcleo,
  microfone exige rede e a tela avisa (digitar é equivalente), GoatCounter e
  Google Fonts **removidos** — zero rastreador/fonte externa no build.
- **Validador no build**: contagem, ids únicos, chunks=3, exercícios=5 na
  ordem, answerIndex, wordbank contém a resposta, checklist, negação nas
  alternativas, diálogo 4–6, reaparição válida, missão viável. Build falha
  se violar.

## Bateria de testes

- **21 testes de regra** (`npm test`): negação/fronteira/alternativas,
  checklist, corações, missões viáveis, combo, XP decrescente, migração
  v1→v2, corrompido preservado, erro ao salvar, poda, merge de backup,
  gerador só com chunk aprendido, nivelamento. **21/21 verdes.**
- **Playtest** (`scripts/playtest.mjs`): 1 lição completa por trilha em
  390×844 (erro proposital em Adultos voltando no fim), treino sob demanda,
  ranking, perfil, desktop 1280×800, paisagem 844×390, ~40 screenshots
  olhadas. **OK, sem erro de console nem overflow.**
- **Bateria de sessões/carga local** (`scripts/battery.mjs`): **26 sessões,
  26/26 OK** na rodada final:
  1–4. Lição 1 completa das 4 trilhas (390×844)
  5. Erro volta no fim e entra na revisão
  6. Fala sem negação recusada ("I can" × "I can't")
  7. Produção incompleta → feedback do que faltou → completa
  8. Corações zerando sem travamento
  9. Mudo ligado libera transcrição
  10. Recarregar no meio da lição retoma
  11. Nivelamento curto sem punição
  12. A2/B1 honestos, sem botão morto
  13. Backup velho importado não descarta progresso mais novo
  14. Migração v1→v2 preserva perfil e 340 XP, chave v1 intacta
  15. Dado corrompido preservado em cópia, nunca sobrescrito
  16. Duas abas: progresso de uma não apaga a outra
  17. Offline: recarrega sem rede e abre
  18. Desktop 1280×800 jogável
  19. Paisagem 844×390 no 60+ sem overflow
  20. Carga local: 8 perfis, histórico de 200 itens/perfil, 150 revisões/
      perfil, 180 KB de estado — abriu em ~0,55 s
  21. Treino sob demanda repetido: XP anunciado 10 → 6 → 2 (sem farm)
  22. Ranking separado por trilha
  23. Revisão vencida abre e responde
  24–25. Lição 20 completa (fim da trilha) em Crianças e Adultos
  26. 60+ com fonte de 20px

  Carga foi local/simulada, como combinado — nada de martelar o GitHub Pages.

## Defeitos achados no caminho e corrigidos

- Validador × conteúdo: contrações sem apóstrofo ("cant", "dont", "id like")
  não casavam com a normalização — normalizador aprendeu as formas e a
  trava de negação passou a reconhecê-las; wordbank com tile "I'd" agora
  conta como "i"+"would" na conferência.
- Conteúdo: gap da teens-08 tinha distratores duplicados ("I'm"/"I am") —
  trocado por "I is".
- Teste do gerador usava ids da lição-semente — atualizado para os ids reais.
- Bateria (script, não app): erro proposital fora de ordem e seletor sem
  `exact` casando "speak"/"speaks" — corrigidos e rodada refeita 26/26.
- Na frente do app: overflow no formulário do Perfil, rótulo cortado no
  60+, escuta em paisagem atrás do rodapé — corrigidos e retestados.

## Sem prova (só o celular do Eder confirma)

TTS real e diferença de tom entre falantes do diálogo, microfone de verdade
(headless só exercitou digitar), iOS/Safari (autoplay de voz), instalação
PWA e atualização por cima da v1 instalada, e se a família entende o formato
novo sem explicação.

## Pendências honestas / próximos passos

- A2/B1 ainda sem conteúdo (tela diz isso); meta de 40 lições/trilha/nível
  segue como v2.1+ (hoje: 20 A1/trilha + banco de revisão das 360 antigas).
- Adolescentes não tem banco antigo — a revisão dela nasce dos erros v2.
- `reappearsIn` é reaparição programada; o reuso literal nos diálogos existe
  (medido nas frentes de conteúdo), mas nem todo chunk reaparece
  textualmente nas 2 lições-alvo — a revisão espaçada cobre o retorno.
- Paisagem na escuta do 60+ ainda pede rolagem curta até "Revelar o texto".
- Bundle ~492 KB (134 KB gzip) com as 80 lições embutidas — aceitável pro
  Pages/offline; fatiar por trilha é melhoria futura se pesar no aparelho.

## Publicação conferida

Push `234ee84` em `ederdandan/duo-learn`, workflow "Deploy to GitHub Pages"
concluído com sucesso. Site no ar conferido por fora: HTML novo, bundle
`assets/index-DeDTUl6o.js` (mesmo hash do build local jogado no playtest),
versão 2.0.0 e lições das 4 trilhas presentes no bundle, zero
GoatCounter/Google Fonts, SW v2 servido. O navegador headless deste
ambiente não navega para fora (túnel bloqueado), então a lição jogável foi
provada no build idêntico local — a abertura no aparelho é a conferência
final do Eder.

## v2.1.0 — temas, fonte e modos de leitura (30/12/2026)

Pedido do Eder: "Add temas, modos de leitura, possibilidade de aumentar e
diminuir o tamanho da fonte. E outras coisas que faz sentido ter nesse
tipo de app". Preferências **por perfil** (cada pessoa da família tem as
suas no mesmo aparelho), com espelho no aparelho para a tela de perfis já
abrir no tema do último perfil usado. Migração do estado v2.0.0 sem perder
progresso, mudo nem preferências.

O que entrou, tudo nos Ajustes em seções no Perfil (valor atual ao lado,
uma escolha por folha), tela de lição limpa:

- **Temas**: claro / escuro / seguir o aparelho (reage à troca do sistema
  sem recarregar). Escuro de verdade em todas as telas — o tema remapeia a
  paleta inteira (superfícies, textos, feedback certo/errado, dica,
  ranking), com contraste medido no playtest.
- **Cor de destaque**: roxo, verde, azul, laranja, rosa (tons escolhidos
  para texto branco sobre o botão passar em contraste).
- **Tamanho da fonte**: A− / A+ em 5 degraus (Pequena → Enorme) sobre a
  base da trilha (60+ parte de 20px e chega a 27,5px), aplicado ao app
  inteiro e persistido.
- **Modos de leitura** (valem depois da revelação; a escuta sem texto
  continua sem texto em todos): ouvir e ler junto (fala atual destacada
  durante o TTS — destaque por fala, não palavra a palavra, que o TTS do
  navegador não garante), inglês + tradução, só inglês, tradução escondida
  com toque para revelar. Vale também para os blocos aprendidos.
- **Extras que fazem sentido**: velocidade da voz (5 opções sobre a base
  da trilha), historinha automática ao entrar na lição, efeitos de
  acerto/erro separados do mudo da voz, mudo também dentro da lição,
  reduzir animações (seguindo o aparelho ou forçado), contraste reforçado,
  status de conexão/instalado e rever o tutorial.

Testes: 26 testes de regra (5 novos: tema/movimento, degraus de fonte,
preferências inválidas, migração v2.0→v2.1, ida e volta das preferências);
`scripts/playtest-prefs.mjs` com 34 verificações — lição completa no escuro
com fonte máxima, claro com fonte mínima, os 4 modos de leitura com a
escuta sem texto preservada, troca de ajustes pela tela persistindo após
recarregar, seguir-o-aparelho reagindo à troca simulada do sistema,
migração v2.0 com XP/mudo preservados, 60+ fonte máxima em paisagem com
botão principal visível, desktop escuro e ranking; contraste medido
(principal escuro 19,15; secundário 8,76; feedback de erro 8,27; claro
5,53); ~19 screenshots olhadas. Regressão: playtest das 4 trilhas OK e
bateria de 26 sessões 26/26.

Defeitos achados e corrigidos no caminho: linha de ajuste com valor longo
("Seguir o aparelho") estourava a largura com fonte máxima (overflow de
32px) — valor agora quebra dentro da linha; harness de teste re-semeava o
estado a cada recarregamento e mascarava a persistência — corrigido e
retestado.

Sem prova (só o celular do Eder confirma): TTS real com destaque
acompanhando a fala, microfone, iOS/autoplay da historinha automática,
instalação/atualização por cima da v2.0.0 e se a família acha os ajustes
sem explicação.

## v2.2.0 — tema Livro, modo leitura (30/12/2026)

Pedido do Eder: "Add o tema modo leitura como se fosse ler livro". Novo tema
**Livro** na mesma folha de temas dos Ajustes (Perfil → Ajustes → Tema), ao
lado de seguir o aparelho/claro/escuro, preferência por perfil como as demais:

- **Página de livro**: fundo papel sépia quente com grão sutil, tinta
  marrom-escura, cartões em papel mais claro com sombra de folha e coluna de
  leitura confortável (máx. 40rem) nos cartões de texto.
- **Serifada de leitura** (Georgia/Palatino do aparelho, sem fonte externa —
  offline continua) no diálogo/transcrição, micro-dica, blocos aprendidos,
  frases dos exercícios e títulos; linha espaçada (1.75) nos textos de
  leitura. Botões e navegação continuam na fonte do app.
- **Paleta quente coerente**: certo vira verde-oliva, errado terracota,
  destaque escolhido em versão tinta (os 5 acentos), corações e progresso
  distinguíveis sem neon sobre o papel. Contraste medido: texto principal
  11,36 sobre o papel; tradução 5,78; feedback de erro 6,52; rótulo de
  destaque 6,44. Com contraste reforçado ligado, a tinta escurece e o papel
  continua papel (tradução 9,74).
- Funciona com os 4 modos de leitura (escuta sem texto preservada em todos;
  destaque da fala em papel marcado), fonte A−/A+ nos 5 degraus, reduzir
  animações, 60+ fonte máxima, desktop e paisagem. Migração do estado
  v2.1.0 sem perder progresso/preferências; tema inválido cai no padrão.

Testes: 26 testes de regra (tema Livro incluído: resolve sempre para Livro,
preferência salva e inválida tratada); `scripts/playtest-book.mjs` com 28
verificações — lição completa no Livro em 390×844 (escuta, transcrição,
erro, dica, produção, tela final), modos de leitura no papel, contraste
reforçado, escolher Livro na folha persistindo após recarregar com XP
preservado, troca Livro→escuro→claro sem resíduo de papel, 60+ fonte máxima
em paisagem com botão principal visível e desktop; 16 screenshots olhadas.
Regressão: playtest de preferências da v2.1 (34 verificações), playtest das
4 trilhas e bateria de 26 sessões.

Defeito achado e corrigido no caminho: roxo/azul vivos do destaque e do
cartão de revisão destoavam do papel — paleta de destaque ganhou versão
tinta dentro do tema Livro e foi retestada nos prints.

Sem prova (só o celular do Eder confirma): TTS real com destaque da fala,
microfone, iOS e atualização por cima da v2.1.0 instalada.

## v2.3.0 — áudio/TTS menos robótico (30/12/2026)

Feedback real do Eder no aparelho: "Não gostei muito do áudio... está muito
robótico e não dá pra entender direito". Causas no código: a seleção pegava
a primeira voz en-US da lista (sem esperar `voiceschanged` nem ranquear
qualidade), o diálogo distorcia a mesma voz com pitch 1.15/0.85 e o
"devagar" era 0.6× (robô em câmera lenta). O que mudou:

- **Ranking de vozes por qualidade** (`scoreVoice`/`rankVoices` puros e
  testados): natural/neural/premium/enhanced e vozes conhecidas boas
  (Google US English, Microsoft Aria/Jenny/Guy/Ana, Samantha, Karen, Daniel,
  Moira, Tessa…) vencem; compact/robotic/espeak e vozes de brincadeira vão
  pro fim. Qualidade manda mais que sotaque (natural britânica > compacta
  americana); em qualidade igual, en-US vence. A lista é vigiada desde a
  abertura (`voiceschanged`) e a fala espera um instante se a lista ainda
  não chegou, em vez de fixar voz ruim ou cair na padrão do aparelho.
- **Ajustes → Voz em inglês** (Perfil → Ajustes): "Automática (melhor do
  aparelho)" mostrando qual voz está usando, ou escolha manual entre as
  vozes em inglês do aparelho, cada uma com botão de exemplo
  ("Hi! Let's learn English together.") — o exemplo toca mesmo com o som
  desligado, porque é pedido explícito. Escolha por perfil, persistida;
  se a voz sumir (troca de aparelho), volta pra automática com aviso.
- **Diálogo com dois falantes de verdade**: havendo 2+ vozes boas, A e B
  usam vozes diferentes (preferência por gêneros diferentes pelo nome);
  com uma só, mesma voz com pitch sutil 1.03/0.97 (antes 1.15/0.85).
  Pausa natural de 380 ms entre falas, pontuação garantida no texto falado
  e frase longa quebrada em trechos com respiro.
- **Prosódia**: "devagar" 0.7× (antes 0.6×); taxas base revisadas
  (crianças 0.92, adolescentes 0.98, adultos 0.95, 60+ 0.82 — 0.75 soava
  arrastado); taxa final com piso 0,55 e teto 1,3 mesmo combinando ajustes;
  volume máximo. Áudio de resposta continua só depois de responder.
- **Orientação honesta**: se o aparelho só tem voz básica/robótica (ou
  nenhuma em inglês), os Ajustes de Voz mostram aviso em português com o
  caminho pra baixar voz de qualidade no Android (Configurações →
  Acessibilidade/Idiomas → Saída de texto para voz → Serviços de fala do
  Google → inglês dos EUA) e no iPhone (Ajustes → Acessibilidade →
  Conteúdo falado → Vozes → Premium/Aprimorada). Sem link externo.

Testes: 32 testes de regra (6 novos de voz: ranking natural > compacta,
en-US em empate, escolha salva/sumida, par de vozes do diálogo, pitch
sutil/devagar 0,7×, texto falado); novo `scripts/playtest-voice.mjs` com
23 verificações e `speechSynthesis` falso controlável — só voz compacta
mostra aviso, `voiceschanged` trazendo vozes boas troca a automática pra
Aria, exemplo toca na voz certa, escolha persiste após recarregar, diálogo
com duas vozes e pitch 0.97/1.03, voz salva sumida cai pra automática com
aviso, nenhuma voz em inglês orienta baixar, mudo continua mudo na lição
mas o exemplo nos Ajustes toca; screenshots da folha de Voz olhadas.
Regressão: playtest das 4 trilhas, playtest de preferências (34), tema
Livro (28) e bateria de 26 sessões 26/26.

Defeitos achados e corrigidos no caminho: a folha de Voz tinha entrado
dentro do título da folha de Ajustes (botão fechar sobreposto) — estrutura
corrigida; empate de ranking dependia da ordem da lista do aparelho —
desempate determinístico por nome; `refreshVoices` notificava sem mudança
(risco de re-render em laço sem vozes) — só notifica quando a lista muda.

### Áudios pré-gravados: avaliação (não implementado)

Se a voz do aparelho continuar ruim depois desta versão, o próximo passo é
pré-gravar o núcleo. Medido no conteúdo atual: 431 falas de diálogo (418
únicas, ~2.121 palavras ≈ 16 min falados), 320 frases de exercício, 80
exemplos de produção e 240 chunks — 813 textos únicos no total (~4.144
palavras ≈ 32 min). Em Opus mono a 32 kbps, o diálogo inteiro daria
~4 MB e tudo ~8 MB (MP3 64 kbps dobra). Isso cabe no PWA offline se for
baixado sob demanda por trilha (~1–2 MB cada) em vez de embutido no bundle.
Limites: o banco antigo (360 perguntas) e o treino sob demanda geram
frases sem fim — esses continuariam no TTS do aparelho; e gerar o áudio
com TTS comercial exige conferir a licença de redistribuição do provedor
(voz humana gravada evita isso, mas custa produção). Recomendação: só
partir pra isso se, com a v2.3.0 e uma voz natural baixada, o ouvido do
Eder ainda reprovar.

Sem prova (só o ouvido do Eder confirma): se a voz escolhida automaticamente
no aparelho dele é a clara, se os dois falantes se distinguem bem, o
microfone e o iOS. A qualidade final depende das vozes instaladas no
celular — o app agora escolhe a melhor que houver e ensina a baixar uma
melhor, mas não inventa voz humana onde o aparelho não tem.
