import { isFuture } from "date-fns";
import {getAllProjects} from "../project/get-all-projects";

function getUpcomingTodos() {
    const projects = getAllProjects();
    const projectsWithUpcomingTodos = [];

    projects.forEach((project)=>{
        let item = {};
        item.project = project;
        item.todos = [];
        let hasUpcomingTodo = false;

        project.todos.forEach((todo)=>{
            if(isFuture(todo.dueDate) && todo.status === 'todo') {
                item.todos.push(todo);
                hasUpcomingTodo = true;
            }
        });

        if(hasUpcomingTodo) {
            projectsWithUpcomingTodos.push(item);
        } 
    });

    return projectsWithUpcomingTodos;
}

export {getUpcomingTodos};