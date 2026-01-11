let p = new Promise(fun1);


function fun1(res, rej) {
    console.log("Promise callback function has been started");
    let flag = true;

    setTimeout(() => {
        if(flag){
            console.log("My resolve is going to be executed");
           res(); 
        }  
        else {
            console.log("My reject is going to be executed")
            rej()
        };
    }, 2000)
}


p.then(() => {
    console.log("Then funtion is beed excuted");
}).catch(() => {
    console.log("Reject funtion is beed excuted");
});
