
class Todo{
    #id;
    #title;
    #description;
    #dueDate;
    #priority; /*values: low, medium, high*/
    #status;   /*values: todo, completed*/
    #project_id;
    constructor(title, description, dueDate, priority, status, project_id){
        this.#id = crypto.randomUUID();
        this.#title = title;
        this.#description = description;
        this.#dueDate = dueDate;
        this.#priority = priority;
        this.#status = status;
        this.#project_id = project_id;
    }

    get title(){
        return this.#title;
    }

    set title(title){
        this.#title = title;
    }

    get description(){
        return this.#description;
    }

    set description(description){
        this.#description = description;
    }

    get dueDate(){
        return this.#dueDate;
    }

    set dueDate(dueDate){
        this.#dueDate = dueDate;
    }

    get priority(){
        return this.#priority;
    }

    set priority(priority){
        this.#priority = priority;
    }

    get status(){
        return this.#status;
    }

    set status(status){
        this.#status = status;
    }

    get id(){
        return this.#id;
    }

    set id(id){
        this.#id = id;
    }

    get projectId(){
        return this.#project_id;
    }

    set projectId(projectId){
        this.#project_id = projectId;
    }


    toJSON(){
        return {
            'id': this.id,
            'title': this.title,
            'description': this.description,
            'dueDate': this.dueDate,
            'priority': this.priority,
            'status': this.status,
            'projectId': this.projectId,
        };
    }

}

export {Todo};