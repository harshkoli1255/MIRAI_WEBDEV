let box = document.querySelector('div');

box.classList.add('box');


setInterval(() => {
    box.classList.toggle('box1');
}, 100);
