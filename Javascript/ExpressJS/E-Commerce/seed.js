const insertTheProducts = require('./init');
const connectDB = require('./config/mongodb');

connectDB().then(() => {
    insertTheProducts();
}).catch((err) => {
    console.log(err);
})