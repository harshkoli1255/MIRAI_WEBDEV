function counter() {
    let count = 0;
    function increase() {
        count++;
        return count;
    }
    return increase;
}

let a = counter();

console.log(a());
console.log(a.count)
