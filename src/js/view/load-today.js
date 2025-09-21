import { getTodayTodos } from "../todo/get-today-todos";
import { loadTodos } from "./load-todos";

function loadToday(){
    const h2 = document.querySelector('.main-content h2');
    h2.textContent = 'Today';
    const todayTodos = getTodayTodos();

    loadTodos(todayTodos);
}

export {loadToday};
