import { getTodo } from "./get-todo";

function changeTodoStatus(id, status){
    const todo = getTodo(id);
    todo.status = status;
    return todo;
}

export {changeTodoStatus};