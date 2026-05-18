const mongoose = require('mongoose');

main().then(() => {
    console.log("connection successfull");
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/foodmenu");
}

const FoodSchema = new mongoose.Schema({
    itemName : {
        type : String,
    },
    price: {
        type : Number,
        min : 1,
    },
    isVeg : {
        type : Boolean,
    }
});

const Food = mongoose.model("Food", FoodSchema);

// Food.insertMany([
//     { itemName: "Paneer Butter Masala", price: 250, isVeg: true },
//     { itemName: "Chicken Biryani", price: 350, isVeg: false },
//     { itemName: "Veg Pulao", price: 180, isVeg: true },
//     { itemName: "Mutton Curry", price: 450, isVeg: false },
//     { itemName: "Dal Tadka", price: 150, isVeg: true },
//     { itemName: "Fish Fry", price: 300, isVeg: false },
//     { itemName: "Veg Burger", price: 120, isVeg: true },
//     { itemName: "Paneer Pizza", price: 550, isVeg: true }
// ])

Food.find({}).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err)
})

// Food.findByIdAndUpdate("69f2560da28fef82fa1e77a5", {price : 50}, {new : true}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

// Delete items with price > ₹500

// Food.deleteMany({price : {$gt : 500}}).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// })