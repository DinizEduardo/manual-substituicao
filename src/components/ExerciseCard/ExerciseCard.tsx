import { useState } from "react";
import { appConfig } from "../../config/appConfig";
import type { ExerciseLevel } from "../../types/exercise";
import styles from "./ExerciseCard.module.css";

type ExerciseCardProps = {
  level: ExerciseLevel;
  variant: "regression" | "baseline" | "progression";
  label: string;
};

export function ExerciseCard({ level, variant, label }: ExerciseCardProps) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <span className={styles.badge}>{label}</span>
      <h3>{level.name}</h3>
      <div className={styles.media}>
        {hasImageError ? (
          <span>Demonstração Visual</span>
        ) : (
          <img
            src={`${appConfig.imageBasePath}${level.image}`}
            alt={level.name}
            onError={() => setHasImageError(true)}
          />
        )}
      </div>
      <p>{level.description}</p>
      <ul>
        {level.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
    </article>
  );
}
