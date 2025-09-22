import { getTodo } from "../todo/get-todo";
import { getProject } from "../project/get-project";
import { deleteTodo } from "../todo/delete-todo"; 
import iconUrl from "../../assets/images/checkbox-marked-circle-auto-outline.svg";
import { refresh } from "../helper/refresh";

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
    span.textContent = todo.dueDate;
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
    infoSpan.textContent = 'Project';
    span = document.createElement('span');
    span.textContent = todo.status;
    li.appendChild(infoSpan);
    li.appendChild(span);
    ul.appendChild(li);
    
    li = document.createElement('li');
    const btn = document.createElement('button');
    btn.classList.add('delete-todo-btn');
    btn.textContent = 'Delete todo'
    btn.addEventListener('click',()=>{
        deleteTodo(todo.id);
        refresh();
    });
    li.appendChild(btn);
    ul.appendChild(li);

    todoContent.appendChild(ul);
    mainContainer.appendChild(todoContent);
}

export {loadTodo};