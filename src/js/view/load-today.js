import { getTodayTodos } from "../todo/get-today-todos";
import { changeTodoStatus } from "../todo/change-todo-status";

function loadToday(){
    const h2 = document.querySelector('.main-content h2');
    h2.textContent = 'Today';

    const content = document.querySelector('.main-content .content');
    content.textContent = '';
    let todosCount = 0;
    const todayTodos = getTodayTodos();
    todayTodos.forEach((item)=>{
        let project = document.createElement('div');
        project.classList.add('project');

        let h3 = document.createElement('h3');
        h3.textContent = item.project.name;
        project.appendChild(h3);

        let todos = document.createElement('div');
        todos.classList.add('project-todos');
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

            todoContainer.appendChild(btn);
            todos.appendChild(todoContainer);
        });
        project.appendChild(todos);
        content.appendChild(project);
    });

    document.querySelector('.todos-count').textContent  = todosCount;
}

export {loadToday};
