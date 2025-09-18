import {todos} from "./create-todo";

function deleteTodo(id){
    todos.forEach((todo, index)=>{
        if(todo.id === id){
            todos.splice(index, 1);
            return null;
        }
    });
}

export {deleteTodo};