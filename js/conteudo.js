// conteudo.js — textos do painel: a análise de cada gráfico e os capítulos.
//
// Só números agregados, conferidos com a saída dos scripts de scrapper/visualizar_*.py e das
// consultas de ontologia/src/sparql/. Quando a base for regerada, confira e atualize os números
// daqui (a data fica em ATUALIZADO_EM). Os textos aceitam <strong> e <em>; o resto é texto simples.
//
// 01/12/2026: classificação dos programas da própria FACEPE (apresentação da Diretoria de
// Inovação, nov/2026: 20 programas na esteira; transversais e programas fora da oferta atual
// ficam de fora) e leitura da esteira como fluida, a partir do retorno dos gestores: pessoas e
// empresas combinam e repetem apoios de estágios diferentes, em qualquer ordem e às vezes ao
// mesmo tempo, e mudam de papel. Saíram os "movimentos" ("vem de / segue para", subir e voltar) e
// a continuidade, que liam a esteira como uma escada.

export const ATUALIZADO_EM = '01/12/2026';

// Grupos da lista de gráficos, na ordem em que aparecem.
export const GRUPOS = [
  { id: 'caso', nome: 'Estudo de caso' },
  { id: 'trilha', nome: 'Quem chega já tinha apoio?' },
  { id: 'percurso', nome: 'Como a esteira é percorrida' },
  { id: 'programas', nome: 'Os programas' },
  { id: 'previsibilidade', nome: 'Previsibilidade' },
];

// Aviso que vale para os gráficos do calendário (01/12/2026).
const AVISO_CALENDARIO = 'O COMPET AME (08/2024, antecessor do COMPET Mulheres, na Aceleração) e o Startup NE (13/2025, na Operação) entraram na esteira com a classificação da FACEPE de nov/2026, mas as suas datas de lançamento e de submissão ainda não foram coletadas (o site da FACEPE estava fora do ar em 01/12/2026). Eles não entram no calendário, e os números de espera e da proposta são provisórios até essas datas serem incluídas.';

