import { deleteTodo } from "../todo/delete-todo";
import { getAllProjects } from "./get-all-projects";
import { getProject } from "./get-project";

function deleteProject(id){
    const projects  = getAllProjects();
    const project = getProject(id);
    project.todos.forEach((todo)=>{
        deleteTodo(todo.id);
    });
    projects.forEach((project, index)=>{
        if(project.id === id){
            projects.splice(index, 1);
        }
    });
    
    return null;
}

export {deleteProject};