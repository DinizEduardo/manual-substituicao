import { appConfig } from "../../config/appConfig";
import styles from "./SalesBanner.module.css";

export function SalesBanner() {
  return (
    <aside className={styles.banner} aria-label="Promoção">
      <div className={styles.content}>
        <h2>Teste Sua Mobilidade</h2>
        <p>
          Tenha o mapa de bolso completo de testes ortopédicos de mobilidade e
          aumente seus resultados.
        </p>
      </div>
      <a className={styles.button} href={appConfig.salesUrl}>
        Baixar Manual Completo PDF
      </a>
    </aside>
  );
}
