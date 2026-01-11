let str = "this is a test this is fun";

function countWords(str) {
    let words = str.split(" ");
    let ans = {};
    for(let i = 0; i < words.length; i++) {
        let word = words[i];
        if(ans[word]) {
            ans[word]++;
        } else {
            ans[word] = 1;
        }
    }
    return ans;
}

console.log(countWords(str));

// ['this', 'is','a', 'test','this', 'is','fun']

