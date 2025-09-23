import { saveData } from "../helper/save-data";
import { getAllTodos } from "./get-all-todos";

function deleteTodo(id){
    const todos  = getAllTodos();
    todos.forEach((todo, index)=>{
        if(todo.id === id){
            todos.splice(index, 1);
        }
    });
    //save to storage
    saveData('todos', todos);
    return null;
}

export {deleteTodo};