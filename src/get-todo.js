import {todos} from "./create-todo";

function getTodo(id){
    todos.forEach((todo)=>{
        if(todo.id == id) return todo;
    });
}

export {getTodo};