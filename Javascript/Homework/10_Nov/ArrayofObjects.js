let students = [
    {"name" : "Aman","marks" : 85},
    {"name" : "Riya","marks" : 92},
    {"name" : "Kunal","marks" : 76},
]

function getgetTopper(students) {
    let name;
    let marks = students[0].marks;
    for(let i = 1; i < students.length; i++) {
        if(students[i].marks > marks) {
            marks = students[i].marks;
            name = students[i].name;
        }
    }
    return {name,marks};
}
console.log(getgetTopper(students));