let url = "https://jsonplaceholder.typicode.com/posts";

let p = fetch(url);


p.then((data) => {
    return data.json(); // converting the data into json format
}).then((data) => {
    console.log(data);
})
    .catch((err) => {
        console.log("Error is: ", err); // if there is any error it will be catched here
    })
    .finally(() => {
        console.log("This is finally block and it will always be executed"); // this block will always be executed no matter what happens
    }) 
