//declare an array
let fruits = ["banana","Apple", "Cherry"];
console.log(fruits);
console.log(fruits.length);
fruits[5] = "Orange";
console.log(fruits.length);
console.log(fruits);

//how to access a value store on the given index
console.log(fruits[0]);
console.log(fruits[3]);
console.log(fruits[4]);
//create an arrray to store marks of 5 subject
const marks = [50, ,48,78,96, 100, , 54, 56, , ,];
console.log(marks);
console.log("length = " + marks.length);
// calculate total and average marks
//loop
let total = 0;
let validMarks = 0;
for(i = 0; i < marks.length; i++){
    if(typeof marks[i] == 'number'){
        total = total + marks[i];
        validMarks++;
    }
}
console.log(validMarks);

let average = total / validMarks;

console.log(total);
console.log(average);
console.log(marks[1]);
console.log(typeof marks[0]);


if(marks[1] == undefined){
    console.log(undefined);
}


