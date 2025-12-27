let car = {
    //property name : value
    name : "Toyota",
    color : "Red",
    "model number" : 78945,
    start : function(){
        console.log("Engine started");
        
    }
}
console.log(car.name);
console.log(car.color);
console.log(car["model number"]);
car.start();
car.color = "Blue";
console.log(car.color);

console.log(car);

for(let property in car){
    console.log(property);
    
}
console.log(property);


