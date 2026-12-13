const os = require('os');
 console.log(os.arch()); //arch is shorten of system architecture x32 = 32-bit  , x64 = 64-bit
 console.log(os.type());//means windows, linux, or any other type of os
 console.log(os.platform()); 
 console.log(os.release()); // for os`s current version 
 console.log(os.hostname()); // PC name   Go settings > systyem > about > PC name
 console.log(os.homedir());  
 console.log(( os.totalmem() / (1024 ** 3)).toFixed(25) + " GB"); 
        // os.totalmem() shows totl memory in RAM in form of bytes
        //    1024 bytes = 1 KB
        //    1024 KB = 1 MB
        //    1024 MB = 1 GB 
        //    ** means power 
        // .toFixed(2) means decimal ke baad 2 digit show 
        //   karna h agar 2 se jyada decimals h to fist ke 2 digit show 
        //   karne h else decimal ke baad 0 show karna h

 console.log(( os.freemem() / (1024 ** 3)).toFixed(25) + " GB");
 console.log(( os.uptime() / 3600).toFixed(2) + " hours");
         // os.uptime() Returns the amount of time the system has been running, in seconds.

 console.log(os.userInfo());
