import { createProject } from "../project/create-project";
import { loadProjects } from "./load-projects";

const dialog = document.querySelector('.add-project-dialog');
const showBtn = document.querySelector('.add-project-btn');
showBtn.addEventListener('click', (e)=>{
    dialog.showModal()
});

const closeBtn = document.querySelector('.add-project-dialog .close-btn');
closeBtn.addEventListener('click', (e)=>{
    dialog.close();
});

const addBtn = document.querySelector('.add-project-dialog .submit-btn');
addBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    const nameInput = document.querySelector("input[name='name']");
    createProject(nameInput.value);
    dialog.close();
    loadProjects();
});