let student = {
    "Name": "John",
    "Age": "20",
    "Marks": "85",
}

function printDetails(student) {
    for(let key in student) {
        console.log(key + " : " + student[key]);
    }
}
printDetails(student);