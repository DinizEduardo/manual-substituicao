import type { Exercise } from "../../types/exercise";

export const coreExercises: Exercise[] = [
  {
    id: "pranchabaixa",
    searchTerms: [
      "prancha",
      "prancha baixa",
      "como substituir prancha",
      "abdominal",
      "core",
      "isometria"
    ],
    title: "Variações e Ajustes de Movimento: Prancha Baixa",
    regression: {
      name: "Prancha Alta (Braços Estendidos)",
      image: "prancha_alta.gif",
      description:
        "Muda o ângulo de inclinação do corpo facilitando o trabalho de sustentação do core e dividindo a carga gravitacional com os braços.",
      steps: [
        "Apoie as mãos no chão diretamente abaixo da linha dos ombros.",
        "Mantenha o corpo alinhado da cabeça aos calcanhares como em uma posição de flexão.",
        "Mantenha o abdômen contraído sem deixar o quadril ceder."
      ]
    },
    baseline: {
      name: "Prancha Baixa",
      image: "prancha_base.gif",
      description:
        "Padrão clássico de estabilização pragmática profunda sobre os antebraços.",
      steps: [
        "Apoie antebraços e pontas dos pés no solo.",
        "Encaixe o quadril para dentro e mantenha o abdômen rígido.",
        "Sustente a posição respirando de forma controlada."
      ]
    },
    progression: {
      name: "Prancha Baixa Curta",
      image: "prancha_baixa_curta.gif",
      description:
        "Ao caminhar com os cotovelos levemente para a frente (linha dos olhos ou testa), aumenta-se drasticamente o braço de alavanca mecânico e a exigência de contração do abdômen.",
      steps: [
        "Entre na posição estável de prancha baixa tradicional.",
        "Desloque os cotovelos de forma controlada para a frente, posicionando-os na linha da testa.",
        "Sustente a posição lutando ativamente contra a gravidade para manter a pelve alinhada."
      ]
    }
  },
  {
    id: "pranchadinamica",
    searchTerms: [
      "prancha dinamica",
      "prancha com toque",
      "abdominal avançado",
      "estabilizacao",
      "core"
    ],
    title: "Variações e Ajustes Dinâmicos: Prancha Estabilizadora",
    regression: {
      name: "Prancha Alta com Toque nos Ombros",
      image: "prancha_toque_ombro.gif",
      description:
        "Introduz momentos de apoio em 3 pontos. Exige que o core impeça a rotação do quadril em uma base de alavanca mais alta e acessível.",
      steps: [
        "Fique na posição de prancha alta com as mãos no chão.",
        "Tire uma das mãos com cuidado e toque o ombro oposto de forma controlada.",
        "Alterne os lados minimizando ao máximo qualquer balanço do quadril."
      ]
    },
    baseline: {
      name: "Prancha Baixa com Pernadas Alternadas",
      image: "prancha_pernadas.gif",
      description:
        "Padrão de estabilização dinâmico em solo baixo. Retirar uma das bases inferiores desafia a cadeia oblíqua do abdômen.",
      steps: [
        "Monte a posição estável de prancha baixa nos antebraços.",
        "Eleve levemente uma das pernas estendidas para cima e retorne.",
        "Alterne as pernas mantendo a contração constante do abdômen."
      ]
    },
    progression: {
      name: "Prancha Baixa com Toque à Frente",
      image: "prancha_toque_frente.gif",
      description:
        "O ápice do desafio dinâmico. Retirar um apoio superior em base baixa estende a alavanca e gera uma perturbação massiva no core.",
      steps: [
        "Na posição estável de prancha baixa, estique um dos braços totalmente à frente no ar.",
        "Toque o solo à frente e retorne o cotovelo para o lugar de apoio.",
        "Alterne os braços mantendo a linha do tronco completamente estável paralela ao solo."
      ]
    }
  },
  {
    id: "pranchalateral",
    searchTerms: [
      "prancha lateral",
      "obliquos",
      "abdominal lateral",
      "cintura",
      "core lateral"
    ],
    title: "Variações de Estabilização Lateral: Prancha Lateral",
    regression: {
      name: "Prancha Lateral com Joelhos Apoiados",
      image: "prancha_lateral_joelhos.gif",
      description:
        "Diminui o braço de alavanca total ao apoiar os joelhos flexionados no solo, tornando a sustentação mais acessível para os oblíquos.",
      steps: [
        "Deite de lado apoiando o antebraço no solo e flexione os joelhos a 90°.",
        "Eleve o quadril mantendo o alinhamento reto do ombro até os joelhos.",
        "Sustente de forma isométrica a contração da parede lateral do tronco."
      ]
    },
    baseline: {
      name: "Prancha Lateral Padrão",
      image: "prancha_lateral_base.gif",
      description:
        "Estabilização lateral clássica com o peso distribuído de forma simétrica entre o antebraço e os pés esticados.",
      steps: [
        "Apoie o antebraço no solo e estenda as pernas, colocando um pé por cima do outro.",
        "Eleve o quadril do chão até que o corpo forme uma linha diagonal perfeita.",
        "Mantenha a cabeça alinhada e o abdômen rígido."
      ]
    },
    progression: {
      name: "Prancha Lateral com Elevação de Perna (Star Plank)",
      image: "prancha_lateral_star.gif",
      description:
        "Introduz abdução dinâmica do membro superior. Exige uma força absurda de estabilização do core e do glúteo médio de apoio.",
      steps: [
        "Monte a prancha lateral padrão com as pernas estendidas.",
        "Eleve a perna de cima em direção ao teto, abrindo o corpo em formato de estrela.",
        "Sustente a posição com a perna elevada sem deixar o quadril ceder em direção ao solo."
      ]
    }
  },
  {
    id: "abdominal",
    searchTerms: ["abdominal", "crunch", "abdominal infra", "barriga", "core"],
    title: "Variações e Ajustes de Flexão de Tronco: Abdomen",
    regression: {
      name: "Abdominal Crunch Tradicional no Solo",
      image: "abdominal_crunch.gif",
      description:
        "Foca unicamente no encurtamento da porção superior do reto abdominal de forma isolada, estável e segura no solo.",
      steps: [
        "Deite de costas no solo com os joelhos flexionados e os pés adipados.",
        "Coloque as mãos levemente ao lado da cabeça e retire as escápulas do chão flexionando o abdômen.",
        "Retorne controladamente sem encostar totalmente a cabeça no chão."
      ]
    },
    baseline: {
      name: "Abdominal Infra no Banco Inclinado",
      image: "abdominal_infra_banco.gif",
      description:
        "A inclinação joga a carga gravitacional para a porção inferior do abdômen, exigindo controle na elevação e descida de pernas.",
      steps: [
        "Deite-se de costas em um banco inclinado e segure no suporte superior atrás da cabeça.",
        "Eleve as pernas juntas flexionando o quadril e retire levemente a lombar do banco no topo.",
        "Desça as pernas de forma extremamente lenta controlando a descida com o abdômen."
      ]
    },
    progression: {
      name: "Abdominal Infra na Barra Fixa",
      image: "abdominal_infra_barra.gif",
      description:
        "O ápice do treino de abdômen dinâmico. Sustentar o próprio corpo suspenso elimina pontos de apoio e exige força neural pura.",
      steps: [
        "Pendure-se em uma barra fixa com os braços totalmente estendidos.",
        "Mantenha as pernas retas e eleve-as para a frente até que as pontas dos pés toquem a barra.",
        "Desça as pernas controlando o movimento para evitar balanços ou embalos corporais."
      ]
    }
  }
];
