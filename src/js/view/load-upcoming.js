import { getUpcomingTodos } from "../todo/get-upcoming-todos";
import { loadTodos } from "./load-todos";

function loadUpcoming(){
    const h2 = document.querySelector('.main-content h2');
    h2.textContent = 'Upcoming';
    const upcomingTodos = getUpcomingTodos();
    loadTodos(upcomingTodos);
}

export {loadUpcoming};
