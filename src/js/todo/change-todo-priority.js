import { getTodo } from "./get-todo";

function changeTodoPriority(id, priority){
    const todo = getTodo(id);
    todo.priority = priority;
    return todo;
}

export {changeTodoPriority};