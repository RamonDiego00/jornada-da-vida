/*
 * Jornada da Vida — conteúdo das 9 etapas etárias
 * Projeto Extensionista · Grupo 04 · UFABC · Projeto Dirigido (BCS0002-15)
 *
 * ESTE É O ARQUIVO PARA REFINAR O JOGO.
 * Mexer aqui muda perguntas, alternativas, pontos e feedbacks. Nada mais precisa ser tocado.
 *
 * Campos de cada alternativa:
 *   letra         A–E
 *   texto         o que o jogador lê no botão
 *   pontos        0 a 100 — peso pedagógico da decisão
 *   aporte        R$/mês que vai para investimento (entra na simulação de patrimônio)
 *   taxa          rendimento real anual do que foi aportado (0.09 = 9% a.a.)
 *   capitalHumano incremento permanente na renda das etapas seguintes (0.15 = +15%)
 *   reserva       true se a escolha constrói reserva de emergência
 *   tag           rótulo curto exibido no card
 *   feedback      explicação mostrada na retrospectiva final
 */

const ETAPAS = [
  {
    idade: 18,
    titulo: 'O Primeiro Emprego',
    subtitulo: 'O início da renda',
    cenario:
      'Você conseguiu seu primeiro emprego: salário de R$ 2.000 e cerca de R$ 300 livres por mês depois das contas. É pouco dinheiro, mas é muito tempo pela frente. O que você faz com essa sobra?',
    orcamento: 300,
    alternativas: [
      {
        letra: 'A',
        texto: 'Fazer um curso técnico/profissionalizante da sua área (R$ 300/mês)',
        tag: 'Capital Humano',
        pontos: 100,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0.2,
        reserva: false,
        feedback:
          'Aos 18 anos seu maior ativo não é o dinheiro, é a sua capacidade de gerar renda. Qualificação nessa idade se paga muitas vezes: sua margem mensal cresce nas próximas etapas.'
      },
      {
        letra: 'B',
        texto: 'Aportar R$ 300/mês em um CDB 120% do CDI com liquidez diária',
        tag: 'Reserva',
        pontos: 95,
        aporte: 300,
        taxa: 0.09,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Começar a reserva de emergência aos 18 é o passo mais seguro que existe. Liquidez diária significa que o dinheiro está disponível no dia em que a vida der errado.'
      },
      {
        letra: 'C',
        texto: 'Comprar cotas de um Fundo Imobiliário para receber aluguéis',
        tag: 'Renda variável',
        pontos: 55,
        aporte: 300,
        taxa: 0.1,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'FII rende bem no longo prazo, mas investir em renda variável antes de ter reserva de emergência é arriscado: se surgir um imprevisto, você é obrigado a vender na baixa.'
      },
      {
        letra: 'D',
        texto: 'Comprar um carro/moto usado financiado em parcelas',
        tag: 'Passivo',
        pontos: 15,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Veículo financiado é um passivo: perde valor todo mês e ainda cobra juros. Aos 18, compromete anos da sua única sobra mensal.'
      },
      {
        letra: 'E',
        texto: 'Fazer a viagem dos sonhos parcelada em 20x no cartão',
        tag: 'Consumo financiado',
        pontos: 5,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'A viagem acaba em uma semana; as 20 parcelas duram quase dois anos. Consumo parcelado no início da vida rouba justamente o tempo que faria os juros compostos trabalharem para você.'
      }
    ]
  },

  {
    idade: 21,
    titulo: 'A Primeira Autonomia',
    subtitulo: 'Renda estabilizada',
    cenario:
      'Você se firmou no trabalho e a renda estabilizou. Agora sobram cerca de {ORCAMENTO} por mês. As escolhas começam a ficar mais tentadoras — e mais caras.',
    orcamento: 400,
    alternativas: [
      {
        letra: 'A',
        texto: 'Matricular-se em uma faculdade ou curso intensivo de idiomas',
        tag: 'Capital Humano',
        pontos: 100,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0.25,
        reserva: false,
        feedback:
          'Formação e idiomas aos 21 ampliam a curva salarial por décadas. Cada real investido em conhecimento agora multiplica sua capacidade de aporte lá na frente.'
      },
      {
        letra: 'B',
        texto: 'Iniciar aportes no Tesouro IPCA+ 2050 para o longo prazo',
        tag: 'Juros compostos',
        pontos: 95,
        aporte: 400,
        taxa: 0.11,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Tesouro IPCA+ protege da inflação e trava uma taxa real por décadas. Aos 21 anos, o prazo até 2050 é o seu maior aliado.'
      },
      {
        letra: 'C',
        texto: 'Aportar em CDB de liquidez diária, sem correr risco',
        tag: 'Conservador',
        pontos: 70,
        aporte: 400,
        taxa: 0.08,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Seguro e correto — mas aos 21 você tem prazo de sobra para buscar rendimento maior em parte do dinheiro. Segurança total tem um custo: rendimento menor.'
      },
      {
        letra: 'D',
        texto: 'Elevar o padrão de vida e sair todos os finais de semana',
        tag: 'Sem acúmulo',
        pontos: 20,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Quando a renda sobe e o padrão de vida sobe junto, a sobra continua zero. É assim que se chega aos 40 anos ganhando bem e sem patrimônio nenhum.'
      },
      {
        letra: 'E',
        texto: 'Comprar roupas de marca parceladas para manter o status',
        tag: 'Depreciação',
        pontos: 10,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Status financiado é o pior negócio possível: o item perde valor no dia da compra e a dívida continua inteira.'
      }
    ]
  },

  {
    idade: 25,
    titulo: 'A Consolidação',
    subtitulo: 'Reserva e primeiros riscos',
    cenario:
      'Sua carreira engrenou e sobram cerca de {ORCAMENTO} por mês. Já dá para pensar em construir patrimônio de verdade — e em quanto risco você aguenta.',
    orcamento: 600,
    alternativas: [
      {
        letra: 'A',
        texto: 'Dividir: metade em CDB (reserva) e metade em ETFs/FIIs',
        tag: 'Diversificação',
        pontos: 100,
        aporte: 600,
        taxa: 0.1,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Diversificação na prática: a parte segura protege contra imprevistos, a parte variável busca crescimento. É o equilíbrio que sustenta a jornada inteira.'
      },
      {
        letra: 'B',
        texto: 'Fazer uma pós-graduação ou certificação profissional da área',
        tag: 'Capital Humano',
        pontos: 95,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0.3,
        reserva: false,
        feedback:
          'Especialização aos 25 costuma ser o maior salto salarial da carreira. O retorno aparece com força na etapa dos 34 anos.'
      },
      {
        letra: 'C',
        texto: 'Aportar 100% no Tesouro Selic, segurança total',
        tag: 'Conservador',
        pontos: 70,
        aporte: 600,
        taxa: 0.08,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Tesouro Selic é a melhor casa para a reserva de emergência. Mas colocar 100% ali aos 25 anos desperdiça o prazo que você tem para buscar retorno maior.'
      },
      {
        letra: 'D',
        texto: 'Investir tudo em criptoativos altamente especulativos',
        tag: 'Risco excessivo',
        pontos: 20,
        aporte: 600,
        taxa: 0.02,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Concentrar 100% do patrimônio em ativos especulativos, sem reserva, não é investimento: é aposta. Uma queda forte no momento errado zera anos de esforço.'
      },
      {
        letra: 'E',
        texto: 'Trocar o celular por um topo de linha financiado',
        tag: 'Passivo',
        pontos: 10,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Um aparelho que perde metade do valor em dois anos, pago com juros. Nesse ritmo, a sobra mensal vira parcela permanente.'
      }
    ]
  },

  {
    idade: 28,
    titulo: 'O Imprevisto',
    subtitulo: 'Grandes marcos e emergências',
    cenario:
      'A vida acontece: um reparo doméstico emergencial (ou uma transição de emprego) exige R$ 3.000 agora. Não dá para adiar. De onde vem esse dinheiro?',
    orcamento: 800,
    exigeReserva: 'A',
    alternativas: [
      {
        letra: 'A',
        texto: 'Usar a reserva de emergência que você construiu',
        tag: 'Reserva',
        pontos: 100,
        aporte: 800,
        taxa: 0.09,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'É exatamente para isso que a reserva existe. Emergência absorvida sem um centavo de juros e sem vender nenhum investimento na baixa.',
        feedbackSemReserva:
          'Você escolheu usar a reserva — mas não construiu nenhuma nas etapas anteriores. Sem esse colchão, a emergência precisou ser resolvida no crédito, com juros. Essa é a lição central: reserva primeiro, investimento depois.',
        pontosSemReserva: 35
      },
      {
        letra: 'B',
        texto: 'Vender parte dos FIIs/ações para cobrir o valor',
        tag: 'Liquidar ativos',
        pontos: 60,
        aporte: 500,
        taxa: 0.09,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Resolve sem dívida, mas você foi obrigado a vender no momento que o mercado decidiu — que raramente é o melhor momento. Interrompe os juros compostos.'
      },
      {
        letra: 'C',
        texto: 'Fazer um empréstimo consignado com juros baixos',
        tag: 'Dívida barata',
        pontos: 40,
        aporte: 300,
        taxa: 0.08,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Entre as dívidas, o consignado é das mais baratas. Ainda assim é juro pago por falta de planejamento — dinheiro que sai do seu futuro.'
      },
      {
        letra: 'D',
        texto: 'Usar o cartão de crédito rotativo ou o cheque especial',
        tag: 'Juros abusivos',
        pontos: 10,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Rotativo e cheque especial são os juros mais caros do mercado brasileiro, passando de 400% ao ano. R$ 3.000 viram uma bola de neve em poucos meses.'
      },
      {
        letra: 'E',
        texto: 'Deixar de pagar contas básicas para cobrir a emergência',
        tag: 'Inadimplência',
        pontos: 0,
        aporte: 0,
        taxa: 0,
        capitalHumano: -0.05,
        reserva: false,
        feedback:
          'Trocar uma emergência por outra: nome negativado, corte de serviços e perda de acesso a crédito barato justamente quando você mais vai precisar.'
      }
    ]
  },

  {
    idade: 34,
    titulo: 'O Ponto de Virada',
    subtitulo: 'Aceleração ou acomodação',
    cenario:
      'Maturidade profissional alcançada. Sobram cerca de {ORCAMENTO} por mês. Esta é a etapa que mais separa quem chega tranquilo aos 65 de quem chega apertado.',
    orcamento: 1200,
    alternativas: [
      {
        letra: 'A',
        texto: 'Aportar tudo dividido entre Tesouro IPCA+ e ações/FIIs',
        tag: 'Bola de neve',
        pontos: 100,
        aporte: 1200,
        taxa: 0.11,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Aos 34, com 30 anos até a aposentadoria, aportes consistentes em carteira equilibrada é o motor principal do patrimônio. A bola de neve começa a girar sozinha.'
      },
      {
        letra: 'B',
        texto: 'Investir na abertura de um pequeno negócio próprio (MEI/PJ)',
        tag: 'Nova renda',
        pontos: 90,
        aporte: 600,
        taxa: 0.1,
        capitalHumano: 0.25,
        reserva: false,
        feedback:
          'Criar uma segunda fonte de renda diversifica o maior risco que você tem: depender de um único salário. Só lembre de nunca misturar o caixa PF com o PJ.'
      },
      {
        letra: 'C',
        texto: 'Investir em um curso de gestão/liderança executiva',
        tag: 'Capital Humano',
        pontos: 88,
        aporte: 400,
        taxa: 0.09,
        capitalHumano: 0.2,
        reserva: false,
        feedback:
          'Ainda vale investir em si mesmo aos 34 — cargos de liderança mudam o patamar salarial. Só não dá mais para deixar o investimento financeiro totalmente de lado.'
      },
      {
        letra: 'D',
        texto: 'Trocar por um carro zero km financiado em parcelas longas',
        tag: 'Dreno de caixa',
        pontos: 15,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Um zero km financiado aos 34 consome justamente a década de maior capacidade de aporte da sua vida. O carro desvaloriza; a parcela, não.'
      },
      {
        letra: 'E',
        texto: 'Gastar a sobra com viagens internacionais sem planejamento',
        tag: 'Consumo',
        pontos: 20,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Viajar é legítimo e faz parte da vida — mas sem nenhum aporte, a etapa de maior potencial de acumulação passa em branco.'
      }
    ]
  },

  {
    idade: 42,
    titulo: 'Proteção Familiar',
    subtitulo: 'Equilíbrio de carteira',
    cenario:
      'A responsabilidade agora é maior que você: família, dependentes e um patrimônio que precisa resistir à inflação. Sobram cerca de {ORCAMENTO} por mês.',
    orcamento: 1500,
    alternativas: [
      {
        letra: 'A',
        texto: 'Alocar em Tesouro IPCA+ 2050 e títulos isentos (LCI/LCA)',
        tag: 'Blindagem',
        pontos: 100,
        aporte: 1500,
        taxa: 0.1,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'IPCA+ garante ganho acima da inflação e LCI/LCA são isentos de Imposto de Renda para pessoa física. Proteção real do poder de compra da família.'
      },
      {
        letra: 'B',
        texto: 'Financiar cursos e capacitação para dependentes/familiares',
        tag: 'Impacto social',
        pontos: 90,
        aporte: 800,
        taxa: 0.09,
        capitalHumano: 0.1,
        reserva: false,
        feedback:
          'Capital humano também se transmite. Educar quem depende de você reduz o risco de que essas pessoas precisem de socorro financeiro no futuro.'
      },
      {
        letra: 'C',
        texto: 'Manter tudo em CDB de banco tradicional',
        tag: 'Conservador',
        pontos: 60,
        aporte: 1500,
        taxa: 0.07,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Seguro, protegido pelo FGC até R$ 250 mil por instituição — mas CDB de banco grande costuma render pouco. Vale comparar com o Tesouro antes de acomodar.'
      },
      {
        letra: 'D',
        texto: 'Emprestar dinheiro a terceiros sem garantia nenhuma',
        tag: 'Risco de crédito',
        pontos: 15,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Emprestar sem garantia é assumir o risco de crédito inteiro sem receber nada por isso. Na maioria dos casos, custa o dinheiro e a relação.'
      },
      {
        letra: 'E',
        texto: 'Entrar em um esquema com promessa de ganho fácil e garantido',
        tag: 'Golpe',
        pontos: 0,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Rentabilidade alta, garantida e sem risco não existe. Toda vez que aparecem as três juntas, é pirâmide ou fraude — e o patrimônio de uma vida some.'
      }
    ]
  },

  {
    idade: 55,
    titulo: 'Preservação de Capital',
    subtitulo: 'Faltam 10 anos',
    cenario:
      'A aposentadoria está a uma década de distância. O jogo muda: agora importa mais não perder do que ganhar muito. Sobram cerca de {ORCAMENTO} por mês.',
    orcamento: 2000,
    alternativas: [
      {
        letra: 'A',
        texto: 'Rebalancear: migrar parte da renda variável para renda fixa líquida',
        tag: 'Rebalanceamento',
        pontos: 100,
        aporte: 2000,
        taxa: 0.09,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Reduzir risco conforme o prazo encurta é o princípio central do ciclo de vida. Uma crise aos 63 anos não te dá tempo de recuperar.'
      },
      {
        letra: 'B',
        texto: 'Focar em Tesouro IPCA+ com pagamento de juros semestrais',
        tag: 'Renda periódica',
        pontos: 95,
        aporte: 2000,
        taxa: 0.09,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Juros semestrais criam um fluxo de caixa que já ensaia a aposentadoria, com o principal protegido da inflação.'
      },
      {
        letra: 'C',
        texto: 'Manter 100% em ações de alta volatilidade',
        tag: 'Risco alto',
        pontos: 35,
        aporte: 2000,
        taxa: 0.06,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Aos 55, uma queda de 40% na bolsa pode adiar sua aposentadoria em anos. Rentabilidade alta não compensa a falta de tempo para se recuperar.'
      },
      {
        letra: 'D',
        texto: 'Resgatar investimentos antes da hora, com prejuízo, para consumir',
        tag: 'Prejuízo',
        pontos: 10,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Resgatar no prejuízo transforma uma perda temporária em perda definitiva — e a poucos anos de precisar desse dinheiro.'
      },
      {
        letra: 'E',
        texto: 'Deixar o dinheiro parado na conta corrente',
        tag: 'Inflação',
        pontos: 15,
        aporte: 0,
        taxa: 0,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Dinheiro parado não é dinheiro seguro: a inflação corrói o poder de compra silenciosamente, todo mês, sem aviso.'
      }
    ]
  },

  {
    idade: 65,
    titulo: 'A Colheita',
    subtitulo: 'Aposentadoria sustentável',
    cenario:
      'Chegou a aposentadoria. Agora o patrimônio construído (ou não) define suas opções. Como você vai viver a partir daqui?',
    orcamento: 0,
    alternativas: [
      {
        letra: 'A',
        texto: 'Viver da renda passiva: dividendos e rendimentos, sem tocar no principal',
        tag: 'Renda passiva',
        pontos: 100,
        aporte: 0,
        taxa: 0.07,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'O objetivo final de toda a jornada: viver dos frutos sem consumir a árvore. O patrimônio continua trabalhando e sustenta você indefinidamente.'
      },
      {
        letra: 'B',
        texto: 'Usar parte do saldo para uma consultoria ou hobby remunerado',
        tag: 'Renda ativa leve',
        pontos: 88,
        aporte: 0,
        taxa: 0.06,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Transformar a experiência de uma vida em renda complementar preserva o patrimônio e mantém o propósito. Excelente combinação.'
      },
      {
        letra: 'C',
        texto: 'Viver exclusivamente do INSS, mantendo um padrão simples',
        tag: 'Previdência pública',
        pontos: 55,
        aporte: 0,
        taxa: 0.02,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'É viável, mas deixa você inteiramente exposto a mudanças de regra e sem margem para qualquer imprevisto de saúde.'
      },
      {
        letra: 'D',
        texto: 'Gastar todo o patrimônio acumulado nos primeiros 2 anos',
        tag: 'Consumo do principal',
        pontos: 10,
        aporte: 0,
        taxa: -0.35,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Décadas de disciplina consumidas em 24 meses. Depois disso restam 20 ou 30 anos de vida sem nenhuma fonte de recursos.'
      },
      {
        letra: 'E',
        texto: 'Depender financeiramente de parentes',
        tag: 'Dependência',
        pontos: 5,
        aporte: 0,
        taxa: -0.15,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Sem planejamento, a conta da sua aposentadoria é paga pela geração seguinte — comprometendo o futuro financeiro dela também.'
      }
    ]
  },

  {
    idade: 70,
    titulo: 'O Legado',
    subtitulo: 'Tranquilidade plena',
    cenario:
      'Última decisão da jornada. O que você construiu já está feito — resta decidir o que fazer com ele.',
    orcamento: 0,
    alternativas: [
      {
        letra: 'A',
        texto: 'Manter a carteira conservadora e organizar a sucessão do patrimônio',
        tag: 'Legado',
        pontos: 100,
        aporte: 0,
        taxa: 0.06,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Planejamento sucessório evita que anos de construção sejam corroídos por impostos, inventário e conflitos familiares.'
      },
      {
        letra: 'B',
        texto: 'Destinar parte da renda a educação financeira de filhos e netos',
        tag: 'Impacto social',
        pontos: 95,
        aporte: 0,
        taxa: 0.05,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'O legado mais valioso não é o saldo, é o conhecimento que impede a próxima geração de repetir os erros que você aprendeu a evitar.'
      },
      {
        letra: 'C',
        texto: 'Manter tudo como está, sem mexer em nada',
        tag: 'Inércia',
        pontos: 60,
        aporte: 0,
        taxa: 0.04,
        capitalHumano: 0,
        reserva: true,
        feedback:
          'Não é errado, mas sem organização sucessória a transmissão do patrimônio costuma custar caro e demorar anos.'
      },
      {
        letra: 'D',
        texto: 'Aplicar tudo em um investimento arriscado tentando dobrar o patrimônio',
        tag: 'Risco tardio',
        pontos: 10,
        aporte: 0,
        taxa: -0.2,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Aos 70 não há mais horizonte para recuperar perdas. Correr risco alto nessa fase arrisca tudo para ganhar o que você já não precisa.'
      },
      {
        letra: 'E',
        texto: 'Assumir dívidas para ajudar terceiros, sem avaliar sua própria situação',
        tag: 'Endividamento',
        pontos: 5,
        aporte: 0,
        taxa: -0.1,
        capitalHumano: 0,
        reserva: false,
        feedback:
          'Ajudar é generoso; se endividar aos 70 para isso compromete sua segurança justamente quando você tem menos capacidade de reagir.'
      }
    ]
  }
];

/* Regras do jogo — ajuste fino do balanceamento */
const REGRAS = {
  pontuacaoMaxima: ETAPAS.length * 100,   // 900
  percentualPremio: 0.8,                  // ≥ 80% ganha a Capa de Cartão
  rendaBase: 2000,                        // salário inicial aos 18 anos
  prefixoVoucher: 'UFABC-G04'
};
