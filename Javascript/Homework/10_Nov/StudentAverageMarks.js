let students = [
    {name:"Rohan", marks:[80, 70, 90]},
    {name:"Neha", marks:[85, 75, 95]},
    {name:"Aarav", marks:[60, 65, 70]},
]

function calculateAverage(student) {
    let ans = [];
    for(let i = 0; i < student.length; i++) {
        let marks = students[i].marks;
        let marksLen = marks.length;
        let avg = 0;
        let sum = 0;
        for(let j = 0; j < marksLen; j++) {
            sum += marks[j];
        }
        avg = sum/marksLen;

        ans.push({"name" : student[i].name,"average" : avg});
    }
    return ans;
}
console.log(calculateAverage(students));

