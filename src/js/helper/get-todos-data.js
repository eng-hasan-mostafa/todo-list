import { Todo } from "../todo/todo";

function getTodosData(){
    const todos = [];
    const jsonData = localStorage.getItem('todos');
    const data = JSON.parse(jsonData);
    if(data){
        data.forEach((item) => {
            const todo = new Todo(item.title, item.description, item.dueDate,
                                  item.priority, item.status, item.projectId);
            todo.id = item.id;
            todos.push(todo);
        });
    }
    return todos;
}

export {getTodosData};