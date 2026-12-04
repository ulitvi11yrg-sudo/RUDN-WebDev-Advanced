import { BoardCard } from "../BoardCard/BoardCard"; /*импортирую нашу карточку-кирпичик */
import type { Card } from "../../types/card"; /*импортирую тип чтобы TypeScript знал как выглядит карточкв */
import styles from "./BoardColumn.module.css"; /*подключаю стили для колонки */

/* Описываю какие данные  прилетают в колонку */
type BoardColumnProps = {
  cards: Card[]; /*массив карточек которые нужно отрисовать */
  onDelete: (id: string) => void; /*функция удаления. Она принимает id  и ничего не возвращает */
};

export function BoardColumn({ cards, onDelete }: BoardColumnProps) { /* вытаскиваю cards и onDelete из props */
  return (
    <div className={styles.column}> {/*главный контейнер колонки берет стили из модуля */}
      


      {/* иду по массиву карточек через map. Для каждой card создаю компонент BoardCard */}
      {cards.map((card) => (
        <BoardCard 
          key={card.id} /*key нужен Reactу чтобы знать какую карточку удалили / обновили*/
          card={card} /*передаю саму карточку внутрь компонента */
          onDelete={onDelete} /*прокидываем функцию удаления дальше чтобы кнопка внутри карточки могла ее вызвать */
        />
      ))}
    </div>
  );
}