let max = (a,b) => {
    if(a > b)
        return a
    return b;
}

let curr = 0;
let maximum = Number.MIN_VALUE;

let arr = [4, -3, 4, -2, -2, 3, -1];

for(let i = 0; i < arr.length; i++) {
    curr +=arr[i];
    maximum = max(maximum, curr);
    if(curr < 0) {
        curr = 0;
    }
}

console.log(maximum);