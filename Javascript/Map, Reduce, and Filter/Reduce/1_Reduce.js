let arr = [-2, -7, -4, -1, -9];

let ans = arr.reduce((acc, curr) => {
    return acc + curr;
},initialValue = 0); // initial Value of the acc is 0


let max = arr.reduce((acc,curr) => {
    if(acc < curr) return curr;
    else return curr;

},Number.MIN_VALUE);
console.log(max);

