import { createProject } from "./project/create-project";
import { getAllProjects } from "./project/get-all-projects";
import { loadProjects } from "./view/load-projects";
import "./view/add-project";
import "../css/reset.css";
import "../css/style.css";

createProject('Main');
const projects = getAllProjects();
console.log(projects);

loadProjects();