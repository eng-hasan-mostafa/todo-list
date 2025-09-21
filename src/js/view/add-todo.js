import { refresh } from "../helper/refresh";
import { createTodo } from "../todo/create-todo";

const dialog = document.querySelector('.add-todo-dialog');
const showBtn = document.querySelector('.add-todo-btn');
showBtn.addEventListener('click', (e)=>{
    dialog.showModal()
});

const closeBtn = document.querySelector('.add-todo-dialog .close-btn');
closeBtn.addEventListener('click', (e)=>{
    dialog.close();
});

const addBtn = document.querySelector('.add-todo-dialog .submit-btn');
addBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    const titleInput = document.querySelector("input[name='title']");
    const descriptionInput = document.querySelector("textarea[name='description']");
    const dueDateInput = document.querySelector("input[name='dueDate']");
    const priorityInput = document.querySelector("select[name='priority']");
    const projectInput = document.querySelector("select[name='project']");
    createTodo(titleInput.value, descriptionInput.value, dueDateInput.value,
               priorityInput.value, projectInput.value);
    dialog.close();
    refresh();
});