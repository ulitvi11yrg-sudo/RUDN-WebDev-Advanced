/* App.tsx — корневой компонент приложения
   Здесь вся структура страницы: шапка, форма, колонка с карточками.
   
   Изменения:
   - Карточки больше не захардкожены — приходят с сервера через useQuery
   - TanStack Query сам кэширует данные и обновляет их при изменениях
   - Ключ
кэша ["cards"] — по нему мутации обновляют данные */

import { useQuery } from "@tanstack/react-query";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import { getCards } from "./api/cards";

function App() {
  // useQuery — хук TanStack Query для получения данных
  // queryKey: ["cards"] — уникальный ключ кэша
  // queryFn: getCards — функция, которая делает запрос на сервер
  const { data: cards = [], isLoading, error } = useQuery({
    queryKey: ["cards"],
    queryFn: getCards,
  });

  // Пока данные грузятся — показываем загрузку
  if (isLoading) {
    return (
      <div className={styles.app}>
        <BoardHeader />
        <main className={styles.board}>
          <p>Загрузка карточек...</p>
        </main>
      </div>
    );
  }

  // Если ошибка — показываем сообщение
  if (error) {
    return (
      <div className={styles.app}>
        <BoardHeader />
        <main className={styles.board}>
          <p style={{ color: "var(--danger)" }}>
            Не удалось загрузить карточки: {error.message}
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          <BoardColumn cards={cards} />
        </div>
      </main>
    </div>
  );
}

export default App;