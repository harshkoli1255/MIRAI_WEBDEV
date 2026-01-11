let Movie = document.querySelector("ul");
const colors = ["pink", "red", "green", "orange", "aqua"];

for (let i = 0; i < Movie.children.length; i++) {
    const color = colors[i % colors.length];
    Movie.children[i].style.color = color;
}