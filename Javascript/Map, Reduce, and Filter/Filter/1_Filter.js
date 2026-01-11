let arr = [8, 11, 9, 13, 1, 33, 44, 4];


function greaterThen10(val) {
    // return val > 10 ? true : false;
    return val > 10;
}

let ans = arr.filter(greaterThen10);
console.log(ans);
