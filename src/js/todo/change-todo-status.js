import { getTodo } from "./get-todo";
import { getAllTodos } from "./get-all-todos";
import { saveData } from "../helper/save-data";

function changeTodoStatus(id, status){
    const todo = getTodo(id);
    todo.status = status;
    //save to storage
    const todos = getAllTodos();
    saveData('todos', todos);
    return todo;
}

export {changeTodoStatus};