function scan(callback) {
    console.log("Scanning UPI code...");
    callback("1234");
}

scan((verifyPassword) => {
    if(verifyPassword === "1234") {
        function sendMoney() {
            console.log("Money Has been send...");
            setTimeout(() => {
                function moneyReceived() {
                    console.log("Money Has been sent");
                    function successMessage() {
                        console.log("Transaction Successfull");
                    }
                    successMessage();
                }
                moneyReceived();
            })
        }
        sendMoney();
    }
});