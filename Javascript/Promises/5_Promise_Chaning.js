//  phone -> Date  -> Dinnner -> movie -> apme apne ghar


let p = new Promise((res,rej) => {
    console.log("talking...")

    setTimeout(() => {
        res("We are going on a Date");
    }, 3000)
})

p.then((data) => {
    console.log("My devision is:",data);
    return new Promise((res,rej) => {
        res("Dinner is over");
    })
}).then((data) => {
    console.log(data);
    return new Promise((res,rej) => {
        res("We are watching movie");
    })
}).then((data) => {
    console.log("We have seen the movie");
    console.log("Now we are going to home");
    console.log("thankyou for your Time");
}).catch(() => {
    console.log("reject");
})