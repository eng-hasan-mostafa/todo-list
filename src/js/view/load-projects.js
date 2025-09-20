import { getAllProjects } from "../project/get-all-projects";

function loadProjects(){
    const projects = getAllProjects();
    const projectsList = document.querySelector('.projects-list');
    projectsList.textContent = "";
    projects.forEach((project)=>{
        let projectContainer = document.createElement('li');
        projectContainer.classList.add('project');
        
        let projectBtn = document.createElement('button');
        projectBtn.classList.add('project-btn');
        projectBtn.dataset.id = project.id;

        let span = document.createElement('span');
        span.textContent = '#';
        projectBtn.appendChild(span);
        projectBtn.textContent += ' ' + project.name;
        projectContainer.appendChild(projectBtn);

        projectsList.appendChild(projectContainer);
    });
}

export {loadProjects};