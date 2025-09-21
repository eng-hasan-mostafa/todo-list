import { getUpcomingTodos } from "../todo/get-upcoming-todos";
import { loadTodos } from "./load-todos";

function loadUpcoming(){
    const mainContainer = document.querySelector('.main-content');
    mainContainer.textContent = '';
    const header = document.createElement('header');
    const h2 = document.createElement('h2');
    h2.textContent = 'Upcoming';
    header.appendChild(h2);
    mainContainer.appendChild(header);

    const upcomingTodos = getUpcomingTodos();
    loadTodos(upcomingTodos);
}

export {loadUpcoming};
