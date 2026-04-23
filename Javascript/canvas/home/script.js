let canvas = document.getElementById("canvas");

let ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 400;

// draw a line
// ctx.beginPath(); // now start to make the drawing

ctx.strokeStyle = "black";
ctx.lineWidth = 1;
ctx.stroke();

ctx.strokeRect(160, 100, 300, 200);
ctx.fillStyle = "black";

ctx.fillRect(280, 190, 50, 110);

