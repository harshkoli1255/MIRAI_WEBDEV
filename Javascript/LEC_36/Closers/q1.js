function creatCounter(num) {
    let count  = num;
    let initial_value = num;
    function increase() {
        count++;
        console.log("current Value: ",count)
    }
    function decrease() {
        count--;
        console.log("current Value", count);
    }
    function reset() {
        count = initial_value;
        console.log("Currnet Value", count);
    }
    return {
        increase,
        decrease,
        reset
    }
}
let counter1 = creatCounter(5);
counter1.increase();
counter1.increase();
counter1.increase();

counter1.decrease();
counter1.decrease();
counter1.reset();