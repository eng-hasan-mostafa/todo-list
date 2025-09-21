import "../css/reset.css";
import "../css/style.css";
import { createProject } from "./project/create-project";
import { getAllProjects } from "./project/get-all-projects";
import { loadProjects } from "./view/load-projects";
import { getAllTodos } from "./todo/get-all-todos";
import { loadToday } from "./view/load-today";
import { createTodo } from "./todo/create-todo";
import "./view/add-project";
import "./view/add-todo";

createProject('Main');
createProject('Work');
const projects = getAllProjects();
console.log(projects);
console.log(getAllTodos());
// testing 
createTodo('test', 'test test', '2025-09-19', 'high');
createTodo('test', 'test test', '2025-09-21', 'high');
createTodo('test', 'test test', '2025-09-22', 'high');
createTodo('test2', 'test2 test2', '2025-09-15', 'high', projects[1].id);
createTodo('test2', 'test2 test2', '2025-09-21', 'high', projects[1].id);
createTodo('test2', 'test2 test2', '2025-09-25', 'high', projects[1].id);
loadProjects();
loadToday();