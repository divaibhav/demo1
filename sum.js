function add(value1, value2, operator){
    let result;
    if(operator == '+'){
        result = value1 + value2;
    }else if(operator == '-'){
        result = value1 - value2;
    }else if(operator == '*'){
        result = value1 * value2;
    } else if(operator == '/'){
        result = value1 / value2;
    } else{
        result = 0;
    }
    return result;
}
//call it
let response = add(10,0, '/');
console.log(response);