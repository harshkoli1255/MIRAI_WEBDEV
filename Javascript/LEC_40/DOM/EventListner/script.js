let hi = document.querySelector(".hi");

console.log(hi);

// hi.onclick = () => {
//     console.log("clicked")
// }

// Another Way

function clicking() {
    hi.innerText = "Hi Harsh";
}

hi.addEventListener("", clicking);

hi.addEventListener("mouseover", ()=> {
    hi.innerText = "Mouse is over me";
});
