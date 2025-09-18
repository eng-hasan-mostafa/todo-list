import {Todo} from "./todo.js";
import { projects } from "./create-project.js";
import { getAllTodos } from "./get-all-todos.js";


function createTodo(title, description, dueDate, priority, status, project_id = projects[0].id){
    const todos = getAllTodos();
    const todo = new Todo(title, description, dueDate, priority, status, project_id);
    todos.push(todo);
    
    return todo;
}

export {createTodo};