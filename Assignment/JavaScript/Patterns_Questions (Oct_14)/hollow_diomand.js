let n = 5;

for(let i = 0; i <= 2*(n-1); i++) {
    let line = "";
    for(let j=0; j <=2*(n-1); j++) {
        if((i <= (n-1) && (j===(n-1)-i || j===(n-1)+i)) || i>n-1 && (j===i-n+1 || j==2*(n-1)-(i-n+1))){
            line+="* ";
        }
        else{
            line+= "  ";
        }
    }
    console.log(line)
}