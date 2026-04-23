const express = require("express");

const app = express();
const port = 80;
app.use(express.urlencoded({extended:true}));
app.listen(port, () => {
    console.log(`app is listening at ${port}`);
});

app.get('/', (req, res) => {
    res.send("Hello");
});

app.get('/about', (req, res) => {
    console.log("working");
    res.send("About page");
});

app.post('/hello', (req, res) => {
    const {name} = req.body;
    res.send(`hello my name is: ${name}`);
});

app.post('/auth', async (req, res) => {
    let {username, password} = req.body;
    if(!username || !password) {
        return res.status(400).send("Invalid cradientials");
    }
    res.send(`Welcome ${username}`);
});