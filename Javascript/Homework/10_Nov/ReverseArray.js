let arr = [1,2,3,4,5];

function reverseArray(arr) {
    let i = 0;
    let j = arr.length -1;
    while(i <=j) {
        let temp = arr[j];
        arr[j] = arr[i];
        arr[i] = temp;
        i++;
        j--
    }
}
reverseArray(arr);
console.log(arr);