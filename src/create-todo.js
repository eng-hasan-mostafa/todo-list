import {Todo} from "./todo.js";
import { getAllProjects } from "./get-all-projects.js";
import { getAllTodos } from "./get-all-todos.js";


function createTodo(title, description, dueDate, priority, status, project_id = null){
    const todos = getAllTodos();
    if(project_id === null){
        project_id = getAllProjects()[0].id;
    }
    const todo = new Todo(title, description, dueDate, priority, status, project_id);
    todos.push(todo);
    
    return todo;
}

export {createTodo};