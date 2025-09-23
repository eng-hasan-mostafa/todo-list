import { Project } from "./project";
import { getAllProjects } from "./get-all-projects";
import { saveData } from "../helper/save-data";

function createProject(name){
    const projects = getAllProjects();
    const project = new Project(name);
    project.todos = [];
    projects.push(project);
    
    //save to storage
    saveData('projects', projects);
    return project;
}

export {createProject};