let arr = [5, "Harsh", [6, 7, "Harsh"], [2, 4], 5 , 1, 0];
let res = [];
let len = arr.length;

for(let i = 0; i < len; i++) {
    if(typeof(arr[i]) === "object") {
        for(let j = 0; j < arr[i].length; j++) {
            res.push(arr[i][j]);
        }
    }
    else {
        res.push(arr[i]);
    }
}

console.log(res);