export interface Card {
  id: string;       // уникальный идентификатор (uuid с сервера)
  title: string;    // заголовок карточки
  isDone: boolean;  // выполнена ли карточка (KAN-4)
}