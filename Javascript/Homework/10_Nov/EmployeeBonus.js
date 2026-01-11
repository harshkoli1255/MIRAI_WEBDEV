let employee = [
    {
        "name" : "Ram",
        "salary" : 200000,
        "experience" : "8 years",
    },
    {
        "name" : "Arjun",
        "salary" : 400000,
        "experience" : "5 year",
    },
    {
        "name" : "Shyam",
        "salary" : 300000,
        "experience" : "2 years",
    },
];

 
function giveBonus(employee) {
    for(let i = 0; i < employee.length; i++) {
        let exp = parseInt(employee[i].experience[0]);
        if(exp >= 5) {
            employee[i].salary += employee[i].salary * 0.2;
        }
        else {
            employee[i].salary += employee[i].salary * 0.1;
        }
    }
}
giveBonus(employee);
console.log(employee);