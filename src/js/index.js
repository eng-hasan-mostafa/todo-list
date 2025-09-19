import { createProject } from "./project/create-project";
import { getAllProjects } from "./project/get-all-projects";
import "../css/reset.css";
import "../css/style.css";

createProject('default');
const projects = getAllProjects();
console.log(projects);