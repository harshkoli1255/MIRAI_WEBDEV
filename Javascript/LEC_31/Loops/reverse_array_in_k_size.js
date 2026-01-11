let min = (a,b) => {
    if(a < b) {
        return a;
    }
    return b;
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let k = 3;

let len = arr.length;
// i = 0 , i = 3, i = 6, i =9
for(let i = 0; i < len; i = i + k) {
    let st = i; // 3 // 6 // 9 
    let end  = min(i+k-1, len-1); // 0+3-1 => 2, -> 3+3-1= 5 -> 6+3-1 => 8 -> 11,9

    while(st <= end) {
        let temp = arr[end];
        arr[end] = arr[st];
        arr[st] = temp;
        st++;
        end--;
    }
}

// for(let i = 0; i < len; i++) {
//     console.log(arr[i], " ");
// }
console.log(arr);