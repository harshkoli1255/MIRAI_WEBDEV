let reverseString = (str) => {
    let stringArr = str.split("");
    let len = stringArr.length -1;
    let st = 0;
    let end = len;

    while(st <= end) {
        let temp = stringArr[end];
        stringArr[end] = stringArr[st];
        stringArr[st] = temp;
        st++;
        end--;
    }
    return stringArr.join("");
}

let memoizedReverse = (fun) => {
    let cache = {};
    
    return (whatString) => {
        if(cache[whatString]) {
            return cache[whatString];
        }
        let reverNow = fun(whatString);
        cache[whatString] = reverNow;
        return reverNow;
    }
}

let callMemo = memoizedReverse(reverseString);

console.log(callMemo("harsh"));
console.log(callMemo("harsh"));
 