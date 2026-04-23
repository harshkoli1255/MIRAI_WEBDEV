let canvas = document.getElementById("canvas");

let ctx = canvas.getContext("2d");
console.log(ctx);

canvas.width = 600;
canvas.height = 400;

// draw a line
ctx.beginPath(); // now start to make the drawing
ctx.moveTo(20,20);
ctx.lineTo(200, 20);


ctx.strokeStyle = "black";
ctx.lineWidth = 1;

ctx.stroke();

// ctx.strokeStyle = "blue";

ctx.fillStyle = "blue";
ctx.fillRect(50,50,100,150); // x y width height

// ctx.fillStyle = "red";
// ctx.fillRect(400,50,100,150); // x y width height
// ctx.strokeRect(50,50,100,150);

ctx.beginPath();
ctx.arc(250, 130, 50, 0, Math.PI*2);

ctx.stroke();
