function creatCounter(){
    
    let cnt =0;

    function counter(){
        cnt++;
        console.log(cnt);
    }

    return counter;
}
let counter1 = creatCounter();
let counter2 = creatCounter();

counter1();
counter1();
counter1();
counter1();

counter2();
counter2();
counter2();
counter2();
