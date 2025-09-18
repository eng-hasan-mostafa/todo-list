import { getAllTodos } from "./get-all-todos";

function deleteTodo(id){
    const todos  = getAllTodos();
    todos.forEach((todo, index)=>{
        if(todo.id === id){
            todos.splice(index, 1);
        }
    });
    
    return null;
}

export {deleteTodo};