/* BoardColumn.tsx — колонка с карточками
   Принимает массив карточек и рендерит каждую через BoardCard.
   
   Изменения для KAN-4:
   - Добавлен фильтр по isDone (скрыть выполненные)
   - Фильтр управляется через useState */

import { useState } from "react";
import { BoardCard } from "../BoardCard/BoardCard";
import styles from "./BoardColumn.module.css";
import type { Card } from "../../types/card";

interface BoardColumnProps {
  cards: Card[];
}

export function BoardColumn({ cards }: BoardColumnProps) {
  // Состояние фильтра: true — скрыть выполненные, false — показать все
  const [hideDone, setHideDone] = useState(false);

  // Фильтруем карточки: если hideDone=true, убираем выполненные
  const visibleCards = hideDone
    ? cards.filter((card) => !card.isDone)
    : cards;

  return (
    <section className={styles.column}>
      {/* Шапка колонки с заголовком и фильтром */}
      <header className={styles.header}>
        <h2 className={styles.title}>Все карточки</h2>
        <label className={styles.filter}>
          <input
            type="checkbox"
            checked={hideDone}
            onChange={() => setHideDone(!hideDone)}
          />
          <span>Скрыть выполненные</span>
        </label>
      </header>

      {/* Список карточек */}
      <div className={styles.cards}>
        {visibleCards.map((card) => (
          <BoardCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}