import { getProject } from "../project/get-project";
import { changeTodoStatus } from "../todo/change-todo-status";
import iconUrl from "../../assets/images/checkbox-marked-circle-auto-outline.svg";
import { loadTodo } from "./load-todo";
import { deleteProject } from "../project/delete-project";
import { refresh } from "../helper/refresh";

function loadProject(id){
    const project = getProject(id);
    const mainContainer = document.querySelector('.main-content');
    mainContainer.textContent = '';
    const header = document.createElement('header');
    const h2 = document.createElement('h2');
    h2.textContent = project.name;
    header.appendChild(h2);
    mainContainer.appendChild(header);

    const content = document.createElement('div');
    content.classList.add('content');
    let todosCount = 0;
    project.todos.forEach((todo)=>{

        todosCount++;
        let todoContainer = document.createElement('div');
        todoContainer.classList.add('todo');
        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.addEventListener('click', ()=>{
            if(checkbox.checked) {
                changeTodoStatus(todo.id, 'completed');
            }else{
                changeTodoStatus(todo.id, 'todo');
            }
        });
        if(todo.status === 'completed'){
            checkbox.checked = true;
            checkbox.disabled = true;
        }
        todoContainer.appendChild(checkbox);

        let btn = document.createElement('button');
        let todoTitle = document.createElement('p');
        todoTitle.textContent = todo.title;
        let todoPriority = document.createElement('p');
        todoPriority.textContent = todo.priority;
        btn.appendChild(todoTitle);
        btn.appendChild(todoPriority);
        btn.addEventListener('click', ()=>{
            loadTodo(todo.id);
        });
        todoContainer.appendChild(btn);
        content.appendChild(todoContainer);
    });
    mainContainer.appendChild(content);

    const div = document.createElement('div');
    div.classList.add('todo-counter');
    const img = document.createElement('img');
    img.src = iconUrl;
    div.appendChild(img);

    const p = document.createElement('p');
    const span = document.createElement('span');
    span.classList.add('.todos-count');
    span.textContent  = todosCount;
    p.appendChild(span);
    p.textContent += ' todos';
    div.appendChild(p);
    header.appendChild(div);

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-project-btn');
    deleteBtn.textContent = 'Delete project';
    deleteBtn.addEventListener('click', ()=>{
        deleteProject(project.id);
        refresh();
    });
    header.appendChild(deleteBtn);
}

export {loadProject};
