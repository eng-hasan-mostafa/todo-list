import { createProject } from "./project/create-project";
import { getAllProjects } from "./project/get-all-projects";

createProject('default');
const projects = getAllProjects();
console.log(projects);