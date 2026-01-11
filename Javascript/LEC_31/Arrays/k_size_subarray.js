let min = (stIdx , endIdx) => {
    if(stIdx < endIdx) {
        return stIdx;
    }
    return endIdx;
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let k = 3;
let len = arr.length;
let ans = [];

for(let i = 0; i < len; i = i + k) {
    let st = i;
    let end = min(i+k-1, len-1);
    let temp = [];
    
    while(st <= end) {
        temp.push(arr[st]);
        st++;
    }
    ans.push(temp);
}
console.log(ans);