// status: 'revisado' (segue a classificação de nov/2026 e a leitura da esteira fluida) ou 'a-revisar'.
export const GRAFICOS = [
  {
    id: 'tecnova-iii',
    grupo: 'caso',
    titulo: 'Tecnova III: de onde vieram os projetos',
    pergunta: 'As empresas e os coordenadores dos 19 projetos do Tecnova III (edital 23/2024) já tinham recebido apoio da esteira?',
    status: 'revisado',
    versoes: [
      { id: 'esteira', rotulo: 'Só a esteira', arquivo: 'estudo_caso_tecnova_iii_esteira.png', arquivoNomes: 'estudo_caso_tecnova_iii_esteira_nomes.png' },
      { id: 'facepe', rotulo: 'Todos os editais da FACEPE', arquivo: 'estudo_caso_tecnova_iii_facepe.png', arquivoNomes: 'estudo_caso_tecnova_iii_facepe_nomes.png' },
    ],
    destaques: [
      { valor: '10 de 19', rotulo: 'projetos já tinham recebido apoio da esteira' },
      { valor: '8 de 10', rotulo: 'desses projetos tiveram apoio na Operação' },
      { valor: '9 de 11', rotulo: 'coordenadores com projeto anterior o fizeram pela mesma empresa' },
      { valor: '13 de 19', rotulo: 'contando programas de inovação fora da esteira' },
    ],
    analise: [
      'Pouco mais da metade dos projetos (<strong>10 de 19</strong>) chegou ao Tecnova III com apoio anterior da esteira: em 9, a empresa e o coordenador; em 1, só a empresa.',
      'O apoio anterior foi quase sempre na <strong>Operação</strong> (8 dos 10), sobretudo no Centelha (6 projetos) e no Pró-Startups Operação (5). Em 5 projetos, a empresa ou o coordenador também já tinham passado por outro edital de Aceleração: o COMPET AME (2024), antecessor do COMPET Mulheres, ou o Tecnova de 2019.',
      'Empresa e coordenador costumam aparecer juntos: dos 11 coordenadores que já tinham coordenado outro projeto, 9 o fizeram pela mesma empresa do Tecnova III.',
      'A esteira não é o único caminho: <strong>9 projetos</strong> chegaram sem apoio anterior registrado nela, e 4 não têm nenhuma outra participação na FACEPE, antes ou depois.',
      'Na versão com todos os editais, 3 projetos ganham apoio anterior fora da esteira (PAPPE, PEPE e outros programas que não estão na oferta atual): com eles, são 13 de 19.',
      'Depois do Tecnova III, 6 projetos voltaram a ser apoiados, sobretudo no Global.PE (4) e no Desafios.Gov (3). Voltar a outro programa, inclusive de outro estágio, faz parte de uma esteira percorrida de forma fluida.',
    ],
    comoLer: [
      'Cada linha é um projeto do Tecnova III; a numeração é a mesma nas duas versões.',
      'Cada coluna é um edital, em ordem cronológica; a coluna destacada é o próprio Tecnova III.',
      'Quadrado: a empresa executou um projeto no edital. Círculo cheio: o coordenador coordenou um projeto; vazado: recebeu uma bolsa.',
      'A cor é o estágio do programa; cinza, fora da esteira (programa transversal, fora da oferta atual ou pós-graduação).',
    ],
    ressalvas: [
      'A empresa é identificada pela sigla da instituição executora no extrato (sem CNPJ) ou pela razão social publicada: uma empresa que mudou de nome fica sem ligação, e o resultado pela empresa é um limite inferior.',
      'Sócios da empresa que não coordenaram o projeto não aparecem: o AgilFAP não registra o quadro societário.',
      'O grafo só enxerga apoios da própria FACEPE.',
    ],
    fonte: { consultas: ['TrajetoriaTecnovaIII', 'PassagemAnteriorTecnovaIII'], script: 'visualizar_estudo_caso.py' },
    explorar: 'os projetos do Tecnova III passaram antes pela esteira?',
  },
  {
    id: 'global-pe-espanha',
    grupo: 'caso',
    titulo: 'Contraste: Global.PE Espanha',
    pergunta: 'Os coordenadores de um edital de internacionalização, também de Aceleração, já tinham recebido apoio da esteira? Em que estágio?',
    status: 'revisado',
    versoes: [
      { id: 'esteira', rotulo: 'Só a esteira', arquivo: 'estudo_caso_global_pe_espanha_esteira.png', arquivoNomes: 'estudo_caso_global_pe_espanha_esteira_nomes.png' },
      { id: 'facepe', rotulo: 'Todos os editais da FACEPE', arquivo: 'estudo_caso_global_pe_espanha_facepe.png', arquivoNomes: 'estudo_caso_global_pe_espanha_facepe_nomes.png' },
    ],
    destaques: [
      { valor: '10 de 11', rotulo: 'coordenadores já tinham recebido apoio da esteira' },
      { valor: '10 de 11', rotulo: 'tiveram apoio na Operação' },
      { valor: '7 de 11', rotulo: 'já tinham estado em outro edital de Aceleração' },
    ],
    analise: [
      'O Global.PE Espanha (edital 22/2026) só existe nos resultados publicados, que não trazem as empresas: só os 11 coordenadores podem ser seguidos (10 identificados pelo CPF, 1 só pelo nome).',
      'Quase todos tinham apoio anterior da esteira (<strong>10 de 11</strong>), todos esses na Operação, sobretudo Desafios.Gov (6), Centelha e Startup NE (3 cada).',
      'E <strong>7 já tinham estado em outro edital de Aceleração</strong> (Tecnova III, COMPET AME, Global.PE 05/2025 ou Transforma PE): o edital reúne sobretudo quem já combina programas de Operação e de Aceleração.',
      'Com todos os editais da FACEPE, aparecem também programas fora da oferta atual (Transforma Mulher, COMPET de Competitividade Territorial) e bolsas de pós-graduação, mas o décimo primeiro coordenador continua sem nenhuma participação anterior.',
      'Em contraste com o Tecnova III, em que pouco mais da metade dos projetos tinha apoio anterior da esteira, aqui quase todos os coordenadores tinham, e a maioria já na Aceleração.',
    ],
    comoLer: [
      'Cada linha é um coordenador; a numeração é a mesma nas duas versões.',
      'Cada coluna é um edital, em ordem cronológica; a coluna destacada é o próprio Global.PE Espanha.',
      'Círculo cheio: coordenou projeto; vazado: recebeu bolsa. A cor é o estágio do programa; cinza, fora da esteira.',
    ],
    ressalvas: [
      'Sem a empresa, não dá para saber se os apoios anteriores são do mesmo empreendimento.',
      'Um dos 11 coordenadores só existe nos resultados publicados e é identificado pelo nome.',
    ],
    fonte: { consultas: ['ParticipacoesComData'], script: 'visualizar_estudo_caso.py' },
    explorar: 'trajetória do edital 22/2026',
  },
  {
    id: 'apoio-anterior-edital',
    grupo: 'trilha',
    titulo: 'Apoio anterior por edital e estágio',
    pergunta: 'Nos editais recentes da esteira, que parcela dos beneficiários já tinha recebido apoio da esteira antes?',
    status: 'revisado',
    versoes: [
      {
        id: 'esteira', rotulo: 'Só a esteira', arquivo: 'participacao_anterior_por_estagio_esteira.png',
        destaques: [
          { valor: '40%', rotulo: 'dos 175 beneficiários de editais de Aceleração já tinham recebido apoio da esteira' },
          { valor: '28%', rotulo: 'dos 279 de Operação' },
          { valor: '14%', rotulo: 'dos 1.491 de Ideação' },
        ],
      },
      {
        id: 'facepe', rotulo: 'Qualquer edital da FACEPE', arquivo: 'participacao_anterior_por_estagio_facepe.png',
        destaques: [
          { valor: '46%', rotulo: 'dos 175 beneficiários de editais de Aceleração já tinham sido apoiados pela FACEPE' },
          { valor: '35%', rotulo: 'dos 279 de Operação' },
          { valor: '18%', rotulo: 'dos 1.491 de Ideação' },
        ],
      },
    ],
    analise: [
      'Nos 35 editais da esteira com data a partir de 2024, quanto mais avançado o estágio, maior a parcela de beneficiários que já tinha recebido apoio da esteira antes, em qualquer programa e estágio: <strong>40% na Aceleração</strong> (70 de 175), 28% na Operação (77 de 279) e 14% na Ideação (211 de 1.491).',
      'Na Aceleração e na Operação, quase todos tinham passado por outro programa: só 2 em cada estágio tinham passado apenas pelo próprio programa. O maior caso é o Global.PE Espanha (22/2026), com 10 de 11.',
      'Na Ideação, mais da metade (118 dos 211) só tinha passado pelo próprio programa, e os editais das escolas (COMPET Médio-Tec e Espaço CRIA) concentram 157 dos 211: são professores que voltam.',
      'Com qualquer edital da FACEPE, as parcelas sobem para 46%, 35% e 18%: a diferença vem de programas fora da esteira e de bolsas de pós-graduação.',
    ],
    comoLer: [
      'Cada barra é um edital da esteira com data a partir de 2024, agrupado pelo estágio do programa; a data é a do início do primeiro processo do edital.',
      'As duas versões têm os mesmos editais e a mesma escala; muda só o que conta como apoio anterior.',
    ],
    ressalvas: [
      'Só editais a partir de 2024: antes disso, a base tem pouco histórico para trás.',
      'Beneficiário: quem coordenou projeto ou recebeu bolsa de projeto no edital. Conta qualquer edital anterior, inclusive do mesmo programa, e não conta orientação.',
    ],
    fonte: { consultas: ['ParticipacoesComData'], script: 'visualizar_participacao_anterior.py' },
    explorar: 'quantos beneficiários do edital 26/2024 já tinham sido apoiados antes?',
  },
  {
    id: 'participacao-anterior',
    grupo: 'trilha',
    titulo: 'Quem coordena na Operação e na Aceleração já tinha apoio da esteira?',
    pergunta: 'Dos coordenadores de projetos em programas de Operação e de Aceleração, quantos já tinham participado antes de algum programa da esteira?',
    status: 'revisado',
    versoes: [
      {
        id: 'esteira', rotulo: 'Só a esteira', arquivo: 'hipotese_participacao_anterior_esteira.png',
        destaques: [
          { valor: '23%', rotulo: 'dos coordenadores de Aceleração (42 de 179) já tinham recebido apoio da esteira' },
          { valor: '10%', rotulo: 'dos coordenadores de Operação (28 de 274)' },
          { valor: '25% · 15%', rotulo: 'contando também a orientação (Aceleração · Operação)' },
        ],
      },
      {
        id: 'facepe', rotulo: 'Qualquer edital da FACEPE', arquivo: 'hipotese_participacao_anterior_facepe.png',
        destaques: [
          { valor: '33%', rotulo: 'dos coordenadores de Aceleração (59 de 179) já tinham participado da FACEPE' },
          { valor: '27%', rotulo: 'dos coordenadores de Operação (73 de 274)' },
          { valor: '36% · 32%', rotulo: 'contando também a orientação (Aceleração · Operação)' },
        ],
      },
    ],
    analise: [
      'Só com a esteira, <strong>42 dos 179</strong> coordenadores de Aceleração (23%) já tinham coordenado outro projeto ou recebido bolsa num programa da esteira; 39 deles tinham coordenado projeto num programa de Operação.',
      'Na Operação, o apoio anterior é menos comum: <strong>28 de 274</strong> (10%), 15 por coordenação de outro projeto e 16 por bolsa de projeto (alguns pelos dois).',
      'Para quem entrou no estágio a partir de 2024, as parcelas são 29% na Aceleração (42 de 145) e 17% na Operação (27 de 159).',
      'Contando qualquer edital da FACEPE, as parcelas sobem para 33% e 27%: a diferença vem de programas fora da oferta atual (como PAPPE e PEPE) e de bolsas de pós-graduação, um vínculo da pessoa com a FACEPE, e não do projeto.',
    ],
    comoLer: [
      'Cor cheia: participação direta (coordenou projeto ou recebeu bolsa). Hachurado: orientação.',
      'Uma pessoa pode ter mais de um vínculo; as linhas em negrito são os totais.',
      'As duas versões têm a mesma escala: troque de versão para ver o quanto a parcela depende de programas fora da esteira.',
    ],
    ressalvas: [
      'A orientação é ligada à pessoa só pelo nome do orientador, e o significado de "orientador" nos projetos de subvenção ainda não foi confirmado com a FACEPE.',
      'Considera só a pessoa (não a empresa), a partir do seu primeiro projeto no estágio; por isso não é diretamente comparável ao estudo de caso.',
    ],
    fonte: { consultas: ['ParticipacaoAnterior'], script: 'visualizar_hipotese_participacao_anterior.py' },
    explorar: 'quem teve apoio na Operação e depois na Aceleração?',
  },
  {
    id: 'perfil-esteira',
    grupo: 'percurso',
    titulo: 'Como pessoas e empresas usam a esteira',
    pergunta: 'Quantos apoios cada pessoa e cada empresa recebeu da esteira, e em quantos estágios?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'perfil_esteira.png' }],
    destaques: [
      { valor: '86%', rotulo: 'das 1.790 pessoas tiveram um só edital da esteira (76% das 184 empresas)' },
      { valor: '74 · 24', rotulo: 'pessoas · empresas com apoio em 2 ou 3 estágios, em qualquer ordem' },
      { valor: '96', rotulo: 'pessoas tiveram os dois papéis: bolsa de projeto e coordenação' },
      { valor: '150 de 192', rotulo: 'pessoas que tiveram apoio na Aceleração não tinham apoio anterior da esteira' },
    ],
    analise: [
      'A maioria tem um único apoio da esteira: <strong>1.538 das 1.790 pessoas</strong> (86%) e 140 das 184 empresas (76%) aparecem em um só edital.',
      'Entre quem coordenou projeto, 26% voltaram a ser apoiados: 18% em outros editais do mesmo estágio e 8% em estágios diferentes. Entre as empresas, 24% voltaram, 13% em estágios diferentes.',
      'Quem só recebeu bolsa de projeto quase nunca aparece de novo como bolsista (99% num só edital), mas <strong>96 pessoas</strong> tiveram os dois papéis, bolsa e coordenação, e estão entre as que coordenaram (ver "De bolsista a coordenador").',
      'Das 192 pessoas que tiveram apoio na Aceleração, 150 (78%) não tinham apoio anterior da esteira; as outras 42 chegaram, na mediana, 16 meses depois do primeiro apoio. Entre as empresas, 75 de 97 (77%), com mediana de 21 meses.',
    ],
    comoLer: [
      'Cada barra é um grupo: pessoas que coordenaram projeto (inclusive as que também tiveram bolsa), pessoas que só tiveram bolsa de projeto e empresas executoras.',
      'Os segmentos somam 100%: um edital; dois ou mais editais num só estágio; editais em dois ou três estágios, em qualquer ordem.',
    ],
    ressalvas: [
      'Só os apoios da FACEPE nos 20 programas da esteira; a pessoa é identificada pelo pseudônimo do CPF ou, quando só existe nos resultados publicados, pelo nome.',
      'Os programas mais novos (editais de 2025 e 2026) ainda tiveram pouco tempo para que alguém volte a ser apoiado.',
      'Um único apoio não quer dizer que a pessoa ou a empresa parou: ela pode ter seguido como sócia de outra empresa, que o AgilFAP não registra, ou com apoio de outras agências.',
    ],
    fonte: { consultas: ['ApoiosPorEstagio'], script: 'visualizar_esteira_fluida.py' },
    explorar: 'quem teve apoio de dois programas ao mesmo tempo?',
  },
  {
    id: 'coparticipacao-estagios',
    grupo: 'percurso',
    titulo: 'Apoios em programas diferentes: em que ordem e se ao mesmo tempo',
    pergunta: 'Quando a mesma pessoa ou empresa tem apoio em dois programas, em que estágios, em que ordem e se ao mesmo tempo?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'coparticipacao_estagios.png' }],
    destaques: [
      { valor: '46 · 23', rotulo: 'pessoas · empresas com apoios de programas diferentes ao mesmo tempo' },
      { valor: '108 · 33', rotulo: 'pares de apoios de pessoas: Operação e depois Aceleração · Aceleração e depois Operação' },
      { valor: '40 de 103', rotulo: 'pares de apoios de empresas em programas diferentes começaram antes do fim do outro' },
    ],
    analise: [
      'Os apoios em programas diferentes acontecem nas duas direções do desenho: o par mais comum entre estágios diferentes é <strong>Operação e depois Aceleração</strong> (108 pares de apoios de pessoas e 38 de empresas), mas há também Aceleração e depois Operação (33 e 9) e Operação e depois Ideação (20 pares de pessoas).',
      'Muitos apoios correm ao mesmo tempo: <strong>46 pessoas e 23 empresas</strong> tiveram um apoio que começou antes do fim de outro, de programa diferente (93 e 40 pares). Entre as empresas, 40 dos 103 pares são simultâneos.',
      'Na Ideação, a maior parte dos pares (100 dos 122) é de professores entre o COMPET Médio-Tec e o Espaço CRIA, que só existem nos resultados publicados, sem data de fim.',
      'Lidos sem setas de subir ou voltar, os dados mostram uma esteira fluida: o mesmo empreendimento combina programas de estágios diferentes, às vezes ao mesmo tempo, em vez de subir um degrau por vez.',
    ],
    comoLer: [
      'Cada barra é um par de estágios: o do apoio que começou primeiro e o do seguinte. A seta é só a ordem no tempo, e não uma direção esperada.',
      'Violeta: o seguinte começou depois do fim do primeiro. Amarelo: ao mesmo tempo (antes do fim do primeiro). Hachurado: o primeiro não tem data de fim (só nos resultados publicados).',
      'Os números ao lado de cada barra: depois · ao mesmo tempo · sem data.',
    ],
    ressalvas: [
      'Conta pares de apoios, e não pessoas: quem teve três apoios em programas diferentes aparece em três pares.',
      'A data é o início da vigência (extrato) ou, sem ela, a do resultado; os apoios que só existem nos resultados publicados não têm data de fim.',
      'Pessoas: coordenação e bolsa de projeto; empresas: executoras de projeto.',
    ],
    fonte: { consultas: ['CoparticipacaoProgramas'], script: 'visualizar_esteira_fluida.py' },
    explorar: 'quem teve apoio de dois programas ao mesmo tempo?',
  },
  {
    id: 'coparticipacao-programas',
    grupo: 'percurso',
    titulo: 'Pessoas em comum entre os programas',
    pergunta: 'Que programas da esteira têm as mesmas pessoas, e quantas?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'coparticipacao_programas.png' }],
    destaques: [
      { valor: '78', rotulo: 'pares de programas da esteira com ao menos uma pessoa em comum' },
      { valor: '11', rotulo: 'pessoas em comum entre Centelha e Pró-Startups Operação (e entre COMPET Soluções e Pró-Startups Operação)' },
      { valor: '14', rotulo: 'programas com pessoas em comum com o COMPET Soluções, o mais conectado' },
    ],
    analise: [
      'Fora das escolas (44 professores em comum entre COMPET Médio-Tec e Espaço CRIA), os pares com mais pessoas em comum ficam na Operação: <strong>Centelha e Pró-Startups Operação</strong> (11) e <strong>COMPET Soluções e Pró-Startups Operação</strong> (11), seguidos de Desafios.Gov e Global.PE (9), COMPET Mulheres e Pró-Startups Operação (9) e COMPET Mulheres e Centelha (9).',
      'Os programas mais conectados são de Operação: o COMPET Soluções tem pessoas em comum com 14 programas; o Centelha e o Desafios.Gov, com 13; o Pró-Startups Operação e o COMPET Mulheres, com 12.',
      'A matriz não tem direção: mostra quais programas são usados pelas mesmas pessoas, e não de onde para onde elas vão. A ordem no tempo está em "Apoios em programas diferentes".',
    ],
    comoLer: [
      'Cada célula é um par de programas; o número é quantas pessoas tiveram apoio nos dois, em qualquer ordem e papel.',
      'A faixa colorida ao lado de cada nome é o estágio do programa; programas sem pessoas em comum com nenhum outro não aparecem.',
    ],
    ressalvas: [
      'Só pessoas (coordenação e bolsa de projeto). Entre as empresas, os pares mais frequentes são COMPET Mulheres e Centelha (10 empresas) e Centelha e Pró-Startups Operação (9).',
      'Pessoas em comum não quer dizer o mesmo empreendimento: a mesma pessoa pode ter liderado projetos de empresas diferentes.',
    ],
    fonte: { consultas: ['CoparticipacaoProgramas'], script: 'visualizar_esteira_fluida.py' },
  },
  {
    id: 'bolsista-coordenador',
    grupo: 'percurso',
    titulo: 'De bolsista a coordenador',
    pergunta: 'Quem recebeu bolsa de projeto num programa da esteira e, depois, coordenou projeto?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'bolsista_coordenador.png' }],
    destaques: [
      { valor: '45', rotulo: 'pessoas receberam bolsa de projeto e depois coordenaram projeto na esteira' },
      { valor: '10', rotulo: 'bolsistas da Ideação foram coordenar na Operação (7) ou na Aceleração (3)' },
      { valor: 'Startup NE', rotulo: 'o programa de onde mais bolsistas foram coordenar na Operação e na Aceleração' },
    ],
    analise: [
      '<strong>45 pessoas</strong> receberam bolsa de projeto num programa da esteira e, depois, coordenaram um projeto. É uma mudança de papel que o mapa antigo, ao tratar bolsista e coordenador como o mesmo tipo de beneficiário, escondia.',
      'Da Ideação, 7 foram coordenar projetos na Operação (Jornada REPE e depois Centelha, 3) e 3 na Aceleração (COMPET Mulheres). Na própria Ideação, 22, sobretudo no COMPET Superior (14).',
      'O Startup NE se destaca: bolsistas dele depois coordenaram projetos no Desafios.Gov (5), no Global.PE (4), no Centelha, no Pró-Startups Operação e no Transforma PE. Ali, a bolsa parece ir para quem empreende, e não só para a equipe.',
    ],
    comoLer: [
      'Cada barra é um par de estágios: o da bolsa e o do projeto coordenado depois; a cor é o estágio do projeto.',
      'À direita, os pares de programas mais frequentes.',
    ],
    ressalvas: [
      'Bolsa de projeto: BFI ou BCT, as "bolsas de projetos específicos" da FACEPE, de quem trabalha num projeto ou de quem empreende.',
      'Só aparece quem depois coordenou: quem virou sócio de uma empresa apoiada, sem coordenar o projeto, não é visto, porque o AgilFAP não registra o quadro societário.',
    ],
    fonte: { consultas: ['BolsistaDepoisCoordenador'], script: 'visualizar_esteira_fluida.py' },
    explorar: 'quem recebeu bolsa e depois coordenou projeto?',
  },
  {
    id: 'pessoas-transversais',
    grupo: 'percurso',
    titulo: 'Pessoas em mais de um edital da esteira',
    pergunta: 'Quantas pessoas voltam à esteira, quantas vezes, e em que estágios?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'coordenadores_transversais.png' }],
    destaques: [
      { valor: '252 de 1.790', rotulo: 'pessoas (14%) estiveram em mais de um edital da esteira' },
      { valor: '153', rotulo: 'passaram por mais de um programa' },
      { valor: '111', rotulo: 'são professores das escolas (Médio-Tec e CRIA)' },
      { valor: '74', rotulo: 'tiveram apoio em mais de um estágio' },
    ],
    analise: [
      'A maioria participa uma vez só: 1.538 das 1.790 pessoas (86%) aparecem em um único edital da esteira.',
      'Das 252 que voltam, <strong>111</strong> são professores que coordenaram projetos do COMPET Médio-Tec e do Espaço CRIA, dois programas voltados a escolas.',
      'A combinação de estágios mais comum é <strong>Operação e Aceleração</strong> (50 pessoas); 19 tiveram apoio na Ideação e na Operação, 3 nos três estágios e 2 na Ideação e na Aceleração, sem a Operação. A ordem em que isso acontece varia (ver "Apoios em programas diferentes").',
      'Dentro de um mesmo estágio há muito movimento entre programas: das 27 pessoas que ficaram só na Operação, 24 passaram por programas diferentes.',
    ],
    comoLer: [
      'À esquerda, em quantos editais da esteira a pessoa esteve; à direita, a combinação de estágios em que teve apoio, sem ordem.',
      'Escuro: passou por programas diferentes. Claro: repetiu editais do mesmo programa.',
      'Os dois painéis têm a mesma escala.',
    ],
    ressalvas: [
      'Participação: coordenou um projeto ou recebeu uma bolsa. A pessoa é identificada pelo pseudônimo do CPF ou, quando só existe nos PDFs, pelo nome publicado (homônimos não são distinguidos).',
      'Os estudantes bolsistas das escolas não aparecem nos resultados publicados, só os professores.',
    ],
    fonte: { consultas: ['ParticipacoesComData'], script: 'visualizar_transversalidade.py' },
    explorar: 'quem coordenou projetos em mais de um edital?',
  },
  {
    id: 'mais-editais',
    grupo: 'percurso',
    titulo: 'Trajetórias de quem mais voltou à esteira',
    pergunta: 'Como são, edital a edital, as trajetórias das pessoas que mais participaram da esteira?',
    status: 'revisado',
    versoes: [
      { id: 'unica', rotulo: 'Só a esteira', arquivo: 'trajetorias_mais_editais.png', arquivoNomes: 'trajetorias_mais_editais_nomes.png' },
    ],
    destaques: [
      { valor: '17', rotulo: 'pessoas com 4 ou mais editais da esteira, fora das escolas' },
      { valor: '16 de 17', rotulo: 'tiveram apoio na Operação e na Aceleração, em ordens diferentes' },
      { valor: '10 · 4 · 3', rotulo: 'começaram pela Operação · pela Aceleração · pela Ideação' },
      { valor: '7 de 17', rotulo: 'tiveram os dois papéis: bolsa de projeto e coordenação' },
    ],
    analise: [
      'Fora das escolas, <strong>17 pessoas</strong> participaram de 4 ou mais editais da esteira (de 4 a 8), todas identificadas pelo CPF. Quase todas (16) tiveram apoio na Operação e na Aceleração, mas em ordens diferentes: 10 começaram pela Operação, 4 pela Aceleração e 3 pela Ideação.',
      'Os programas mais frequentes nessas trajetórias são o Desafios.Gov (11 pessoas), o COMPET Soluções (10), o Global.PE (9), o COMPET Mulheres e o Tecnova (6 cada) e o Startup NE (5).',
      '7 das 17 tiveram os dois papéis, bolsa de projeto e coordenação. As trajetórias são recentes: começam entre 2022 e 2025 e se concentram em editais de 2024 em diante.',
    ],
    comoLer: [
      'Cada linha é uma pessoa, com o número de editais ao lado; a ordem é a mesma nas duas versões.',
      'Cada coluna é um edital da esteira, em ordem cronológica. Círculo cheio: coordenou projeto; vazado: recebeu bolsa. A cor é o estágio.',
      'À direita, os estágios na ordem em que a pessoa entrou em cada um: é a ordem dos fatos, e não um caminho esperado.',
    ],
    ressalvas: [
      'Ficaram de fora 12 professores com 4 ou mais editais só nas escolas (COMPET Médio-Tec e Espaço CRIA). Eles aparecem agrupados em "Pessoas em mais de um edital da esteira".',
      'O corte em 4 editais é um critério, e não uma posição no ranking: não há empate a desfazer.',
    ],
    fonte: { consultas: ['ParticipacoesComData'], script: 'visualizar_top10_matriz.py' },
    explorar: 'quem teve apoio na Operação e depois na Aceleração?',
  },
  {
    id: 'editais-por-programa',
    grupo: 'programas',
    titulo: 'Editais por programa da esteira',
    pergunta: 'Quantos editais cada programa da esteira teve, e quando?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'editais_por_programa.png' }],
    destaques: [
      { valor: '43', rotulo: 'editais da esteira na base' },
      { valor: '19 de 20', rotulo: 'programas com edital (falta o COMPET Tração)' },
      { valor: '35 de 43', rotulo: 'editais de 2024 em diante' },
    ],
    analise: [
      'A Ideação tem mais editais (17, em 7 programas); a Operação, 15 (7 programas); a Aceleração, 11 (5 de 6: o COMPET Tração não tem resultado publicado nem está no extrato).',
      'A esteira é recente: <strong>35 dos 43</strong> editais são de 2024 em diante.',
      'Os editais não seguem um calendário regular: o Tecnova teve editais em 2014, 2019 e 2024; o Centelha, em 2019, 2021 e 2025; o Pró-Startups Operação, em 2021, 2022 e 2025. É o ponto de partida da proposta de um calendário de abertura dos editais.',
    ],
    comoLer: ['Cada barra é um programa, agrupado pelo estágio; o número é a quantidade de editais distintos na base.'],
    ressalvas: [
      'Classificação dos programas: a da FACEPE (apresentação da Diretoria de Inovação, nov/2026). Os programas transversais e os que não estão na oferta atual ficam fora; o COMPET AME (08/2024) conta como edital anterior do COMPET Mulheres.',
      'A base reúne o extrato do AgilFAP, os resultados publicados no site e os publicados só em notícias; a página de resultados do site não traz todos os resultados.',
    ],
    fonte: { consultas: ['EditaisPorPrograma'], script: 'visualizar_editais_por_programa.py' },
    explorar: 'quantos editais, projetos e bolsas tem cada programa?',
  },
  {
    id: 'regioes',
    grupo: 'programas',
    titulo: 'Projetos por Região de Desenvolvimento',
    pergunta: 'Em que regiões do estado estão as instituições que executam os projetos da esteira?',
    status: 'revisado',
    versoes: [
      {
        id: 'esteira', rotulo: 'Só a esteira', arquivo: 'projetos_por_regiao_esteira.png',
        destaques: [
          { valor: '78%', rotulo: 'dos projetos da esteira com região estão na Região Metropolitana (325 de 415)' },
          { valor: '33', rotulo: 'no Sertão do São Francisco (RD 02), a segunda região' },
          { valor: '0', rotulo: 'projetos no Sertão de Itaparica (RD 01)' },
        ],
      },
      {
        id: 'facepe', rotulo: 'Todos os projetos de inovação', arquivo: 'projetos_por_regiao_facepe.png',
        destaques: [
          { valor: '77%', rotulo: 'dos projetos com região estão na Região Metropolitana (370 de 483)' },
          { valor: '45', rotulo: 'no Sertão do São Francisco (RD 02), a segunda região' },
          { valor: '0', rotulo: 'projetos no Sertão de Itaparica (RD 01)' },
        ],
      },
    ],
    analise: [
      'Os projetos da esteira se concentram na <strong>Região Metropolitana do Recife</strong> (RD 12): 325 dos 415 com região informada (78%). A segunda região é o Sertão do São Francisco (33), seguida do Agreste Central (22); o Sertão de Itaparica (RD 01) não tem nenhum projeto.',
      'A concentração é maior na Aceleração: 97 dos 116 projetos de Aceleração com região (84%), contra 186 dos 243 da Operação (77%) e 42 dos 56 da Ideação (75%).',
      'Na Ideação, só os projetos do extrato têm região (sobretudo do Pernambucanas Inovadoras); os das escolas e do COMPET Superior só existem nos resultados publicados, que não informam a região.',
      'Com todos os projetos de inovação, o quadro é o mesmo: 370 dos 483 (77%) na Região Metropolitana.',
    ],
    comoLer: [
      'Cada barra é uma Região de Desenvolvimento (Lei Complementar estadual nº 388/2018), dividida pelo estágio do programa do projeto.',
      'As duas versões têm a mesma ordem das regiões e a mesma escala; na versão completa, o cinza é de programas fora da esteira.',
    ],
    ressalvas: [
      'A região é a da instituição executora, não necessariamente a de onde o projeto atua.',
      'Só os projetos do extrato do AgilFAP têm região: os que só existem nos resultados publicados ficam de fora.',
    ],
    fonte: { consultas: ['ProjetosPorRegiao'], script: 'visualizar_regioes.py' },
  },
  {
    id: 'desfecho',
    grupo: 'programas',
    titulo: 'Desfecho dos processos',
    pergunta: 'Os processos contratados foram concluídos, cancelados ou ainda estão em andamento?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'desfecho_processos_esteira.png' }],
    destaques: [
      { valor: '35 de 1.375', rotulo: 'processos cancelados (3%): 33 bolsas e só 2 projetos, ambos do Tecnova' },
      { valor: '85', rotulo: 'processos encerrados sem relatório final no extrato (62 bolsas e 23 projetos)' },
    ],
    analise: [
      'A desistência formal é rara: <strong>35 dos 1.375 processos</strong> (3%) foram cancelados, e quase todos são bolsas: 14 das 80 do Pernambucanas Inovadoras, 12 das 551 do COMPET Superior, 4 das 38 do Centelha e 3 das 15 do Tecnova. Entre os projetos, <strong>só 2 de 419</strong>, ambos do Tecnova.',
      'Os projetos de startups e empresas terminam quase sempre com relatório final: Pró-Startups Operação (118 de 119), Centelha (74 de 75), COMPET Soluções (31 de 31) e COMPET Mulheres, com os projetos do COMPET AME (48 de 49). O "encerrado sem relatório" pesa na Jornada REPE (47 das 192 bolsas) e nos projetos do Pernambucanas Inovadoras (13 de 52). No Tecnova, 19 dos 56 projetos ainda estavam em andamento: são os do Tecnova III.',
    ],
    comoLer: [
      'Cada linha é um programa e um tipo de processo (projetos ou bolsas), na ordem do estágio (faixa colorida).',
      'Vermelho: cancelado. Hachurado: em andamento em 28/09/2026, a data do extrato.',
    ],
    ressalvas: [
      'Só os 11 programas da esteira com processos no extrato do AgilFAP têm vigência, cancelamento e relatório final; nos demais, o desfecho não é observado.',
      '"Encerrado sem relatório" pode ser relatório ainda não entregue ou não registrado no extrato; não quer dizer que o projeto falhou.',
      'Fora do gráfico, porque não está na ontologia: dos 358 aprovados nos resultados publicados de editais cobertos pelo extrato, 24 não têm processo correspondente (17 no Centelha). São registros descartados na integração das fontes, e o número é um limite superior: mistura desistência antes do contrato com nomes que não casaram (no Centelha, o cruzamento é pelo nome).',
    ],
    fonte: { consultas: ['DesfechoProcessos'], script: 'medir_continuidade.py e visualizar_continuidade.py' },
    explorar: 'quantos processos do Centelha foram cancelados?',
  },
  {
    id: 'calendario-editais',
    grupo: 'previsibilidade',
    titulo: 'Calendário dos editais',
    pergunta: 'Os editais da esteira abrem com regularidade? Os cronogramas são cumpridos?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'calendario_editais.png' }],
    destaques: [
      { valor: '12 meses', rotulo: 'intervalo mediano entre editais do mesmo programa (23 intervalos)' },
      { valor: 'mais de 4 anos', rotulo: 'sem edital de Aceleração, entre o Tecnova 2 (dez/2019) e o COMPET AME (2024)' },
      { valor: '18 de 43', rotulo: 'editais com documento que alterou o cronograma' },
      { valor: '12 dias', rotulo: 'atraso mediano do resultado final em relação ao previsto (24 editais de seleção única)' },
    ],
    analise: [
      'Há dois ritmos na esteira. Pernambucanas Inovadoras, COMPET Soluções, COMPET Médio-Tec e Espaço CRIA abrem <strong>um edital por ano</strong> (intervalos de 10 a 12 meses). Tecnova (64 e 55 meses), Centelha (28 e 48) e Pró-Startups Operação (11 e 31) abrem de forma <strong>irregular</strong>.',
      'A Aceleração ficou <strong>mais de quatro anos sem edital</strong>, entre o Tecnova 2 (dezembro de 2019) e o COMPET AME (2024, antecessor do COMPET Mulheres); o Tecnova III abriu em julho de 2024. A partir de 2024 a esteira se adensa: Global.PE, Transforma PE, Inovação Aberta para Desafios Digitais e COMPET Mulheres abrem editais em 2025 e 2026.',
      'O cronograma muda com frequência: 18 dos 43 editais tiveram algum documento de alteração (prorrogação, retificação, novo cronograma), e o Centelha 32/2025, mais de dez. Nos casos conferidos, as prorrogações da submissão foram de cerca de um mês.',
      'O resultado final, porém, sai perto do previsto: nos 24 editais de seleção única com as duas datas, o atraso mediano foi de 12 dias; só 4 passaram de 30 dias. A falta de previsibilidade está nos <strong>intervalos entre editais</strong>, e não no andamento de cada um.',
    ],
    comoLer: [
      'Cada linha é um programa, agrupado pelo estágio; cada barra, a primeira janela de submissão de um edital (do lançamento ao fim da submissão).',
      'As linhas finas marcam os trimestres (jan, abr, jul, out); as mais fortes, a virada do ano.',
      'A parte hachurada é a prorrogação da submissão; o losango, o resultado final publicado no site.',
      'Nos editais com fases ou rodadas (Centelha, Pró-Startups, Transforma PE), a barra é só a primeira janela.',
    ],
    ressalvas: [
      AVISO_CALENDARIO,
      'Datas da página de editais do site e dos cronogramas publicados; os casos com fases, rodadas ou prorrogações foram conferidos à mão nos PDFs, e os demais lidos automaticamente.',
      'O edital Global.PE 29/2026 não tem lançamento nem cronograma publicados (a pedir à FACEPE). O Tecnova 12/2014 fica fora da escala do gráfico.',
    ],
    fonte: { consultas: ['CalendarioEditais'], script: 'visualizar_calendario.py' },
  },
  {
    id: 'espera-estagios',
    grupo: 'previsibilidade',
    titulo: 'Espera entre estágios',
    pergunta: 'Quando um processo termina, quanto tempo falta para abrir um edital do estágio seguinte?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'espera_entre_estagios.png' }],
    destaques: [
      { valor: '84', rotulo: 'projetos de Operação encerrados em 2021–2022 esperaram mais de 12 meses por um edital de Aceleração' },
      { valor: '41 de 50', rotulo: 'dos encerrados em 2024 encontraram uma janela de Aceleração em até 3 meses' },
      { valor: '69%', rotulo: 'dos processos de Ideação encontraram uma janela de Operação aberta' },
    ],
    analise: [
      'Até 2024, quem terminava a Operação esperava muito por um edital de Aceleração: os 84 projetos de Operação encerrados em 2021 e 2022 esperaram <strong>mais de um ano</strong>, e os encerrados em 2023, de 6 a 12 meses na maioria.',
      'Em 2024, 41 dos 50 projetos encerrados encontraram uma janela de Aceleração em até três meses; em 2026, todos os 25. Em 2025, só 18 dos 54: 31 terminaram em novembro, o edital aberto no fim de 2025 (Inovação Aberta para Desafios Sociais) é de Operação na classificação da FACEPE, e a janela de Aceleração seguinte só abriu em março de 2026 (36 esperaram de 3 a 6 meses).',
      'Na Ideação, 69% dos processos encontraram uma janela de Operação aberta e 28% esperaram menos de três meses; 33, que terminaram em 2026, ainda não tinham janela até a data do extrato.',
      'A espera mede a oportunidade de entrada: numa esteira percorrida de forma fluida, quem termina um programa também pode buscar outro do mesmo estágio, ou apoios que não são da FACEPE.',
    ],
    comoLer: [
      'Cada linha é um grupo de processos encerrados: os da Ideação juntos e os da Operação por ano de término.',
      'A cor indica a espera até a próxima janela de submissão de qualquer programa do estágio seguinte; o mais claro é "janela aberta".',
    ],
    ressalvas: [
      AVISO_CALENDARIO,
      'Só os processos do extrato do AgilFAP têm data de término; na Operação, só projetos (empresas e startups, o público da Aceleração).',
      'Uma janela aberta não quer dizer que a pessoa ou a empresa se inscreveu, nem que o programa era adequado a ela: é a oportunidade de entrada, não o uso.',
    ],
    fonte: { consultas: ['CalendarioEditais', 'DesfechoProcessos'], script: 'visualizar_calendario.py' },
  },
  {
    id: 'calendario-sugerido',
    grupo: 'previsibilidade',
    titulo: 'Calendário sugerido',
    pergunta: 'Em que meses abrir os editais de cada estágio para que quem termina um programa encontre logo uma oportunidade no estágio seguinte?',
    status: 'revisado',
    versoes: [{ id: 'unica', rotulo: 'Só a esteira', arquivo: 'calendario_sugerido.png' }],
    destaques: [
      { valor: '86%', rotulo: 'dos projetos de Operação encontrariam um edital de Aceleração em até 3 meses com duas janelas fixas por ano (houve: 32%)' },
      { valor: 'jan–fev e jul–ago', rotulo: 'as duas janelas de Aceleração que mais cobrem os términos da Operação' },
      { valor: '0 de 111', rotulo: 'projetos de Operação encerrados em 2021–2023 encontraram um edital de Aceleração em até 3 meses (sem contar o COMPET AME)' },
    ],
    analise: [
      'Os projetos de Operação terminam ao longo do ano todo, com picos em abril (63) e novembro (54). Por isso, uma janela de Aceleração por ano, mesmo regular, alcançaria só 43% deles em até três meses. <strong>Duas janelas fixas por ano, de janeiro a fevereiro e de julho a agosto, alcançariam 86%.</strong>',
      'No calendário que houve, a cobertura foi de 32%: nenhum dos 111 projetos encerrados de 2021 a 2023 encontrou edital de Aceleração em até três meses; em 2024, 82% (de 50); em 2025 e 2026, 48% (de 69). A proposta, portanto, não é abrir mais editais, e sim <strong>torná-los regulares</strong>.',
      'Na passagem da Ideação para a Operação, o calendário que houve já funcionou: todos os que terminaram encontraram um edital de Operação em até três meses. Como 76% dos processos de Ideação terminam em agosto e setembro (o ano letivo), duas janelas de Operação, de maio a junho e de outubro a novembro, cobririam 99%.',
    ],
    comoLer: [
      'Barras: quantos processos terminaram em cada mês, somando todos os anos. Faixa colorida: a janela sugerida para o estágio seguinte, que se repetiria todo ano.',
      'Linha de cima: em quantos dos anos de 2019 a 2025 houve alguma janela do estágio seguinte aberta naquele mês; mostra a irregularidade do calendário que houve.',
      'Encontrar janela: o edital do estágio seguinte estava aberto quando o processo terminou ou abriu em até três meses.',
    ],
    ressalvas: [
      AVISO_CALENDARIO,
      'É uma proposta para discutir com a SECTI-PE/FACEPE: o cálculo não conhece o orçamento, os prazos internos nem a capacidade de avaliação.',
      'Uma janela aberta é a oportunidade de entrada, não a garantia de que a empresa se inscreve ou de que o programa serve a ela.',
      'Só os processos do extrato do AgilFAP têm data de término (na Operação, só projetos, o público da Aceleração), encerrados até três meses antes da data do extrato. As janelas simuladas duram o mesmo que a mediana das janelas do estágio (54 dias na Operação, 56 na Aceleração).',
    ],
    fonte: { consultas: ['CalendarioEditais', 'DesfechoProcessos'], script: 'visualizar_calendario_sugerido.py' },
  },
];

