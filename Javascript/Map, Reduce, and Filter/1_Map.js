let nums = [3, 7, 1, 8, 9];

// double =. [6, 14, 2, 16, 18];

// let ans = [];

// for(let i = 0; i < nums.length; i++) {
//     ans.push(2*nums[i]);
// }

// console.log(ans);

function double(val) {
    return 2*val;
}

let ans = nums.map(double);

function square(val) {
    return val*val;
}

// let ans2 = nums.map(square);
// let ans2 = nums.map(function(val) {
//     return val*val;
// })

let ans2 = nums.map(triple = (val) => {
    return val*val;
});

// console.log(ans2);

// modifued arrow funtion
let squareArray = nums.map((val) => val*val);
console.log(squareArray);