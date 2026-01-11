function sum(num) {
    if(!sum) {
        return 0;
    }
    return function helper(v) {
        if(!v) {
            return num;
        }
        num = num + v;
        return helper;
    }
}

console.log(sum(1)(2)(3)());