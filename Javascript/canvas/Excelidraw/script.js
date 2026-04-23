let canvas = document.getElementById("canvas");
let color = document.querySelectorAll(".color");
let colorPicker = document.querySelector("#colorPicker");
let clearBtn = document.querySelector("#clear")
let ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 400;
// console.log(ctx);

let isDrawing = false;

let currColor = "black";


canvas.addEventListener("mousedown", start);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stop);

function start(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    console.log(rect);
    ctx.beginPath();
    console.log(e.clientX, e.clientY)
    ctx.moveTo(e.clientX-rect.left, e.clientY-rect.top);
}

function draw(e) {
    if(!isDrawing) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX-rect.left, e.clientY-rect.top);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = currColor;
    ctx.stroke();
}
function stop(e) {
    isDrawing = false; 
}

color.forEach(colorBtn => {
    colorBtn.addEventListener("click", () => {
        currColor = colorBtn.id
        console.log(currColor);
    });
});


clearBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});