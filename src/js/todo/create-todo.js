import { Todo } from "./todo";
import { getAllProjects } from "../project/get-all-projects";
import { getAllTodos } from "./get-all-todos";


function createTodo(title, description, dueDate, priority, project_id = null, status = 'todo'){
    const todos = getAllTodos();
    if(project_id === null){
        project_id = getAllProjects()[0].id;
    }
    const todo = new Todo(title, description, dueDate, priority, status, project_id);
    todos.push(todo);
    
    return todo;
}

export {createTodo};