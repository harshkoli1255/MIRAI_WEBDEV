function scan(pass) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Scanning UPI Code...");
            if (pass === 1233) {
                resolve();
            } else {
                reject("Invalid UPI Code");
            }
        }, 1000);
    });
}

function verifyPayment() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Verifying payment...");
            resolve();
        }, 1000);
    });
}

function sendMoney() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Money has been sent...");
            resolve();
        }, 1000);
    });
}

function receiveMoney() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Money received by the recipient...");
            resolve();
        }, 1000);
    });
}

function success() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Transaction Successful");
            resolve();
        }, 1000);
    });
}

scan(1233)
    .then(verifyPayment)
    .then(sendMoney)
    .then(receiveMoney)
    .then(success)
    .catch((err) => {
        console.log("Error occurred:", err);
    });
