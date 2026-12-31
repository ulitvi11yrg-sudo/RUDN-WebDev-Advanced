import { useMutation, useQueryClient } from "@tanstack/react-query";
import styles from "./BoardCard.module.css";
import type { Card } from "../../types/card";
import { markCardDone, deleteCard } from "../../api/cards";

interface BoardCardProps {
  card: Card;
}

export function BoardCard({ card }: BoardCardProps) {
  const queryClient = useQueryClient();

  const markDoneMutation = useMutation({
    mutationFn: () => markCardDone(card.id, !card.isDone),
    onSuccess: (updatedCard) => {
      queryClient.setQueryData<Card[]>(["cards"], (oldCards) => {
        if (!oldCards) return oldCards;
        return oldCards.map((c) => (c.id === updatedCard.id ? updatedCard : c));
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteCard(card.id),
    onSuccess: () => {
      queryClient.setQueryData<Card[]>(["cards"], (oldCards) => {
        if (!oldCards) return oldCards;
        return oldCards.filter((c) => c.id !== card.id);
      });
    },
  });

  return (
    <div className={`${styles.card} ${card.isDone ? styles.done : ""}`}>
      <input
        type="checkbox"
        checked={card.isDone}
        onChange={() => markDoneMutation.mutate()}
        className={styles.checkbox}
        aria-label="Отметить как выполненную"
      />

      <span className={styles.title}>{card.title}</span>

      <button
        className={styles.deleteBtn}
        onClick={() => deleteMutation.mutate()}
        aria-label="Удалить карточку"
      >
        ✕
      </button>
    </div>
  );
}