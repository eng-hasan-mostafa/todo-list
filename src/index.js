import { createProject } from "./create-project";
import { getAllProjects } from "./get-all-projects";

createProject('default');
const projects = getAllProjects();
console.log(projects);