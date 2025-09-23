import { getProjectsData } from "../helper/get-projects-data";
import { getAllTodos } from "../todo/get-all-todos";

const projects = getProjectsData();
function getAllProjects(){
    const todos = getAllTodos();
    projects.forEach((project)=>{
        project.todos = [];
        todos.forEach((todo)=>{
            if(project.id === todo.projectId){
                project.todos.push(todo);
            }
        });
    });
    
    return projects;
}

export { getAllProjects };