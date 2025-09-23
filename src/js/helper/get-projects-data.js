import { Project } from "../project/project";

function getProjectsData(){
    const projects = [];
    const jsonData = localStorage.getItem('projects');
    const data = JSON.parse(jsonData);
    if(data){
        data.forEach((item) => {
            const project = new Project(item.name);
            project.id = item.id;
            projects.push(project);
        });
    }
    return projects;
}

export {getProjectsData};