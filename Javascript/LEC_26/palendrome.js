let arr = ["Harsh", 3, 4, 3, "Harsh"];

let check = true;

while(arr.length > 1) {
    first = arr.shift();
    last = arr.pop();
    if(first!==last) {
        check = false;
        break;
    }
}

console.log(check);