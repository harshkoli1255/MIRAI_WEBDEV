let max = (a,b) => {
    if(a > b ) {
        return a;
    }
    return b;
} 
let arr = [9, 6, 4, 3, 1, 3, 5, 10];
let len = arr.length;
let i = 0;
let j = len-1;

let ans = [];
while(i <= j) {
    if(arr[j] > arr[i]) {
        ans.unshift(arr[j]);
        j--;
    }
    else{
        ans.unshift(arr[i]);
        i++;
    }
}
console.log(ans);
