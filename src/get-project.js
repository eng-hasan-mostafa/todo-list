import { getAllProjects } from "./get-all-projects";

function getProject(id){
    const projects = getAllProjects();
    let result = projects.filter((project)=>{
        return (project.id === id);
    });

    return result[0];
}

export {getProject};