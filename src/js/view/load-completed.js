import { getCompletedTodos } from "../todo/get-completed-todos";
import { loadTodos } from "./load-todos";

function loadCompleted(){
    const mainContainer = document.querySelector('.main-content');
    mainContainer.textContent = '';
    const header = document.createElement('header');
    const h2 = document.createElement('h2');
    h2.textContent = 'Completed';
    header.appendChild(h2);
    mainContainer.appendChild(header);
    
    const completedTodos = getCompletedTodos();
    loadTodos(completedTodos);
    const checkboxes = document.querySelectorAll(".main-content input[type='checkbox']");
    checkboxes.forEach((checkbox)=>{
        checkbox.checked = true;
        checkbox.disabled = true;
    })
}

export {loadCompleted};
