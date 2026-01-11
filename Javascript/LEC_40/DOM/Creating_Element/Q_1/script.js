let movies_U_Love = ["Inception", "Interstellar", "The Dark Knight", "Pulp Fiction", "The Matrix", "Forrest Gump", "The Shawshank Redemption"];

let movieList = document.getElementById("list");

// for(let i=0; i<movies_U_Love.length; i++){
//     movieList.innerHTML += `<li>${movies_U_Love[i]}</li>`;
// }

// This is not the good practice to good this

// for(let i = 1; i <= 2000; i++) {
//     movieList.innerHTML += `<li>${i}</li>`
// }


for(let i = 1; i <= 10000; i++) {
    let li = document.createElement("li");
    li.innerText = i;
    // movieList.appendChild(li);
    movieList.appendChild(li);
}