// ── Capítulos (21/11/2026; revistos em 01/12/2026): a narrativa do painel ─────────
// Cada aba-capítulo responde a uma pergunta que nasce da anterior, até a proposta: a esteira
// alimenta os estágios avançados só em parte; ela é percorrida de forma fluida; a oferta de
// Aceleração falhou no tempo; um calendário regular pode ajudar.
// Campos de um bloco: titulo, numero/rotulo/proporcao (o destaque; proporcao de 0 a 1 desenha a
// barrinha), textos, grafico (id da página em GRAFICOS; a imagem é a primeira versão, salvo
// imagem: false), sugere, pergunta (para a FACEPE), link ({ href, texto }). tipo: 'calendario' põe
// ali a linha do tempo interativa; tipo: 'proposta' põe a proposta de calendário (PROPOSTA, abaixo).
// tom do selo: 'parcial' | 'fraca' | 'inicial' | 'exploracao'.
export const CAPITULOS = [
  {
    id: 'trilha',
    aba: 'Quem chega já teve apoio?',
    titulo: 'Quem chega aos estágios avançados já tinha apoio da esteira?',
    hipotese: 'As empresas e as pessoas que chegam aos programas de Aceleração já tinham recebido apoio da esteira antes, em qualquer estágio e ordem.',
    selo: 'Confirmada em parte', tom: 'parcial',
    resposta: 'Em parte. No Tecnova III, 10 dos 19 projetos tinham apoio anterior da esteira, quase sempre na Operação; nos editais desde 2024, a parcela cresce com o estágio. Mas a maioria chega à Aceleração sem apoio anterior registrado: a esteira alimenta o topo, mas não é o único caminho até ele.',
    blocos: [
      {
        titulo: 'O caso do Tecnova III',
        numero: '10 de 19', rotulo: 'projetos já tinham recebido apoio da esteira', proporcao: 10 / 19,
        textos: [
          'Em 9 deles, tanto a empresa quanto o coordenador; em 1, só a empresa. Oito tiveram apoio na Operação. Os outros 9 chegaram à Aceleração sem apoio anterior registrado na esteira.',
          'No Global.PE Espanha, outro edital de Aceleração, 10 dos 11 coordenadores já tinham apoio da esteira, e 7 deles já tinham estado em outro edital de Aceleração.',
        ],
        grafico: 'tecnova-iii',
        sugere: 'A esteira alimenta a Aceleração, mas não é o único caminho até ela.',
        pergunta: 'De onde vieram os outros 9 projetos do Tecnova III? De outros apoios (SEBRAE, FINEP, incubadoras, investidores)?',
      },
      {
        titulo: 'Em todos os editais da esteira desde 2024',
        numero: '40%', rotulo: 'dos beneficiários de editais de Aceleração já tinham apoio da esteira (28% na Operação, 14% na Ideação)', proporcao: 70 / 175,
        textos: [
          'São 70 de 175 na Aceleração, 77 de 279 na Operação e 211 de 1.491 na Ideação. Na Aceleração e na Operação, quase todos tinham passado por outro programa, e não só pelo próprio.',
          'Entre os coordenadores, contando todos os anos: 23% na Aceleração (42 de 179) e 10% na Operação (28 de 274).',
        ],
        grafico: 'apoio-anterior-edital',
        sugere: 'Quanto mais avançado o estágio, mais quem chega já teve apoio; mesmo assim, é a minoria.',
      },
      {
        titulo: 'Mudança de papel: de bolsista a coordenador',
        numero: '45 pessoas', rotulo: 'receberam bolsa de projeto e depois coordenaram projeto na esteira',
        textos: [
          'Dez bolsistas da Ideação foram coordenar projetos na Operação ou na Aceleração; bolsistas do Startup NE foram coordenar no Desafios.Gov, no Global.PE e no Centelha.',
        ],
        grafico: 'bolsista-coordenador',
        sugere: 'A esteira também forma quem depois lidera; essa trilha só aparece quando se separa o papel de cada pessoa.',
      },
    ],
    ponte: 'Se a esteira alimenta o topo só em parte, como pessoas e empresas a percorrem?',
  },
  {
    id: 'circulacao',
    aba: 'Como se percorre',
    titulo: 'Como pessoas e empresas percorrem a esteira?',
    hipotese: 'A esteira é percorrida de forma fluida: pessoas e empresas combinam e repetem apoios de estágios diferentes, em qualquer ordem e às vezes ao mesmo tempo, e mudam de papel.',
    selo: 'Confirmada', tom: 'parcial',
    resposta: 'Sim, para quem volta, que é uma minoria. A maioria tem um único apoio (86% das pessoas e 76% das empresas). Entre quem volta, os apoios se combinam nas duas direções do desenho, muitos ao mesmo tempo, e a Operação é o estágio que mais conecta os programas.',
    blocos: [
      {
        titulo: 'A maioria tem um único apoio',
        numero: '86%', rotulo: 'das 1.790 pessoas tiveram um só edital da esteira (76% das 184 empresas)', proporcao: 0.86,
        textos: [
          'Entre quem coordenou projeto, 26% voltaram a ser apoiados, 8% em estágios diferentes; entre as empresas, 24%, 13% em estágios diferentes.',
          'Um único apoio não quer dizer que a pessoa parou: ela pode ter seguido como sócia de outra empresa ou com apoio de outras agências, que a base não registra.',
        ],
        grafico: 'perfil-esteira',
      },
      {
        titulo: 'Nas duas direções, e muitas vezes ao mesmo tempo',
        numero: '46 · 23', rotulo: 'pessoas · empresas com apoios de programas diferentes ao mesmo tempo',
        textos: [
          'O par mais comum entre estágios diferentes é Operação e depois Aceleração (108 pares de apoios de pessoas e 38 de empresas), mas há também Aceleração e depois Operação (33 e 9). Entre as empresas, 40 dos 103 pares de apoios em programas diferentes começaram antes do fim do outro.',
          'Uma empresa do Tecnova que depois resolve um desafio no Desafios.Gov não "voltou": usou uma oportunidade de outro estágio, como o desenho fluido permite.',
        ],
        grafico: 'coparticipacao-estagios',
        sugere: 'A esteira se parece menos com uma escada e mais com uma rede de oportunidades por maturidade.',
        pergunta: 'Que combinações entre programas a SECTI-PE/FACEPE considera o caminho previsto, quais são complementares e quais não fazem sentido?',
      },
      {
        titulo: 'A Operação conecta os programas',
        numero: '14', rotulo: 'programas têm pessoas em comum com o COMPET Soluções, o mais conectado',
        textos: [
          'Os pares de programas com mais pessoas em comum, fora das escolas, ficam na Operação: Centelha e Pró-Startups Operação (11), COMPET Soluções e Pró-Startups Operação (11). Desafios.Gov e Global.PE têm 9 pessoas em comum.',
        ],
        grafico: 'coparticipacao-programas',
      },
      {
        titulo: 'Quase ninguém desiste no meio',
        numero: '3%', rotulo: 'dos processos foram cancelados (35 de 1.375); entre os projetos, só 2 de 419', proporcao: 35 / 1375,
        textos: [
          'O problema não é abandonar o programa, e sim a passagem para o seguinte, que hoje depende da iniciativa de cada um e do calendário.',
        ],
        grafico: 'desfecho',
        pergunta: 'Existe hoje alguma ação para encaminhar quem termina um programa a outros programas da esteira?',
      },
    ],
    ponte: 'Se a esteira é percorrida de forma fluida, o que limitou o acesso aos estágios avançados?',
  },
  {
    id: 'interrupcao',
    aba: 'Onde a oferta falhou',
    titulo: 'Onde a oferta de editais falhou?',
    hipotese: 'Houve períodos e lugares em que a oferta de editais de Aceleração não acompanhou quem terminava a Operação.',
    selo: 'Confirmada', tom: 'parcial',
    resposta: 'No tempo e no território. A Aceleração ficou mais de quatro anos sem edital, e quem terminou a Operação nesse período esperou mais de um ano. E, quanto mais avançado o estágio, mais os projetos se concentram na Região Metropolitana.',
    blocos: [
      {
        titulo: 'No tempo: anos sem edital de Aceleração',
        numero: 'mais de 4 anos', rotulo: 'sem edital de Aceleração, entre o Tecnova 2 (dez/2019) e o COMPET AME (2024)',
        textos: [
          'A linha do tempo abaixo mostra quando cada edital da esteira esteve aberto. A partir de 2024 a esteira se adensa, com três a quatro editais de Aceleração por ano.',
          'O COMPET AME (2024) e o Startup NE (2025) ainda não aparecem na linha do tempo: as suas datas de lançamento e de submissão faltam coletar.',
        ],
      },
      { tipo: 'calendario' },
      {
        titulo: 'Quem terminou a Operação nesse período ficou esperando',
        numero: '84', rotulo: 'projetos de Operação encerrados em 2021–2022 esperaram mais de um ano por um edital de Aceleração',
        textos: [
          'Em 2024, 41 dos 50 projetos encerrados encontraram uma janela de Aceleração em até três meses. Os números são provisórios até a inclusão das datas do COMPET AME.',
        ],
        grafico: 'espera-estagios',
        sugere: 'Quando não há edital, o acesso à Aceleração depende de esperar.',
      },
      {
        titulo: 'No território: o interior chega menos aos estágios avançados',
        numero: '84%', rotulo: 'dos projetos de Aceleração com região estão na Região Metropolitana do Recife (77% na Operação)', proporcao: 97 / 116,
        textos: [
          'São 97 dos 116 projetos de Aceleração e 186 dos 243 da Operação com região informada. A segunda região é o Sertão do São Francisco.',
        ],
        grafico: 'regioes',
        sugere: 'Se a interiorização for um objetivo, o acesso das empresas do interior aos estágios avançados é um ponto a acompanhar.',
      },
    ],
    ponte: 'Se a oferta falhou sobretudo no tempo entre um edital e o próximo, o que fazer?',
  },
  {
    id: 'proposta',
    aba: 'O que propomos',
    titulo: 'Como apoiar uma esteira fluida?',
    resposta: 'Abrir os editais de Aceleração com regularidade, nos meses em que os projetos de Operação terminam, e acompanhar como a esteira é percorrida a cada novo extrato, separando o papel de cada pessoa e a empresa.',
    blocos: [
      { tipo: 'proposta' },
      {
        titulo: 'Acompanhar a esteira, e não só cada programa',
        textos: [
          'As consultas deste painel podem ser refeitas a cada novo extrato do AgilFAP. A cada ano, a SECTI-PE/FACEPE veria quem chega a cada estágio já com apoio da esteira, como os programas se combinam, quem passa de bolsista a coordenador e onde faltou oferta, inclusive para as empresas do interior.',
          'O mesmo modelo de dados responde a perguntas novas sem mudar a base.',
        ],
        link: { href: '#pilha', texto: 'Ver como funciona →' },
      },
    ],
    ponte: 'Em resumo: o que a esteira mostra, e o que ainda não dá para ver?',
  },
];

