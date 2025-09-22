import { refresh } from "../helper/refresh";
import { changeTodoPriority } from "../todo/change-todo-priority";

function editTodo(id) {
    const dialog = document.querySelector('.edit-todo-dialog');
    const closeBtn = document.querySelector('.edit-todo-dialog .close-btn');
    closeBtn.addEventListener('click', (e)=>{
        dialog.close();
    });
    
    const editBtn = document.querySelector('.edit-todo-dialog .submit-btn');
    editBtn.addEventListener('click', (e)=>{
        e.preventDefault();
        const priorityInput = document.querySelector(".edit-todo-dialog select[name='priority']");
        changeTodoPriority(id, priorityInput.value);
        dialog.close();
        refresh();
    });
}

export {editTodo};