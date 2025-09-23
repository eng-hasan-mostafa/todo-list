
function saveData(key, value){
    const jsonValue = JSON.stringify(value);
    localStorage.setItem(key, jsonValue);
    return null;
}

export {saveData};