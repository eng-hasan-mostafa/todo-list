import { loadProjects } from "../view/load-projects";
import { loadToday } from "../view/load-today";

function refresh(){
    loadProjects();
    loadToday();
}

export {refresh};