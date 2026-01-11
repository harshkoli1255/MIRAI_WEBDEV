let greet = (language) => {
    return (name) => {
        let geetIn = {English : "Harsh", Hindi : "Namaste"};
        return console.log(`${geetIn[language]}, ${name}`);
    }
}

greet("English")("Harsh");
greet("Hindi")("Harsh");
