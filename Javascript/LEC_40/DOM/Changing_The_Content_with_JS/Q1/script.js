let movies_U_Love = ["Inception", "Interstellar", "The Dark Knight", "Pulp Fiction", "The Matrix", "Forrest Gump", "The Shawshank Redemption"];

let movieList = document.getElementById("list");

for(let i=0; i<movies_U_Love.length; i++){
    movieList.innerHTML += `<li>${movies_U_Love[i]}</li>`;
}