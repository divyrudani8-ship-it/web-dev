// function deceleration
function myFunction() {
    // reuseable code
    console.log("i am a reusable function");

}
console.log("before function");
// function invocation
myFunction();
console.log("after function");

function fnWithparameter(var1, var2) {
    console.log("var1 is ",var1, "var2 is ",var2);
}
 console.log("before");
    fnWithparameter(10,20);
    console.log("after");

    function fnWithReturn(var1, var2) {
        return var1 + var2;
    }
    console.log("before");
    let result = fnWithReturn(10,20);
    console.log("result is ",result);
    console.log("after");