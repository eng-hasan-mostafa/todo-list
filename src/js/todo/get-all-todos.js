import { getTodosData } from "../helper/get-todos-data";

const todos = getTodosData();
function getAllTodos(){
    return todos;
}

export {getAllTodos};