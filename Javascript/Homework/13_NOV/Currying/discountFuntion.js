let discount  = (dPer) => (price) => price - (price*dPer)/100;

console.log(discount(20)(500));