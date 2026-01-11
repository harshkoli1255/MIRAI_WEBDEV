const email = document.querySelector("#Email");
const pass = document.querySelector("#Password");
const loginBtn = document.querySelector("#LoginBtn");

console.log(email);

email.addEventListener("change", (e) => {
    // console.log("Email Changed");
    // console.log(e);
})

pass.addEventListener("input", (e) => {
    // console.log("Password Changed: ", e.target.value);
})

const ValidEmail = (email) => {

    let EnteredEmail = email.value.trim();

    if (EnteredEmail.includes("@") && EnteredEmail.includes(".")) {
        console.log("Form Submitted Successfully");
        return true;
    }
    else {
        console.log("Please Enter a valid Email");
        return false;
    }
}

loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    ValidEmail(email);
    // console.log(e);   
})
