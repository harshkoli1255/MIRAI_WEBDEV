const mongoose = require('mongoose');

main().then(() => {
    console.log("Connection Successfull");
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/gymmember")
}

const gymScheme = new mongoose.Schema({
    name : {
        type : String,
    },
    age : {
        type : Number,
    },
    membershipType : {
        type : String,
    }
});

const Gym = mongoose.model("Gym", gymScheme);


// Gym.insertMany(
//     [
//         { name: "Amit Sharma", age: 25, membershipType: "premium" },
//         { name: "Rohit Verma", age: 30, membershipType: "basic" },
//         { name: "Sneha Reddy", age: 22, membershipType: "premium" },
//         { name: "Kiran Patel", age: 45, membershipType: "basic" },
//         { name: "Neeraj Singh", age: 35, membershipType: "premium" },
//         { name: "Pooja Mehta", age: 28, membershipType: "basic" },
//         { name: "Rahul Nair", age: 60, membershipType: "premium" },
//         { name: "Megha Iyer", age: 40, membershipType: "basic" },
//         { name: "Vikas Yadav", age: 55, membershipType: "premium" },
//         { name: "Anjali Desai", age: 65, membershipType: "basic" }
//     ]
// );


// Gym.find({membershipType: "premium"}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

Gym.find({}).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err);
})

// Update membership of one user
// Gym.findByIdAndUpdate("69f250b20a44b08d7268642c", {membershipType: "premium"}, {new : true}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

// Delete members older than 60


// Gym.deleteMany({age : {$gt : 60}}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })