let getPass = (secretPass) => {

    return function(password) {
        if(password == secretPass) {
            return "Access Granted";
        }
        else {
            return "Access Denied";
        }
    }
}  

let getPassword = getPass("password");

console.log(getPassword("password"));

