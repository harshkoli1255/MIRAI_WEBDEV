const express = require('express');
const app = express();
const EjsMateEngine = require('ejs-mate');
const connectDB = require('./config/mongodb.js');
const path = require('path');
const port = 8000;

app.set("view engine", 'ejs');
app.set("views", path.join(__dirname, "views"));
app.use(express.express(path.join(__dirname, "public")));

connectDB().then(() => {
    console.log('MongoDB connected');
}).catch((err) => {
    console.log('MongoDB connection failed:', err);
});

app.listen(port, () => {
    console.log(`Server is Listening at ${port}`);
})