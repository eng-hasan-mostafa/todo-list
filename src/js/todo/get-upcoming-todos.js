import {getAllProjects} from "../project/get-all-projects";

function getUpcomingTodos() {
    const todayDate = new Date();
    const projects = getAllProjects();
    const projectsWithUpcomingTodos = [];

    projects.forEach((project)=>{
        let item = {};
        item.project = project;
        item.todos = [];
        let hasUpcomingTodo = false;

        project.todos.forEach((todo)=>{
            if(new Date(todo.dueDate) > todayDate && todo.status === 'todo') {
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