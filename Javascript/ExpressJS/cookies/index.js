const express = require('express');
const app = express();
const port = 8000;
const cookieParser = require("cookie-parser");

app.use(cookieParser("secretcode"));

app.get("/", (req, res) => {
    res.send(`Hello`);
});

app.get("/setcookie", (req, res) => {
    res.cookie("fruit", "apple", {signed: true});
    res.send("cookies has been set");
});

app.get("/getcookie", (req, res) => {
    res.send(req.cookies);
});

app.get('/user', (req, res) => {
    res.cookie('user', 'harsh');
    res.send("user is set");
});

app.listen(port, () => {
    console.log(`The server is listening at port ${port}`)
});