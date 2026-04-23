const fs =  require("fs");
const path = require("path");
// const filePath = __dirname + "../song.txt";

const filePath = path.join(__dirname, "song.txt");

fs.write(filePath, "this is me\n",(err) => {
    if(err) {
        throw err;
    }
    console.log("your file is being created");
});

fs.appendFileSync(filePath, "this is me\n", {flag : 'a'},(err) => {
    if(err) {
        throw err;
    }
    console.log("your file is being created");
});