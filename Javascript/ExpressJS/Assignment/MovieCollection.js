const mongoose = require('mongoose');

main().then((res) => {
    console.log("connection Successfull");
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/moviecollection");
}    

const movieSchema = new mongoose.Schema({
    title: {
        type : String,
    },
    rating : {
        type : String,
    },
    year : {
        type : Number
    }
});

const Movie = mongoose.model("Movie", movieSchema);

// Movie.insertMany(
//     [
//         { title: "Inception", rating: 8.8, year: 2010 },
//         { title: "Interstellar", rating: 8.6, year: 2014 },
//         { title: "Titanic", rating: 7.9, year: 1997 },
//         { title: "Avengers", rating: 8.1, year: 2012 },
//         { title: "Joker", rating: 8.4, year: 2019 },
//         { title: "Gladiator", rating: 8.5, year: 2000 },
//         { title: "Matrix", rating: 8.7, year: 1999 }
//     ]
// )

// Movie.find({rating : {$gt : 8}}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

// Movie.findByIdAndUpdate("69f2479095331f978f09470a", {rating : 9.5}, {new : true}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });

// Movie.deleteMany({year : {$lt : 2000}}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

Movie.find({}).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err);
})
