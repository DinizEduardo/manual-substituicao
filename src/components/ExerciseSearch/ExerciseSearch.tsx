import styles from "./ExerciseSearch.module.css";

type ExerciseSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ExerciseSearch({ value, onChange }: ExerciseSearchProps) {
  return (
    <section className={styles.section}>
      <h2>Qual exercício você deseja modificar agora?</h2>
      <div className={styles.searchContainer}>
        <input
          aria-label="Buscar exercício"
          className={styles.input}
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Ex: substituir agachamento, variação de leg press, alternativa para afundo..."
        />
      </div>
    </section>
  );
}
