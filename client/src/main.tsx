/* main это соединение app и библиотек чтоб мой весь кодичек работал, способ его запуска*/
import { StrictMode } from "react"; /*проверяет код на потенциальные проблемы */
import { createRoot } from "react-dom/client";/*создаёт корень, в который React будет рендерить приложение */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; /* это все (вроде) библиотеки*/
import "./index.css"; 
import App from "./App.tsx"; /* в нем вся структура страницы!*/

const queryClient = new QueryClient();/*он для хранения данных, работает с запросами */

createRoot(document.getElementById("root")!).render(  
  /*то самое соединение react приложения и html. Браузер берет файл index.html и ищет в нем тег с id="root". 
  ! - он там точно есть. 
  
  createroot-"Возьми эту пустую коробку (div с id="root"), и сделай из неё свой корень (Root)". 
  
  render - создаёт элементы страницы из нашего JSX и вставляет их в корень. */
  
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