// A proposta do calendário, no capítulo "O que propomos", depois da linha do tempo.
export const PROPOSTA = {
  titulo: 'Proposta: um calendário anual para a esteira',
  texto: 'Abrir os editais nos meses em que os projetos do estágio anterior terminam. Com as datas reais de término dos projetos e as janelas que houve, uma simulação mostra que não é preciso abrir mais editais, e sim abri-los com regularidade.',
  itens: [
    '<strong>Aceleração: duas janelas fixas por ano</strong>, de janeiro a fevereiro e de julho a agosto. Elas teriam alcançado 86% dos projetos de Operação em até três meses do término; no calendário que houve, foram 32%.',
    '<strong>Operação: uma janela em maio e junho e outra em outubro e novembro</strong>, depois do fim do ano letivo, quando termina a maior parte da Ideação. Em 2025 e 2026 o calendário já cumpriu esse papel; a proposta é manter essas janelas como regra.',
    'Os meses podem ser cumpridos por programas diferentes do estágio: o que importa para quem termina é encontrar uma oportunidade aberta.',
  ],
  ressalva: 'É uma proposta para discutir: o cálculo não conhece o orçamento, os prazos internos nem a capacidade de avaliação da SECTI-PE/FACEPE. Os números são provisórios até a inclusão das datas do COMPET AME (2024) e do Startup NE (2025).',
  pergunta: 'Há restrições (orçamento, conselho, prazos legais) que impeçam janelas fixas nesses meses?',
  grafico: 'calendario-sugerido',
};

// Perguntas que só a FACEPE pode responder.
export const PERGUNTAS_GESTORES = [
  'Que combinações entre programas a SECTI-PE/FACEPE considera o caminho previsto, quais são complementares (podem acontecer em qualquer ordem) e quais não fazem sentido? Com isso, o painel poderia separar o percurso previsto do complementar.',
  'Seria possível receber o CNPJ das empresas executoras? Com ele, dá para ver o setor (CNAE), a idade e o quadro societário, e ligar aos projetos os sócios que não coordenaram.',
  'Há registro de incubação (o negócio é incubado? onde?) e de outros apoios recebidos (SEBRAE, FINEP, investidores)?',
  'Nos projetos de subvenção (SIN), o que significa a pessoa registrada como "orientador"?',
  'Alguns editais da esteira não vieram no extrato recebido (por exemplo, COMPET Médio-Tec 04/2024, Espaço CRIA 11/2024 e Inovação Aberta para Desafios Sociais 33/2025). Seria possível um extrato atualizado?',
  'Seria possível receber, pseudonimizados, os estudantes bolsistas das escolas e as propostas não aprovadas? Com eles dá para separar quem desistiu de quem tentou e não foi aprovado.',
];
