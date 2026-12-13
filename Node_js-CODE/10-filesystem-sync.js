// const fs = require('fs');
// fs.readFileSync();
// fs.writeFileSync();
     //OR
const {readFileSync, writeFileSync} = require('fs');
const first = readFileSync ('./3.1-module/first.txt','utf8');
const second = readFileSync('./3.1-module/second.txt','utf8');
//console.log(first +  '\n' + second);

writeFileSync(
  './3.1-module/third.txt',
  `Here is the result : ${first}, ${second}`,
   { flag: 'a' } // means do append the data with the current data of that file,
                 // without { flag: 'a' } old data will overwrite 
)