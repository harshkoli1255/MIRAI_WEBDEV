let arr = [
    [1, 2, 3, 4],
    [5, 6, 7, 8, 9],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
]

let ans = [];

for(let j = 0; j < arr[0].length; j++) {
    if(j % 2 == 0) {
        for(let i = 0; i < arr.length; i++) {
            ans.push(arr[i][j]);
        }
    }
    else {
        for(let i = arr.length-1; i >=0; i--) {
            ans.push(arr[i][j]);
        }
    }
}

console.log(ans);

