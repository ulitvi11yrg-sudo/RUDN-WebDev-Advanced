/* BoardHeader.tsx — шапка доски
   Просто заголовок приложения. */

import styles from "./BoardHeader.module.css";

export function BoardHeader() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Моя доска</h1>
    </header>
  );
}