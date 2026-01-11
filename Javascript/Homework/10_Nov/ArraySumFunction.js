let arr = [1,2,3,4,5];
function sumArray(a) {
    let len = a.length;
    let sum = 0;
    for(let i = 0; i < len; i++) {
        sum += a[i];
    }
    return sum;
}
console.log(sumArray(arr));

