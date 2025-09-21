import {getAllProjects} from "../project/get-all-projects";

function getCompletedTodos() {
    const projects = getAllProjects();
    const projectsWithCompletedTodos = [];

    projects.forEach((project)=>{
        let item = {};
        item.project = project;
        item.todos = [];
        let hasCompletedTodo = false;

        project.todos.forEach((todo)=>{
            if(todo.status === 'completed') {
                item.todos.push(todo);
                hasCompletedTodo = true;
            }
        });

        if(hasCompletedTodo) {
            projectsWithCompletedTodos.push(item);
        } 
    });

    return projectsWithCompletedTodos;
}

export {getCompletedTodos};