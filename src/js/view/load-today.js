import { getTodayTodos } from "../todo/get-today-todos";
import { loadTodos } from "./load-todos";

function loadToday(){
    const mainContainer = document.querySelector('.main-content');
    mainContainer.textContent = '';
    const header = document.createElement('header');
    const h2 = document.createElement('h2');
    h2.textContent = 'Today';
    header.appendChild(h2);
    mainContainer.appendChild(header);
    
    const todayTodos = getTodayTodos();
    loadTodos(todayTodos);
}

export {loadToday};
