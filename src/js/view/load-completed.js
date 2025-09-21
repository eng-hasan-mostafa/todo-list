import { getCompletedTodos } from "../todo/get-completed-todos";
import { loadTodos } from "./load-todos";

function loadCompleted(){
    const h2 = document.querySelector('.main-content h2');
    h2.textContent = 'Completed';
    const completedTodos = getCompletedTodos();
    loadTodos(completedTodos);
    const checkboxes = document.querySelectorAll(".main-content input[type='checkbox']");
    checkboxes.forEach((checkbox)=>{
        checkbox.checked = true;
        checkbox.disabled = true;
    })
}

export {loadCompleted};
