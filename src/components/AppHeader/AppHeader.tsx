import styles from "./AppHeader.module.css";

export function AppHeader() {
  return (
    <header className={styles.header}>
      <h1>Manual Anti-Lotação</h1>
      <p>
        Se a academia está lotada, se você treina em casa ou quer adaptar
        movimentos por complexidade e mecânica corporal: encontre variações
        imediatas.
      </p>
    </header>
  );
}
