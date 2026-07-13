import styles from "./AppFooter.module.css";

export function AppFooter() {
  return (
    <footer className={styles.footer}>
      <p>&copy; 2026 Manual Anti-Lotação. Análise mecânica independente.</p>
      <nav className={styles.links} aria-label="Links do rodapé">
        <a href="index.html">Início</a>
        <a href="sobre.html">Sobre o Projeto</a>
        <a href="politica-de-privacidade.html">Privacidade</a>
        <a href="termos-de-uso.html">Termos de Uso</a>
      </nav>
      <p className={styles.disclaimer}>
        Aviso Profissional: O material descritivo deste ecossistema digital é
        puramente educacional. Modificações na seleção ou execução de cargas
        devem ser supervisionadas por profissionais habilitados (CREF).
      </p>
    </footer>
  );
}
