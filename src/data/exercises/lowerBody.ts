import type { Exercise } from "../../types/exercise";

export const lowerBodyExercises: Exercise[] = [
  {
    id: "agachamento",
    searchTerms: [
      "agachamento",
      "agachamento barra nas costas",
      "como substituir agachamento",
      "nao consigo fazer agachamento",
      "perna",
      "coxa",
      "quadriceps"
    ],
    title: "Variações e Ajustes de Movimento: Agachamento Livre com Barra",
    regression: {
      name: "Agachamento Frontal",
      image: "agachamento_Frontal.gif",
      description:
        "Uma variação extremamente confortavel que utiliza a barra apoiada a frente do pescoço na altura das claviculas, por ser um exercício de potencial de carga baixo, a carga total deve ser reduzida.",
      steps: [
        "Posicione a barra na linha das claviculas, utilize a pegada X, ou os braços extendidos a frente",
        "Afaste os pés na largura dos ombros, apontando as pontas levemente para fora.",
        "Inicie o movimento jogando o quadril para trás, descendo controlado até encontrar sua amplitude maxima e depois suba fazendo força nos calcanhares."
      ]
    },
    baseline: {
      name: "Agachamento Livre com Barra",
      image: "agachamento_base.gif",
      description:
        "O padrão clássico com barra livre nas costas. Exige controle de estabilização do core e boa mobilidade de tornozelo.",
      steps: [
        "Apoie a barra no trapézio superior e retire do suporte de maneira firme.",
        "Desça empurrando o quadril levemente para trás e flexionando os joelhos.",
        "Suba empurrando o chão com o meio dos pés."
      ]
    },
    progression: {
      name: "Agachamento com Pausa",
      image: "agachamento_pausa.gif",
      description:
        "Elimina a ajuda do reflexo de estiramento e da energia elástica na porção mais baixa do movimento, maximizando o recrutamento muscular sob tensão estática pura.",
      steps: [
        "Execute a descida completa até a máxima amplitude segura.",
        "Pouse e segure o corpo totalmente estático embaixo por 2 a 3 segundos completos.",
        "Inicie a subida de forma explosiva a partir do ponto zero de inércia."
      ]
    }
  },
  {
    id: "legpress",
    searchTerms: [
      "leg press",
      "leg press 45",
      "como substituir leg press",
      "leg horizontal",
      "hack",
      "hack de agachamento",
      "coxa"
    ],
    title: "Variações e Ajustes de Movimento: Leg Press 45°",
    regression: {
      name: "Leg Press Horizontal",
      image: "leg_horizontal.gif",
      description:
        "A trajetória linear plana reduz consideravelmente a carga compressiva na coluna e facilita o controle angular de joelhos para iniciantes.",
      steps: [
        "Sente-se posicionando a coluna totalmente apoiada no encosto.",
        "Destrave a plataforma e flexione os joelhos trazendo o peso de forma controlada.",
        "Empurre mantendo os calcanhares totalmente apoiados na base."
      ]
    },
    baseline: {
      name: "Leg Press 45°",
      image: "leg_45_base.gif",
      description:
        "Excelente construtor de força para membros inferiores sob plano inclinado, isolando a coluna de cargas verticais diretas.",
      steps: [
        "Apoie os pés na largura correta na plataforma.",
        "Desça controlando o peso até que suas coxas cheguem próximas ao tronco sem deixar a pelve rodar.",
        "Empurre sem estender totalmente os joelhos no final (evite travar)."
      ]
    },
    progression: {
      name: "Agachamento Hack Machine",
      image: "hack_machine.gif",
      description:
        "Adiciona a exigência gravitacional verticalizada e exige sustentação mecânica total do peso sobre o eixo cinemático do corpo.",
      steps: [
        "Encaixe os ombros nos protetores e posicione os pés na plataforma.",
        "Destrave o aparelho e desça controladamente simulando a descida do agachamento livre.",
        "Faça a subida empurrando a plataforma com energia."
      ]
    }
  },
  {
    id: "afundo",
    searchTerms: [
      "afundo",
      "como substituir afundo",
      "nao consigo fazer afundo",
      "afundo estatico",
      "afundo estático",
      "unilateral"
    ],
    title: "Variações e Ajustes de Movimento: Afundo com Halteres",
    regression: {
      name: "Afundo Adaptado com Step",
      image: "afundo_adaptado.gif",
      description:
        "A utilização de um step posicionado logo abaixo do joelho traseiro limita a amplitude total, reduzindo o estresse mecânico articular e ajudando no equilíbrio.",
      steps: [
        "Posicione um pé à frente e outro atrás, colocando um step exatamente abaixo do joelho de trás.",
        "Desça o tronco de forma vertical até que o joelho traseiro toque suavemente o step.",
        "Suba concentrando a força na perna da frente, empurrando pelo calcanhar."
      ]
    },
    baseline: {
      name: "Afundo com Halteres",
      image: "afundo_base.gif",
      description:
        "Movimento unilateral completo em passada estática, essencial para corrigir assimetrias de força e tamanho muscular.",
      steps: [
        "Mantenha os pés fixos na posição (um à frente, outro atrás).",
        "Desça o tronco verticalmente sem projetar excessivamente o joelho da frente além dos dedos.",
        "Suba concentrando a força na coxa e glúteo do membro posicionado à frente."
      ]
    },
    progression: {
      name: "Afundo com Déficit",
      image: "afundo_deficit.gif",
      description:
        "Ao elevar o pé da frente com uma anilha ou plataforma, aumentamos de forma significativa a amplitude mecânica e o alongamento de glúteos e quadríceps.",
      steps: [
        "Posicione o pé da frente em cima de uma anilha ou bloco firme e o pé de trás no chão.",
        "Execute o movimento de descida vertical, permitindo que o quadril desça além da linha padrão.",
        "Empurre o bloco com energia usando a perna da frente para retornar à base alta."
      ]
    }
  },
  {
    id: "agachamentounilateral",
    searchTerms: [
      "agachamento unilateral",
      "agachamento bulgaro",
      "agachamento búlgaro",
      "bulgaro",
      "búlgaro",
      "pistol squat",
      "agachamento uma perna",
      "unilateral",
      "quadriceps",
      "gluteo",
      "glúteo"
    ],
    title: "Variações e Ajustes de Movimento: Agachamento Unilateral",
    regression: {
      name: "Búlgaro no Step",
      image: "bulgaro_step.gif",
      description:
        "O pé traseiro elevado em um step baixo reduz a amplitude e foca na mecânica inicial.",
      steps: [
        "Posicione o pé traseiro sobre um step baixo e mantenha o pé da frente totalmente apoiado no chão.",
        "Desça de forma controlada dentro de uma amplitude confortável, mantendo o joelho da frente alinhado.",
        "Suba concentrando a força na perna da frente e utilizando apoio externo se necessário."
      ]
    },
    baseline: {
      name: "Agachamento Búlgaro",
      image: "agachamento_bulgaro.gif",
      description:
        "Executado com o pé traseiro em banco padrão, focando em força unilateral e estabilidade.",
      steps: [
        "Apoie o pé traseiro em um banco e mantenha o pé da frente firme no chão.",
        "Desça o quadril de maneira controlada, preservando o alinhamento entre quadril, joelho e pé.",
        "Retorne à posição inicial empurrando o chão com a perna da frente."
      ]
    },
    progression: {
      name: "Pistol Squat",
      image: "pistol_squat.gif",
      description:
        "Agachamento em apoio unipodal sem suporte, exigindo máxima mobilidade de tornozelo e controle motor.",
      steps: [
        "Fique apoiado em uma perna e mantenha a outra estendida à frente.",
        "Desça o quadril controlando o equilíbrio e mantendo o pé de apoio totalmente no chão.",
        "Suba sem utilizar apoio externo ou encostar a perna livre no solo."
      ]
    }
  },
  {
    id: "passadas",
    searchTerms: [
      "locomocao",
      "locomoção",
      "passada",
      "passadas",
      "recuo",
      "reverse lunge",
      "avanco",
      "avanço",
      "forward lunge",
      "walking lunge",
      "afundo andando"
    ],
    title: "Variações e Ajustes de Movimento: Locomoção e Passadas",
    regression: {
      name: "Recuo (Reverse Lunge)",
      image: "recuo_reverse_lunge.gif",
      description:
        "Movimento para trás com maior estabilidade do centro de gravidade sobre o pé da frente.",
      steps: [
        "Parta da posição em pé e dê um passo controlado para trás.",
        "Desça o quadril mantendo a maior parte do controle sobre a perna da frente.",
        "Empurre o chão com o pé da frente para retornar à posição inicial."
      ]
    },
    baseline: {
      name: "Avanço (Forward Lunge)",
      image: "avanco_forward_lunge.gif",
      description:
        "Passo à frente exigindo desaceleração e maior controle de estabilidade do joelho.",
      steps: [
        "Dê um passo à frente com distância suficiente para manter estabilidade.",
        "Desacelere o corpo e desça o quadril controlando o alinhamento do joelho.",
        "Empurre o chão com a perna da frente para retornar à posição inicial."
      ]
    },
    progression: {
      name: "Passada (Walking Lunge)",
      image: "passada_walking_lunge.gif",
      description:
        "Locomoção contínua que integra equilíbrio global e alta demanda metabólica.",
      steps: [
        "Execute um avanço e transfira o peso para a perna da frente.",
        "Suba avançando o corpo em vez de retornar à posição inicial.",
        "Alterne as pernas continuamente, mantendo ritmo, equilíbrio e alinhamento."
      ]
    }
  },
  {
    id: "elevacaopelvica",
    searchTerms: [
      "elevacao pelvica",
      "elevação pélvica",
      "como substituir elevacao pelvica",
      "gluteo",
      "glúteo",
      "bumbum",
      "hip thrust"
    ],
    title: "Variações e Ajustes de Movimento: Elevação Pélvica com Barra",
    regression: {
      name: "Ponte de Glúteo no Solo com Pés no Banco",
      image: "ponte_gluteo_banco.gif",
      description:
        "Ao posicionar os pés elevados em um banco estável direto no chão, reduz-se a frequência de desequilíbrio da coluna e foca-se na extensão pura de quadril.",
      steps: [
        "Deite de costas no solo e posicione os calcanhares firmes em cima de um banco.",
        "Mantenha os joelhos em um ângulo confortável e posicione um halter leve no quadril se necessário.",
        "Empurre os calcanhares contra o banco para elevar a pelve, espremendo os glúteos."
      ]
    },
    baseline: {
      name: "Elevação Pélvica com Barra (no Banco)",
      image: "elevacao_pelvica_base.gif",
      description:
        "O padrão ouro para o desenvolvimento de glúteos. O apoio superior nas escápulas permite uma grande amplitude de movimento e máxima sobrecarga mecânica na extensão do quadril.",
      steps: [
        "Apoie a parte superior das costas (linha das escápulas) em um banco estável.",
        "Posicione a barra com proteção exatamente por cima da linha do seu quadril.",
        "Suba o quadril mantendo o queixo apontado para a frente (olhando para a parede) para proteger a coluna."
      ]
    },
    progression: {
      name: "Elevação Pélvica Unilateral com Barra",
      image: "elevacao_pelvica_unilateral.gif",
      description:
        "A remoção simétrica de uma das bases de apoio joga uma demanda absurda de controle rotacional e estabilização pélvica no membro ativo.",
      steps: [
        "Monte a mesma posição de base com as costas no banco e uma barra posicionada.",
        "Tire um dos pés completamente do chão, deixando apenas uma perna como base de força.",
        "Suba o quadril mantendo a pelve perfeitamente reta e horizontal."
      ]
    }
  },
  {
    id: "panturrilha",
    searchTerms: [
      "panturrilha",
      "panturrilhas",
      "como substituir panturrilha",
      "batata da perna",
      "gastrocnemio",
      "soleo"
    ],
    title: "Variações e Ajustes de Movimento: Panturrilhas de Pé (Máquina/Barra)",
    regression: {
      name: "Panturrilhas Sentado (Máquina)",
      image: "panturrilha_sentado.gif",
      description:
        "A posição sentada flexiona os joelhos, isolando prioritariamente o músculo sóleo e eliminando o equilíbrio necessário do corpo em pé.",
      steps: [
        "Sente-se no aparelho e ajuste o protetor de coxas firmemente acima dos joelhos.",
        "Coloque a ponta dos pés na plataforma e destrave o peso.",
        "Realize a flexão plantar completa (subir e descer) de forma cadenciada."
      ]
    },
    baseline: {
      name: "Panturrilhas de Pé (Máquina ou Barra)",
      image: "panturrilha_pe.gif",
      description:
        "O movimento completo com joelhos estendidos foca na ativação máxima dos gastrocnêmios e exige sustentação de postura corporal.",
      steps: [
        "Apoie os ombros ou segure a barra e posicione a ponta dos pés no bloco.",
        "Desça os calcanhares para um alongamento completo.",
        "Suba empurrando o peso até o pico máximo de contração na ponta dos pés."
      ]
    },
    progression: {
      name: "Panturrilha Unilateral com Halter",
      image: "panturrilha_unilateral.gif",
      description:
        "Concentra 100% do peso corporal e da carga em um único membro, exigindo um controle proprioceptivo e equilíbrio absurdo.",
      steps: [
        "Fique em um pé só na borda de um degrau ou step.",
        "Segure um halter pesado na mão do mesmo lado da perna que está trabalhando.",
        "Execute o movimento completo de subida e descida com controle total."
      ]
    }
  }
];
