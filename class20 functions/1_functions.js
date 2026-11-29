let input = prompt();
let arr = [];


for (let i = 1; i <= input; i++) {
    let mystring = "";
    for (let j = 1; j <= i; j++) {
        mystring = mystring + j + " ";
    }
    arr.push(mystring);

}
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}