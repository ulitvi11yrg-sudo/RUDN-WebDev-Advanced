import type { Card } from "../types/card";

const API_BASE = "/api/cards";

// Получить все карточки
export async function getCards(): Promise<Card[]> {
  const response = await fetch(API_BASE);
  if (!response.ok) {
    throw new Error("Не удалось получить карточки");
  }
  return response.json();
}

// Создать новую карточку
export async function createCard(title: string): Promise<Card> {
  const response = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) {
    throw new Error("Не удалось создать карточку");
  }
  return response.json();
}

// Удалить карточку по id
export async function deleteCard(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Не удалось удалить карточку");
  }
}

// Отметить карточку выполненной / снять отметку (KAN-4)
// Используем PATCH — меняем одно поле isDone, а не всю карточку
export async function markCardDone(id: string, isDone: boolean): Promise<Card> {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isDone }),
  });
  if (!response.ok) {
    throw new Error("Не удалось обновить карточку");
  }
  return response.json();
}