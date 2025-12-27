
// how argument or parameter are treated in js function


function printFruits(fruits){
    for(i = 0; i < fruits.length; i++){
        console.log(i+1 +". " + fruits[i] );        
    }
}
var fruits = ["banana","Apple", "Cherry"];
printFruits();