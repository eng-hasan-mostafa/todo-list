import { changeTodoStatus } from "../todo/change-todo-status";

function loadTodos(todos){

    const content = document.querySelector('.main-content .content');
    content.textContent = '';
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

            todoContainer.appendChild(btn);
            todosList.appendChild(todoContainer);
        });
        project.appendChild(todosList);
        content.appendChild(project);
    });
    document.querySelector('.todos-count').textContent  = todosCount;
}

export {loadTodos};