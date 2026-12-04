/* app это весь мой интерфейс, мой кодичек*/

import { useState } from "react"; /*подключаем useState, чтобы карточки могли меняться (удаляться) на экране */
import { useMutation } from "@tanstack/react-query"; /*берем хук из React Query, чтобы отправлять запросы на сервер и следить за их статусом */
import { BoardHeader } from "./components/BoardHeader/BoardHeader"; 
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm"; /*ну тут все ясно я добавляю свои "кирпичики" */
import styles from "./App.module.css";
import type { Card } from "./types/card"; 
import { deleteCard } from "./api/cards"; /*импортируем нашу новую функцию удаления из API */

/*выносим массив карточек в отдельную константу, чтобы передать его в useState как начальное значение */
const initialCards: Card[] = [ 
  { id: '1', title: 'Первая карточка', isDone: false },
  { id: '2', title: 'Вторая карточка', isDone: false },
  { id: '3', title: 'Третья карточка', isDone: false },
  { id: '4', title: 'Четвертая карточка', isDone: true }
];

function App() {
  /*теперь cards — это не просто массив, а состояние (state) setCards — функция, чтобы его менять */
  const [cards, setCards] = useState<Card[]>(initialCards);

  /*создаем мутацию (запрос на изменение данных) mutationFn — функция которую мы вызываем */
  const deleteMutation = useMutation({
    mutationFn: deleteCard, /*указываю, что будем удалять карточку через нашу API-функцию */
    onSuccess: () => {
      /*если сервер ответил ОК (удаление прошло успешно) могу что-то сделать. 
        Пока просто оставим место для логов, тк интерфейс мы обновляем сразу */
      console.log("Ура, карточка удалена на сервере!");
    },
    onError: (error) => {
      /*если сервер ответил ошибкой, мы покажем пользователю alert */
      alert("Ошибка при удалении: " + error.message);
    }
  });

  /*обработчик клика по кнопке удаления. Он принимает id карточки, которую хотим убрать */
  const handleDeleteCard = (id: string) => {
    /*спрашиваем у пользователя подтверждение. window.confirm возвращает true, если нажали ОК */
    if (window.confirm("Ты уверен, что хочешь удалить эту карточку?")) {
      
      /* 1. Оптимистичное обновление СРАЗУ убираем карточку с экрана, чтобы не ждать ответа сервера */
      setCards((prevCards) => 
        prevCards.filter((card) => card.id !== id) /*фильтр оставляет все карточки, КРОМЕ той, чей id мы передали */
      );
      
      /* 2. Отправляем запрос на сервер. mutate запускает deleteCard с нашим id */
      deleteMutation.mutate(id);
    }
  };

  return ( 
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {/*прокидываю наши карточки и функцию удаления внутрь колонки */
           /* BoardColumn передаст их дальше в BoardCard */}
          <BoardColumn cards={cards} onDelete={handleDeleteCard} />
        </div>
      </main>
    </div>
  );
}

export default App;