const path = require("path");

//console.log(path.basename("D:/ISHANT/Node/index.js")); // output = index.js

console.log(path.basename("C:/Administrator/Desktop/tutorial/basen.js","en.js")); 
                                // second parameter removes that letters from {filename}.extention

console.log(path.dirname("D:/ISHANT/Node/index.js")); //output = D:/ISHANT/Node

console.log(path.extname("D:/ISHANT/Node/index.js"));//output = .js

console.log(path.join("folder", "student", "index.js")); //output = folder\student\index.js

console.log(path.resolve("pholder", "index.txt"));
   //output = C:\Users\Administrator\Desktop\tutorial\pholder\index.txt current file ke baad me join hoga


console.log(path.isAbsolute("D:/Node/index.js"));  //output = true
console.log(path.isAbsolute("folder/index.js"));//output = false


