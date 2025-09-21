import "../css/reset.css";
import "../css/style.css";
import { createProject } from "./project/create-project";
import { loadProjects } from "./view/load-projects";
import { loadToday } from "./view/load-today";
import { loadCompleted } from "./view/load-completed";
import "./view/add-project";
import "./view/add-todo";
import { loadUpcoming } from "./view/load-upcoming";

createProject('Main');

loadProjects();
loadToday();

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