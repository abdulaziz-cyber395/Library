
//create a new number method that returns a sum value of a value
Number.prototype.sum = function(value) {
    return this + value;
}
//create a new number method that returns a multiplication value of a value
Number.prototype.multiply = function(value) {
    return this * value;
}
//create a new number method that returns a subtraction value of a value
Number.prototype.subtract = function(value) {
    return this - value;
}
let a = 10;
let b = a.sum(5);
let c = a.multiply(2);
let d = a.subtract(3);
console.log(b);
console.log(c);
console.log(d);    

