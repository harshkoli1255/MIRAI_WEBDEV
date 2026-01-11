let greetUser = (name) =>{
    return () => console.log(`Hello ${name}`);
}

let ans = greetUser("Harsh");
ans();