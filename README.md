# Manual Anti-Lotação

Aplicação React moderna para consultar regressões, linhas de base e progressões de exercícios quando a academia está lotada ou quando é preciso adaptar um movimento.

## Como instalar

```bash
npm install
```

## Como executar

```bash
npm run dev
```

## Como gerar o build

```bash
npm run build
```

## Como executar os testes

```bash
npm run test
```

## Onde ficam as imagens

As imagens e GIFs devem ficar em `public/assets`. O caminho base é configurado em `src/config/appConfig.ts`:

```ts
export const appConfig = {
  imageBasePath: "/assets/",
  salesUrl: "#"
};
```

## Como alterar o link do banner

Altere `salesUrl` em `src/config/appConfig.ts`. O componente `SalesBanner` usa esse valor diretamente.

## Como adicionar um exercício

Escolha a categoria correta em `src/data/exercises` e adicione uma seed seguindo o tipo `Exercise`.

Exemplo completo:

```ts
{
  id: "remada",
  searchTerms: ["remada", "costas", "puxada horizontal"],
  title: "Variações e Ajustes de Movimento: Remada",
  regression: {
    name: "Remada Máquina",
    image: "remada_maquina.gif",
    description: "Variação guiada que reduz a demanda de estabilização.",
    steps: [
      "Ajuste o banco e mantenha o peito apoiado.",
      "Puxe os pegadores em direção ao tronco.",
      "Retorne controlando a carga."
    ]
  },
  baseline: {
    name: "Remada Curvada",
    image: "remada_curvada.gif",
    description: "Movimento livre com alta demanda de tronco e costas.",
    steps: [
      "Incline o tronco mantendo a coluna neutra.",
      "Puxe a barra em direção ao abdômen.",
      "Desça a barra sem perder a postura."
    ]
  },
  progression: {
    name: "Remada Pendlay",
    image: "remada_pendlay.gif",
    description: "Progressão com cada repetição partindo do solo.",
    steps: [
      "Posicione a barra no chão à frente dos pés.",
      "Puxe explosivamente até o tronco.",
      "Retorne a barra ao solo com controle."
    ]
  }
}
```

## Como criar uma nova categoria de seeds

1. Crie um arquivo em `src/data/exercises`, por exemplo `back.ts`.
2. Exporte um array tipado, como `export const backExercises: Exercise[] = [...]`.
3. Importe e espalhe esse array em `src/data/exercises/index.ts`.

## Estrutura principal

- `src/components`: componentes React pequenos e reutilizáveis.
- `src/data/exercises`: seeds separadas por categoria.
- `src/services/exerciseSearch.ts`: regras puras de busca e normalização.
- `src/types/exercise.ts`: contratos das seeds.
- `src/config/appConfig.ts`: configurações compartilhadas.
