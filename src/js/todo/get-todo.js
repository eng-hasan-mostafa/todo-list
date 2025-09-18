import { getAllTodos } from "./get-all-todos";

function getTodo(id){
    const todos = getAllTodos();
    let result = todos.filter((todo)=>{
        return (todo.id === id);
    });

    return result[0];
}

export {getTodo};