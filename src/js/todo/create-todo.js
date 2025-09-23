import { Todo } from "./todo";
import { getAllProjects } from "../project/get-all-projects";
import { getAllTodos } from "./get-all-todos";
import { saveData } from "../helper/save-data";


function createTodo(title, description, dueDate, priority, project_id = null, status = 'todo'){
    const todos = getAllTodos();
    if(project_id === null){
        project_id = getAllProjects()[0].id;
    }
    const todo = new Todo(title, description, dueDate, priority, status, project_id);
    todos.push(todo);
    //save to storage
    saveData('todos', todos);
    return todo;
}

export {createTodo};