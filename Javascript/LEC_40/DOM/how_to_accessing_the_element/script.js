let heading = document.getElementsByClassName("heading");

console.log(heading);
console.log("My first element is: ",heading[0]);

// accessing the element bu id name

let movieList = document.getElementById("list");

console.log("Movie List: ", movieList);

let allList = document.getElementsByTagName("li");

console.log("Li tag name: ", allList);

//  QuerySelector

let h1 = document.querySelector(".heading");

console.log("Using query selector: ", h1);

let allClassHeading = document.querySelectorAll(".heading");
console.log("Using query selector all: ", allClassHeading);

let id = document.querySelector("#list");
console.log("Using query selector for id: ", id);

let tag = document.querySelectorAll("li");
console.log("All li tags: ", tag);
