import { getAllProjects } from "./get-all-projects";

function deleteProject(id){
    const projects  = getAllProjects();
    projects.forEach((project, index)=>{
        if(project.id === id){
            projects.splice(index, 1);
        }
    });
    
    return null;
}

export {deleteProject};