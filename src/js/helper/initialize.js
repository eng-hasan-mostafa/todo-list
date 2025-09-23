import "../view/add-project";
import "../view/add-todo";
import { getAllProjects } from "../project/get-all-projects";
import { createProject } from "../project/create-project"
import { loadProjects } from "../view/load-projects";
import { loadToday } from "../view/load-today";
import { loadCompleted } from "../view/load-completed";
import { loadUpcoming } from "../view/load-upcoming";

const completedBtn = document.querySelector('.completed-btn');
completedBtn.addEventListener('click', ()=>{
    loadCompleted();
});

const todayBtn = document.querySelector('.today-btn');
todayBtn.addEventListener('click', ()=>{
    loadToday();
});

const upcomingBtn = document.querySelector('.upcoming-btn');
upcomingBtn.addEventListener('click', ()=>{
    loadUpcoming();
});

const projects = getAllProjects();
if(projects.length === 0){
    createProject('Main'); //default project
}
loadProjects();
loadToday();
