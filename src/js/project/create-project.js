import { Project } from "./project";
import { getAllProjects } from "./get-all-projects";

function createProject(name){
    const projects = getAllProjects();
    const project = new Project(name);
    project.todos = [];
    projects.push(project);
    
    return project;
}

export {createProject};