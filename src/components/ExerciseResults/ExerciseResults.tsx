import type { Exercise } from "../../types/exercise";
import { ExerciseCard } from "../ExerciseCard/ExerciseCard";
import styles from "./ExerciseResults.module.css";

type ExerciseResultsProps = {
  exercise?: Exercise;
};

export function ExerciseResults({ exercise }: ExerciseResultsProps) {
  if (!exercise) {
    return (
      <main className={styles.container}>
        <p className={styles.empty}>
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
