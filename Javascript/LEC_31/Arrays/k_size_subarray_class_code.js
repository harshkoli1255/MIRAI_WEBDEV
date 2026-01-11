let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let k = 3;
let len = arr.length;
let ans = [];

for(let i = 0; i < len;) {
    let cnt = 0;
    let chunk  = [];

    let st = 0;
    end = chunk.length()-1;

    while(cnt  < k && i < len) {
        chunk.push(arr[i]);
        i++;
        cnt++;
    }

    ans.push(chunk);
}
