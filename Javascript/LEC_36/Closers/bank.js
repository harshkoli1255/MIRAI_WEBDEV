function bank() {
    let totalAmount = 0;

    function currentAmount() {
        console.log(totalAmount);
    }
    function deposite(dAmount) {
        if(dAmount > 0) {
            totalAmount += dAmount;
        }
    }
    function widrawl(wAmount) {
        if(wAmount<=totalAmount) {
            totalAmount -= wAmount;
        }
    }
    return {
        deposite,widrawl,currentAmount
    };
}

let cA = bank();

cA.deposite(600);
cA.currentAmount();
cA.widrawl(100);
cA.currentAmount();