//USED CALLBACK HELL
const { readFile, writeFile } = require('fs')

console.log('start')
readFile('./3.1-module/first.txt', 'utf8', (err, result) => {

    if (err) {
        console.log(err)
        return
    }
    const first = result;

    readFile('./3.1-module/second.txt', 'utf8', (err, result) => {
        if (err) {
            console.log(err)
            return
        }
        const second = result

        writeFile(
            './3.1-module/third.txt',
            `Here isgdfgfd fd f the result : ${first}, ${second}`,
            { flag: 'a' },
            (err, result) => {
                if (err) {
                    console.log(err)
                    return
                }
                console.log('done with this task')
            }
        )
    })

})

