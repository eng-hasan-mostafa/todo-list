import {createProject, projects} from "./create-project";
import {createTodo, todos} from "./create-todo";
import { changeTodoPriority } from "./change-todo-priority";
import { changeTodoStatus } from "./change-todo-status";

createProject('default');
console.log(projects);