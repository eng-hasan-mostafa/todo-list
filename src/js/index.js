import "../css/reset.css";
import "../css/style.css";
import { createProject } from "./project/create-project";
import { getAllProjects } from "./project/get-all-projects";
import { loadProjects } from "./view/load-projects";
import { getAllTodos } from "./todo/get-all-todos";
import { loadToday } from "./view/load-today";
import "./view/add-project";
import "./view/add-todo";

createProject('Main');
const projects = getAllProjects();
console.log(projects);

loadProjects();
loadToday();