import {getAllProjects} from "../project/get-all-projects";

function getTodayTodos() {
    const todayDate = new Date().toISOString().slice(0, 10);
    const projects = getAllProjects();
    const projectsWithTodayTodos = [];

    projects.forEach((project)=>{
        let item = {};
        item.project = project;
        item.todos = [];
        let hasTodoToday = false;

        project.todos.forEach((todo)=>{
            if(todo.dueDate === todayDate && todo.status === 'todo') {
                item.todos.push(todo);
                hasTodoToday = true;
            }
        });

        if(hasTodoToday) {
            projectsWithTodayTodos.push(item);
        } 
    });

    return projectsWithTodayTodos;
}

export {getTodayTodos};