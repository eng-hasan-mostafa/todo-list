import { getProject } from "../project/get-project";
import { changeTodoStatus } from "../todo/change-todo-status";

function loadProject(id){
    const project = getProject(id);
    const h2 = document.querySelector('.main-content h2');
    h2.textContent = project.name;

    const content = document.querySelector('.main-content .content');
    content.textContent = '';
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

        todoContainer.appendChild(btn);
        content.appendChild(todoContainer);
    });
    document.querySelector('.todos-count').textContent  = todosCount;
}

export {loadProject};
