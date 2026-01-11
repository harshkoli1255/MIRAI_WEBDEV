let heading = document.querySelector("h1");

console.log(heading);

heading.textContent = "Hi Sarthak, Welcome to DOM Manipulation  with JS 😎";

console.log(heading.innerText);
heading.innerText = heading.innerText + " Can u airdrop me your notes?";

let myNameis = document.querySelector(".myName");
console.log(myNameis);
// myNameis.innerText = "Harsh Koli";

myNameis.innerText += " Harsh Koli";

myNameis.innerText += `<b><i> ${myName.innerText} </i></b>`;
