const mongoose = require('mongoose');

main().then(() => {
    console.log("connection successfull");
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/studentrecord");
}

const studentRecords = new mongoose.Schema({
    name : {
        type : String,
    },
    marks : {
        type : Number,
    },
    city : {
        type : String,
    }
})

const Student = mongoose.model("Student", studentRecords);


// Student.insertMany([
//     { name: "Aman", marks: 82, city: "Delhi" },
//     { name: "Riya", marks: 91, city: "Mumbai" },
//     { name: "Karan", marks: 67, city: "Pune" },
//     { name: "Neha", marks: 74, city: "Bangalore" },
//     { name: "Vikas", marks: 55, city: "Chennai" },
//     { name: "Simran", marks: 88, city: "Delhi" },
//     { name: "Arjun", marks: 39, city: "Hyderabad" },
//     { name: "Meena", marks: 95, city: "Kolkata" },
//     { name: "Rahul", marks: 61, city: "Jaipur" },
//     { name: "Pooja", marks: 78, city: "Lucknow" }
// ]);


// Student.find({marks : {$gt : 75}}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

// UPDATING MARKS 

// Student.findByIdAndUpdate("69f23c77843b47fe19d9cb6f", {marks : 90}, {new : true} ).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })


// Delete students with marks < 40

// Student.deleteMany({marks: {$lt : 40}}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

// const newStudent = new Student(
//     { name: "Arjun", marks: 39, city: "Hyderabad" }
// )

// newStudent.save().then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })