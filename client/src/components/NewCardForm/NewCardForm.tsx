/* NewCardForm.tsx — форма добавления новой карточки
   Поле ввода + кнопка "Добавить".
   
   При отправке:
   1. Проверяем, что title не пустой (клиентская защита)
   2. Вызываем мутацию createCard
   3. После успеха — добавляем карточку в кэш Query и очищаем поле */

import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import styles from "./NewCardForm.module.css";
import type { Card } from "../../types/card";
import { createCard } from "../../api/cards";

export function NewCardForm() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();

  // Мутация для создания карточки
  const createMutation = useMutation({
    mutationFn: () => createCard(title),
    onSuccess: (newCard) => {
      // Добавляем новую карточку в кэш Query
      queryClient.setQueryData<Card[]>(["cards"], (oldCards) => {
        if (!oldCards) return [newCard];
        return [...oldCards, newCard];
      });
      // Очищаем поле ввода
      setTitle("");
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Клиентская проверка на пустой title
    // (серверная проверка тоже есть — defense in depth)
    if (title.trim() === "") return;
    createMutation.mutate();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="Новая карточка..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        type="submit"
        className={styles.button}
        disabled={title.trim() === ""}
      >
        Добавить
      </button>
    </form>
  );
}