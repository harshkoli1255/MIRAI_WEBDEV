const mongoose = require('mongoose');

main().then((res) => {
    console.log("connection Successfull");
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/booklibrary");
}    

const bookSchema = new mongoose.Schema({
    title: {
        type : String,
    },
    author : {
        type : String,
    },
    price : {
        type : Number,
        min : [1, "Not A Valid Price"]
    }
});

const Book = mongoose.model("Book", bookSchema);

// Book.insertMany(
//     [
//         { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", price: 499 },
//         { title: "Homo Deus: A Brief History of Tomorrow", author: "Yuval Noah Harari", price: 550 },
//         { title: "21 Lessons for the 21st Century", author: "Yuval Noah Harari", price: 450 },
//         { title: "Atomic Habits", author: "James Clear", price: 480 },
//         { title: "The Psychology of Money", author: "Morgan Housel", price: 399 },
//         { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 350 },
//         { title: "The Alchemist", author: "Paulo Coelho", price: 199 },
//         { title: "Brida", author: "Paulo Coelho", price: 180 },
//         { title: "The Power of Your Subconscious Mind", author: "Joseph Murphy", price: 170 },
//         { title: "Think and Grow Rich", author: "Napoleon Hill", price: 160 }
//     ]
// );


// Book.find({author: "Yuval Noah Harari"}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

// Book.updateMany({price : {$lt : 200}}, {price : 399}, {new : true}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

Book.find({}).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err);
})