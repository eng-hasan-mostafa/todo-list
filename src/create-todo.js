import {Todo} from "./todo.js";
import { projects } from "./create-project.js";

const todos = [];

function createTodo(title, description, dueDate, priority, status, project_id = projects[0].id){
    const todo = new Todo(title, description, dueDate, priority, status, project_id);
    todos.push(todo);
    
    return todo;
}

export {createTodo, todos};