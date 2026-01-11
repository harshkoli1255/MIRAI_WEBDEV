let bank = () => {
    let currentBalance = 0;
    isOpen = 0;
    let openBankAccount = (openingAmount) => {
        if(isOpen === 0) {
            currentBalance = openingAmount;
        }
        else{
            console.log(`You have already open Your account,  Current Balance: ${currentBalance}$`);
        }
        isOpen = 1;
    }
    let checkBalance = () => {
        console.log(`Current Balance: ${currentBalance}$`);
    }
    let depositeMoney = (dmoney) => {
        if(dmoney > 0) {
            currentBalance += dmoney;
            console.log(`You have Deposite ${dmoney}$, Current Balance: ${currentBalance}$`);
        }
    }
    let widrawl = (wmoney) => {
        if(currentBalance>=wmoney){
            currentBalance-=wmoney;
            console.log(`You have Widrawl ${wmoney}$, Current Balance: ${currentBalance}$`)
        }
    }
    return {
        openBankAccount,depositeMoney,widrawl,checkBalance
    }
}

let savingAccount = bank();

savingAccount.openBankAccount(1000);
savingAccount.depositeMoney(100);
savingAccount.depositeMoney(2000);

savingAccount.checkBalance();