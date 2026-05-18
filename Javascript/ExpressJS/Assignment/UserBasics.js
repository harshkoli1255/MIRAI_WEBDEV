const mongoose = require('mongoose');

main().then(() => {console.log("Connection Successfull")}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/user');
}

const userScheme = new mongoose.Schema({
    name : {
        type : String,
    },
    email : {
        type : String,
    },
    age : {
        type : Number
    }
})

const User = mongoose.model("User", userScheme);

// Inserting 5 User

// User.insertMany(
//     [
//         {
//             name : "Harsh Koli",
//             email: "harshkoli@gmail.com",
//             age : "20",
//         },
        
//         {
//             name : "Piyush Sarode",
//             email: "piyushsarode@gmail.com",
//             age : "18",
            
//         }, 
        
//         {
//             name : "Kartik Upadhyay",
//             email: "kartikupadhyay@gmail.com",
//             age : "20",
            
//         }, 
        
//         {
//             name : "Arpan Sarangi",
//             email: "arpansarangi@gmail.com",
//             age : "18",
            
//         }, 
        
//         {
//             name : "Ayush Upadhyay",
//             email: "ayushupadhyay@gmail.com",
//             age : "19",
//         }
//     ]
// )
// .then((res) => {
//     console.log(res);
// })
// .catch((res) => {
//     console.log(err);
// })


// FIND ALL
User.find({}).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err);
})

// FIND users with age > 20
// User.find({age: {$gte : 18}}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

// DELETING ONE user

User.findByIdAndDelete('69f2344712950ce719c6f2e9').then((res) => {
    console.log("Deleted Successfully");
}).catch((err) => {
    console.log(err);
})