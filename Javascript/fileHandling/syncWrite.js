const fs = require("fs");
const path = require("path");

const fileName = path.join(__dirname, "song1.txt");

fs.writeFileSync(fileName, "hi hello this me again", (data, err) => {
    if(err) throw err;
    console.log("the file is being created.");
})

console.log("code is working fine");