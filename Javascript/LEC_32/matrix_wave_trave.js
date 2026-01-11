let arr  = [
    [1, 2, 3, 4 ],
    [5, 6, 7, 8 ],
    [9, 10, 11, 12 ],
    [13, 14, 15, 16 ] 
]

let wave = [];

for(let i = 0; i < arr.length; i++) {
    if(i%2==0) {
        for(let j = 0; j < arr[i].length; j++) {
            wave.push(arr[i][j]);
        }
    }
    else {
        for(let j = arr[i].length-1; j >= 0; j--) {
            wave.push(arr[i][j]);
        }
    }
}

console.log(wave);
