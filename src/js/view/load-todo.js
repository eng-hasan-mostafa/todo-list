import { getTodo } from "../todo/get-todo";
import { getProject } from "../project/get-project";
import { deleteTodo } from "../todo/delete-todo"; 
import iconUrl from "../../assets/images/checkbox-marked-circle-auto-outline.svg";
import { refresh } from "../helper/refresh";
import { editTodo } from "./edit-todo";
import { format } from "date-fns";

function loadTodo(id){
    const todo = getTodo(id);
    const mainContainer = document.querySelector('.main-content');
    mainContainer.textContent = '';
    const todoContainer = document.createElement('div');
    todoContainer.classList.add('todo');
    const todoTitle = document.createElement('div');
    todoTitle.classList.add('todo-title');

    const img = document.createElement('img');
    img.src = iconUrl;
    todoTitle.appendChild(img);
    const h2 = document.createElement('h2');
    h2.textContent = todo.title;
    todoTitle.appendChild(h2);
    todoContainer.appendChild(todoTitle);

    const todoDescription = document.createElement('p');
    todoDescription.classList.add('todo-description');
    todoDescription.textContent = todo.description;
    todoContainer.appendChild(todoDescription);
    mainContainer.appendChild(todoContainer);

    const todoContent = document.createElement('div');
    todoContent.classList.add('todo-content');
    const ul = document.createElement('ul');

    let li = document.createElement('li');
    let infoSpan = document.createElement('span');
    infoSpan.classList.add('info');
    infoSpan.textContent = 'Due date';
    let span = document.createElement('span');
    span.textContent = format(todo.dueDate, 'dd/MM/yyyy');
    li.appendChild(infoSpan);
    li.appendChild(span);
    ul.appendChild(li);

    li = document.createElement('li');
    infoSpan = document.createElement('span');
    infoSpan.classList.add('info');
    infoSpan.textContent = 'Priority';
    span = document.createElement('span');
    span.textContent = todo.priority;
    li.appendChild(infoSpan);
    li.appendChild(span);
    ul.appendChild(li);

    li = document.createElement('li');
    infoSpan = document.createElement('span');
    infoSpan.classList.add('info');
    infoSpan.textContent = 'Project';
    span = document.createElement('span');
    span.textContent = getProject(todo.projectId).name;
    li.appendChild(infoSpan);
    li.appendChild(span);
    ul.appendChild(li);
    
    li = document.createElement('li');
    infoSpan = document.createElement('span');
    infoSpan.classList.add('info');
    infoSpan.textContent = 'Status';
    span = document.createElement('span');
    span.textContent = todo.status;
    li.appendChild(infoSpan);
    li.appendChild(span);
    ul.appendChild(li);
    
    li = document.createElement('li');
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-todo-btn');
    deleteBtn.textContent = 'Delete'
    deleteBtn.addEventListener('click',()=>{
        deleteTodo(todo.id);
        refresh();
    });
    li.appendChild(deleteBtn);

    const editBtn = document.createElement('button');
    editBtn.classList.add('edit-todo-btn');
    editBtn.textContent = 'Edit'
    editBtn.addEventListener('click',()=>{
        const dialog = document.querySelector('.edit-todo-dialog');
        const priorityOptions = document.querySelectorAll('.edit-todo-dialog option');
        priorityOptions.forEach((option)=>{
            if(option.value === todo.priority){
                option.selected = true;
            }
        })
        dialog.showModal();
        editTodo(todo.id);
    });
    li.appendChild(editBtn);
    ul.appendChild(li);

    todoContent.appendChild(ul);
    mainContainer.appendChild(todoContent);
}

export {loadTodo};