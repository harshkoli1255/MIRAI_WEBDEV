const h1 = document.querySelector(".heading");

function changeColor() {
    h1.style.color = "red";
    alert("You Clicked!");
}

// h1.addEventListener("dblclick", () => {
//     h1.classList.add("down");
// })

// h1.addEventListener("dblclick", function() {
//     h1.classList.toggle("down")
// })

h1.addEventListener("mouseover", function() {
    h1.classList.toggle("down");
})


h1.addEventListener("mouseout", () => {
    h1.innerText = "You've taken out your mouse";
})

