import { changeTodoStatus } from "../todo/change-todo-status";
import iconUrl from "../../assets/images/checkbox-marked-circle-auto-outline.svg";
import { loadTodo } from "./load-todo";

function loadTodos(todos){

    const mainContainer = document.querySelector('.main-content');
    const content = document.createElement('div');
    content.classList.add('content');
    let todosCount = 0;
    todos.forEach((item)=>{
        let project = document.createElement('div');
        project.classList.add('project');

        let h3 = document.createElement('h3');
        h3.textContent = item.project.name;
        project.appendChild(h3);

        let todosList = document.createElement('div');
        todosList.classList.add('project-todos');
        item.todos.forEach((todo)=>{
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
            todosList.appendChild(todoContainer);
        });
        project.appendChild(todosList);
        content.appendChild(project);
    });
    mainContainer.appendChild(content);

    
    const header = document.querySelector('.main-content header');
    const div = document.createElement('div');
    div.classList.add('todo-counter');
    const img = document.createElement('img');
    img.src = iconUrl;
    div.appendChild(img);

    const p = document.createElement('p');
    const span = document.createElement('span');
    span.classList.add('todos-count');
    span.textContent = todosCount;
    p.appendChild(span);
    p.textContent += ' todos';
    div.appendChild(p);
    header.appendChild(div);
}

export {loadTodos};