let arr = [9, 6, 4, 3, 1, 3, 5, 10];

let i = 0;
let j = arr.length;
let ans =  [];
while(i <= j) {
    if(arr[i] < arr[j]) {
        ans.unshift(arr[j]);
        i++;
        j--;
    }
    else if(arr[i] > arr[j]) {
        ans.unshift(arr[i])
        i++;
        j--;
    }
}

console.log(ans);