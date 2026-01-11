let gas = [2,3,4];
let cost = [3,4,3];

let tgas = 0;
let tcost = 0;

for(let i = 0; i < gas.length; i++) {
    tgas += gas[i];
    tcost += cost[i];
}
if (tgas<tcost){
    console.log (-1);

}
else {
    let ans = 0;
    let currFule=0;

    for(let i=0; i < gas.length; i++) {
    
        currFule += gas[i] - cost[i];

        if(currFule < 0) {
            ans = i + 1;
            currFule = 0;
        }
    }
    console.log (ans);
}