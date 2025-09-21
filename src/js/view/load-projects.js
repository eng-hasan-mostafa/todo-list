import { getAllProjects } from "../project/get-all-projects";
import { loadProject } from "./load-project";

function loadProjects(){
    const projects = getAllProjects();
    const sidebarProjectsList = document.querySelector('.projects-list');
    const projectsSelectList = document.querySelector(".add-todo-dialog select[name='project']");
    
    sidebarProjectsList.textContent = "";
    projectsSelectList.textContent = "";
    projects.forEach((project, index)=>{
        let li = document.createElement('li');
        li.classList.add('project');

        let projectBtn = document.createElement('button');
        projectBtn.classList.add('project-btn');
        projectBtn.dataset.id = project.id;

        let span = document.createElement('span');
        span.textContent = '#';
        projectBtn.appendChild(span);
        projectBtn.textContent += ' ' + project.name;
        projectBtn.addEventListener('click', ()=>{
            loadProject(project.id);
        });
        li.appendChild(projectBtn);
        sidebarProjectsList.appendChild(li);

        let option = document.createElement('option');
        option.value = project.id;
        option.textContent = project.name;
        (index === 0 ? option.selected= true :'');
        projectsSelectList.appendChild(option);
    });
}

export {loadProjects};