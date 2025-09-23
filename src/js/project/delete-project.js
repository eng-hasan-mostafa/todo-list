import { saveData } from "../helper/save-data";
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
    
    //save to storage
    saveData('projects', projects);
    return null;
}

export {deleteProject};