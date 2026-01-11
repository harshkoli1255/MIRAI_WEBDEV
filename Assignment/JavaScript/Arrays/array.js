let arr = [1, 3, 2, 5, 8, 7, 10, 15, 13, 22, 33, 44, 55]; 

let new_arr = [];
let size = 3;
// let start = 0;
// let end = 3;

// while(start<arr.length) {
//     let temp_arr = [];
//     for(let i = start; i < end; i++) {
//         if(arr[i]===undefined) {
//             break;
//         }
//         temp_arr.push(arr[i]);
//     }
//     new_arr.push(temp_arr);
//     start = end;
//     end = end + 3;
// }
// console.log(new_arr)

for(let i = 0; i < arr.length;) {
    let temp_arr = [];
    let chunk = size;
    // it will contain the chunk size element
    while(i<arr.length && chunk > 0) {
        temp_arr.push(arr[i]);
        i++
        chunk--;
    }
    new_arr.push(temp_arr);
}
console.log(new_arr);