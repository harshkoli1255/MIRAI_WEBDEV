let n;
n = 4;

//       *
//     * * *
//   * * * * *
// * * * * * * * 

for (let i = 0; i < n; i++) {
    let line = "";
    for (let j = 0; j <= 2*(n-1); j++) {
        if (j === ((n-1)-i) || j === ((n-1)+i) || i==n-1) {
            line += "* ";
        } else {
            line += "  ";
        }
    }
    console.log(line);
}