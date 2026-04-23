const fs = require("fs/promises");
const path = require("path");
const fileName = path.join(__dirname, "song1.txt");


fs.writeFile(fileName, "this is me again").then(() => {
    console.log("file is created");
}).catch((err) => {
    console.log("error ", err);
});