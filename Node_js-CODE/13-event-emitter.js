//Ek hi event ke liye multiple listeners register kar sakte hain.
//on() → Har baar event trigger hone par execute hota hai.
//event name custom hote h 
//Node.js ka EventEmitter default behaviour synchronous hota hai.

// require()      → Module import karta hai.
// 'events'       → Node.js ka built-in events module.
// EventEmitter   → EventEmitter class.

const EventEmitter = require('events');
const myevent = new EventEmitter();

  const f1 = (name, id) => console.log(`NAME: ${name} ID: ${id}`)
  const f2 = ()         => console.log("ffdsfdgdfgdfgsdfg")

   myevent.on('response',f1);
   myevent.on('response', f2)
   myevent.removeListener('response', f2); //TO REMOVE LISTENER alternate way is off() wath same syntax
   
   myevent.emit('response', 'john', 43)//ye trigger kar raha h dono event listener ko

     // listenerCount()
     // Ye method batata hai ki kisi event ke kitne  listeners registered hain.
     console.log(myevent.listenerCount('response')); 

     //eventNames()
     // ye registered events ke names return karta hai in array.
     console.log(myevent.eventNames());


     

     


   myevent.once('welcome', () => console.log("Welcome User!"));
   //once() → Sirf first time execute hota hai
   myevent.emit('welcome');
   myevent.emit('welcome');
   myevent.emit('welcome');




   


   myEmitter.on('error', (err) => {
    console.log("Error handled:", err.message);
   });
  myEmitter.emit('error', new Error('Something went wrong'));
