function greet(){
    console.log("hello world");
    return 100;
}

//call greet function
let result = greet();
console.log(result);

console.log(typeof greet);

// define a function to accept two values and perform addition

function sum(value1, value2){
        value1 = 200;
    return value1 + value2;
}
let num1 = 10;
let num2 = 20;
result = sum(num1, num2);
console.log(result);
console.log(num1);
console.log(num2);

console.log("------Next");

//as expression
let sumOfTwo = function(value1, value2){
    return value1 + value2;
};

result = sumOfTwo(10,20);
console.log(result);

let temp = sumOfTwo;
sumOfTwo = 10;
result = temp(10,50);
console.log(result);


