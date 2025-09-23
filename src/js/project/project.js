 
 class Project{
    #id;
    #name;
    constructor(name){
        this.#id = crypto.randomUUID();
        this.#name = name;
    }

    get name(){
        return this.#name;
    }

    set name(name){
        this.#name = name;
    }

    get id(){
        return this.#id;
    }

    set id(id){
        this.#id = id;
    }

    toJSON(){
        return {
            'id': this.id,
            'name': this.name,
        };
    }
 }

 export {Project};