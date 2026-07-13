import type { Exercise } from "../../types/exercise";

export const upperBodyExercises: Exercise[] = [
  {
    id: "peito",
    searchTerms: [
      "peito",
      "peitoral",
      "supino",
      "supino reto",
      "como substituir supino",
      "flexao",
      "flexão de braço"
    ],
    title: "Variações e Ajustes de Movimento: Peitoral / Supino",
    regression: {
      name: "Supino Reto com Halteres",
      image: "supino_halteres.gif",
      description:
        "Os halteres oferecem uma trajetória articular mais livre e anatômica. É muito mais fácil de estabilizar e poupar os ombros do que a barra.",
      steps: [
        "Deite no banco segurando um halter em cada mão ao lado do peitoral.",
        "Empurre os halteres para cima de forma alinhada, aproximando-os no topo.",
        "Desça controladamente abrindo os cotovelos sem passar excessivamente da linha do banco."
      ]
    },
    baseline: {
      name: "Supino Reto com Barra Livre",
      image: "supino_barra.gif",
      description:
        "O construtor de massa clássico para peitoral. Exige um plano de empurrar simétrico e controle de trajetória estável.",
      steps: [
        "Retire a barra do suporte mantendo os braços estendidos e escápulas aduzidas atrás.",
        "Desça a barra controlando o peso até tocar suavemente a linha dos mamilos.",
        "Empurre com força total mantendo os cotovelos alinhados abaixo da barra."
      ]
    },
    progression: {
      name: "Flexão de Braço com Carga / Mãos em Steps",
      image: "flexao_carga.gif",
      description:
        "Ao usar steps para elevar as mãos ou carga nas costas, adicionamos uma amplitude deficitária absurda, esmagando o peitoral sob peso livre.",
      steps: [
        "Posicione as mãos em cima de dois steps pequenos e monte a base de flexão.",
        "Adicione uma anilha nas costas ou use colete de carga.",
        "Desça profundamente passando o peito da linha das mãos e empurre de volta."
      ]
    }
  },
  {
    id: "ombro",
    searchTerms: [
      "ombro",
      "ombros",
      "desenvolvimento",
      "desenvolvimento militar",
      "como substituir desenvolvimento",
      "deltoide"
    ],
    title: "Variações de Empurrar Vertical: Desenvolvimento",
    regression: {
      name: "Desenvolvimento Sentado com Halteres",
      image: "desenvolvimento_halteres.gif",
      description:
        "O banco apoia totalmente a sua coluna lombar, eliminando balanços e permitindo focar toda a força puramente nos deltoides.",
      steps: [
        "Sente-se com as costas totalmente apoiadas e segure os halteres na altura das orelhas.",
        "Empurre os pesos verticalmente unindo-os acima da cabeça de forma controlada.",
        "Retorne devagar segurando a carga até a linha do queixo."
      ]
    },
    baseline: {
      name: "Desenvolvimento Militar em Pé com Barra",
      image: "desenvolvimento_militar.gif",
      description:
        "Exercício bruto multiarticular. Exige ativação isométrica intensa de abdômen e glúteos para sustentar o peso vertical livre.",
      steps: [
        "Fique em pé, segure a barra à frente na linha dos ombros e trave o abdômen.",
        "Empurre a barra verticalmente para cima da cabeça limpando a linha do rosto.",
        "Estenda os braços no topo alinhando a barra com as orelhas e retorne."
      ]
    },
    progression: {
      name: "Desenvolvimento Unilateral em Pé com Halter",
      image: "desenvolvimento_unilateral.gif",
      description:
        "A força exercida em um único lado gera um momento de inclinação lateral severo, forçando o core e os estabilizadores do ombro ao limite.",
      steps: [
        "Fique em pé com um halter em apenas uma das mãos na altura do ombro.",
        "Empurre o peso verticalmente para o alto mantendo o tronco 100% reto e imóvel.",
        "Controle a descida e evite que o seu corpo incline para o lado oposto."
      ]
    }
  },
  {
    id: "triceps",
    searchTerms: [
      "triceps",
      "tríceps",
      "testa",
      "triceps pulley",
      "paralelas",
      "braço"
    ],
    title: "Variações e Ajustes de Extensão: Tríceps",
    regression: {
      name: "Tríceps Pulley na Polia Alta",
      image: "triceps_pulley.gif",
      description:
        "O uso do cabo guiado oferece uma linha de tensão contínua e isolamento mecânico total sem necessidade de estabilizar barras livres.",
      steps: [
        "Fique em frente à polia alta, segure a barra curta e cole os cotovelos ao lado do tronco.",
        "Estenda totalmente os braços empurrando a barra para baixo.",
        "Retorne flexionando os braços de forma lenta mantendo o cotovelo perfeitamente imóvel."
      ]
    },
    baseline: {
      name: "Tríceps Testa com Barra W",
      image: "triceps_testa.gif",
      description:
        "Padrão de extensão livre de cotovelo deitado. Coloca uma excelente carga mecânica nas porções longa e lateral do tríceps.",
      steps: [
        "Deite no banco plano segurando a barra W com os braços estendidos para o teto.",
        "Flexione apenas os cotovelos descendo a barra direcionada até a linha da sua testa.",
        "Empurre a barra de volta estendendo os braços sem abrir os cotovelos para fora."
      ]
    },
    progression: {
      name: "Tríceps Paralelas nas Barras Fixas",
      image: "triceps_paralelas.gif",
      description:
        "Movimento em cadeia cinética fechada segurando o peso do próprio corpo. Demanda força muscular e controle articular absurdo.",
      steps: [
        "Suba nas barras paralelas mantendo os braços estendidos e o tronco reto.",
        "Flexione os cotovelos descendo o corpo com controle até os braços formarem 90°.",
        "Empurre as barras para cima estendendo totalmente os braços novamente."
      ]
    }
  },
  {
    id: "biceps",
    searchTerms: [
      "biceps",
      "bíceps",
      "rosca",
      "rosca direta",
      "rosca inclinada",
      "braço"
    ],
    title: "Variações e Ajustes de Flexão: Bíceps",
    regression: {
      name: "Rosca Sentado no Banco Inclinado",
      image: "rosca_inclinada.gif",
      description:
        "Ao deitar inclinado, remove-se qualquer possibilidade de roubo com impulsos do tronco e coloca-se o bíceps em alongamento máximo.",
      steps: [
        "Deite em um banco regulado a 45° segurando um halter em cada mão com os braços soltos para baixo.",
        "Flexione os cotovelos trazendo os halteres para cima sem mover o ombro do banco.",
        "Desça controlando os pesos até o braço ficar reto novamente."
      ]
    },
    baseline: {
      name: "Rosca Direta com Barra Reta",
      image: "rosca_direta.gif",
      description:
        "O exercício construtor de massa mais tradicional para flexores de cotovelo, trabalhando bíceps braquial e braquial.",
      steps: [
        "Fique em pé segurando a barra reta com as palmas das mãos viradas para cima.",
        "Suba a barra em direção ao peito flexionando os braços e mantendo os cotovelos fixos ao lado.",
        "Desça sustentando o peso contra a gravidade de forma cadenciada."
      ]
    },
    progression: {
      name: "Rosca Inversa Unilateral na Polia",
      image: "rosca_inversa_polia.gif",
      description:
        "A pegada pronada (palmas para baixo) transfere a carga mecânica severa para o braquiorradial. O cabo exige estabilização rotacional constante.",
      steps: [
        "Fique em pé de frente para a polia baixa, segure o puxador único com pegada pronada (palma para baixo).",
        "Suba a manopla flexionando o cotovelo de forma estrita.",
        "Controle o retorno forçando a musculatura do antebraço a segurar a carga."
      ]
    }
  }
];
