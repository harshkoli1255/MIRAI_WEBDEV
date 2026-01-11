let products = [
    { name: "Laptop", price: 40000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1000 },
    { name: "Phone", price: 20000 },
]

function filterProducts(products, minPrice) {
    let ans = [];
    let j = 0;
    for(let i = 0; i < products.length; i++) {
        if(products[i].price > minPrice) {
            let prodt = products[i];
            ans[j] = prodt;
            j++;
        }
    }
    return ans;
}

console.log(filterProducts(products, 500));