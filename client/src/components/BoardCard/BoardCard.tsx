// components/BoardCard/BoardCard.tsx
import type { Card } from "../../types/card"; 
import styles from "./BoardCard.module.css";

/* какие данные приходят в карточку */
type BoardCardProps = {
  card: Card; 
  onDelete: (id: string) => void; /* функция которая удаляет карточку по id */
};

export function BoardCard({ card, onDelete }: BoardCardProps) {
  return (
    <div
      className={card.isDone ? styles.isDone : styles.card} 
    >
      <span>{card.title}</span>
      
      {/* Добавляем кнопка корзина. Клик вызывает onDelete с id карточки */}
      <button
        type="button"
        onClick={() => onDelete(card.id)}
        style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer" }}
      >
        🗑️
      </button>
    </div>
  );
}