//  cant access WINDOW objecr like in we do in js !!!!

// general GLOBALS variables lot more to see later
// __dirname  -  to see path to current directory
// __filename -  to see file name with its file path
// require    -  to see function to use modules (CommonJS)
// module     -  to see info about current module (file)
// process    -  to see info about env where the program is being executed

console.log(__dirname);//C:\Users\Administrator\Desktop\tutorial                   path without file nameand extenstion

console.log(__filename);// C:\Users\Administrator\Desktop\tutorial\2-globals.js    path with file nameand extenstion
console.log(require);
console.log(module);
console.log(process);

//we can can use setTimeout and setInterval also
setInterval(() => {
  console.log('hello world');
}, 1000)

setTimeout(()=>{
  console.log('hello worlddddddddddddddddddddd')
})

//run by node {filename}.js
//stop running program by click "crtl" button with "c" button