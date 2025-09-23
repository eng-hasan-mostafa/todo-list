import { getTodo } from "./get-todo";
import { getAllTodos } from "./get-all-todos";
import { saveData } from "../helper/save-data";

function changeTodoPriority(id, priority){
    const todo = getTodo(id);
    todo.priority = priority;
    //save to storage
    const todos = getAllTodos();
    saveData('todos', todos);
    return todo;
}

export {changeTodoPriority};