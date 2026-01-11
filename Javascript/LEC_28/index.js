// Object -> Key Value Pair

let harsh = {
    "name" : "harsh koli",
    "phone number" : "8533896828",
    "height": "1.5 feet"
}

const student = {
    "name" : "Harsh Koli",
    "age" : 20,
    "phone_no" : 8533896828,
}

console.log(student);
console.log("name => ", student.name);

console.log(student.phone_no);

for(let i in student) {
    console.log(i, student[i]);
}

console.log(student["name"]);

// To access the value w.r.t key we can use '.' operator as well as []

// Note : it has been asked in the interview

let obj1 = {
    "" : "empty String",
    " " : "this is space",
}


// console.log(obj1."");  --> this will not work
// console.log(obj1." "); --> this will not work


console.log(obj1[""]);  // --> this works
console.log(obj1[" "]); // --> this works

let obj2 = {
    "arr" : [],
    "role" : {"name" : "harsh","dept": "SDE"}
}

obj2.arr.push(5);
console.log(obj2);

console.log(obj2.role.dept)

obj1.class = 1;
console.log(obj1.class)


// Given an Object

emp = {
    "id1" : {"name" : "Harsh", "dept" : "SDE"},
    "id2": {"name" : "Abhi", "dept" : "Opps"},
    "id3" : {"name" : "Akriti", "dept" : "HR"},
    "id4" : {"name":"Abhinav","dept":"SDE"}
}

let SDE = [];
let Opps = [];
let HR = [];

for (let id in emp) {
    let employee = emp[id];
    
    if (employee.dept === "SDE") {
        SDE.push(employee.name);  
    } else if (employee.dept === "Opps") {
        Opps.push(employee.name);
    } else if (employee.dept === "HR") {
        HR.push(employee.name);   
    }
}
console.log(SDE)
console.log(Opps)
console.log(HR)