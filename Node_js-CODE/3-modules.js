// CommonJS, every file is module (by default)
// Modules - Encapsulated Code (only share minimum)

const names = require('./4-name');
const functionn = require('./5-sayHi');

console.log(names);          // output = { john: 'john', peter: 'peter' }  cause we use {} to export
console.log(functionn);      // output = [Function: sayHi]                 cause we didn`t use {} to export  

functionn("susan");
functionn(names.john);
functionn(names.peter);




const names = require('./4-name');
const functionn = require('./5-sayHi');

const {john, peter} = names; // here we use object destructing 
console.log(functionn);      // output = { sayHi: [Function: sayHi] }   if  we use {} to export 

functionn(john);
functionn(peter);



//alternateFlavor
const alternateFlavorr = require('../3.1-module/6-alternateFlavor');
console.log(alternateFlavorr);




//mindGrenage
require('./7-mindGrenade');
// Kyunki require() ka kaam sirf import karna nahi, File ko execute karna bhi hai 
// Yahan import nahi hua hai. Sirf file execute hui hai.