let arr = [1,2,3,4,5,6,7,8,10];

function getEvenNumbers(arr) {
    let evenNumbers = [];
    let j = 0;
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] %2===0) {
            evenNumbers[j] = arr[i];
            j++;
        }
    }
    return evenNumbers;
}
console.log(getEvenNumbers(arr));