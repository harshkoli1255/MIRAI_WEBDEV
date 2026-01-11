let cart = [
    { item: "Book", price: 200, quantity: 2},
    { item: "Pen", price: 20, quantity: 5 },
    { item: "Bag", price: 1000, quantity: 1},
]

function calculateTotal(cart) {
    let totalAmount = 0;
    for(let i = 0; i < cart.length; i++) {
        totalAmount += (cart[i].price) *(cart[i].quantity);
    }
    return totalAmount;
}

console.log(calculateTotal(cart));