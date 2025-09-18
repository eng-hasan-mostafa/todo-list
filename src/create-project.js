import {Project} from "./project.js";
import { getAllProjects } from "./get-all-projects.js";

function createProject(name){
    const projects = getAllProjects();
    const project = new Project(name);
    project.todos = [];
    projects.push(project);
    
    return project;
}

export {createProject};