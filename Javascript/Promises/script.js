let p1 = new Promise ((resolve,reject)=>{

    setTimeout(() => {
        let data = [1,5,8,-3,5];
        data.sort((a,b)=>a-b);
        resolve(data);
    },3000)
})

let p2 = new Promise ((resolve,reject)=>{

    setTimeout(() => {
        let data = [8,2,11,16];
        data.sort((a,b)=>a-b);
        resolve(data);
    },1000)
})

Promise.all([p1,p2]).then((data1)=>{
    console.log("All promises resolved", data1);

    let[a,b] = data1; 
    console.log(a,b)

    // let newarrar=[...a,...b]; // spread operator (... )

})