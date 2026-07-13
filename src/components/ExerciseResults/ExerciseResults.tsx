import type { Exercise } from "../../types/exercise";
import { ExerciseCard } from "../ExerciseCard/ExerciseCard";
import styles from "./ExerciseResults.module.css";

type ExerciseResultsProps = {
  exercise?: Exercise;
  hasSearchTerm: boolean;
};

export function ExerciseResults({
  exercise,
  hasSearchTerm
}: ExerciseResultsProps) {
  if (!hasSearchTerm) {
    return (
      <main className={styles.container}>
        <div className={styles.emptyPanel}>
          <h2 className={styles.emptyTitle}>Busque um exercício para adaptar</h2>
          <p className={styles.empty}>
            Digite o nome do movimento, grupo muscular ou uma variação. Enquanto
            você escreve, escolha uma sugestão da lista ou pressione Enter para
            selecionar a opção destacada.
          </p>
          <p className={styles.examples}>
            Exemplos: agachamento, leg press, afundo, supino, ombro, triceps,
            biceps ou prancha.
          </p>
        </div>
      </main>
    );
  }

  if (!exercise) {
    return (
      <main className={styles.container}>
        <p className={`${styles.empty} ${styles.noResults}`}>
          Nenhum termo encontrado. Busque por termos simples (ex: agachamento,
          leg press, afundo, peito, ombro, triceps, biceps, prancha...).
        </p>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <h2 className={styles.title}>{exercise.title}</h2>
      <div className={styles.grid}>
        <ExerciseCard
          label="Regressão"
          level={exercise.regression}
          variant="regression"
        />
        <ExerciseCard
          label="Linha de Base"
          level={exercise.baseline}
          variant="baseline"
        />
        <ExerciseCard
          label="Progressão"
          level={exercise.progression}
          variant="progression"
        />
      </div>
    </main>
  );
}
