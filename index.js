let config = require("./config.json");
console.log(config);

console.log(
    config.other.intervalDelayOverride 
    ? [config.str.fizz,config.str.buzz,config.str.fizzBuzz].reduce(
        (longest,current) => current.length > longest.length ? current : longest
    ).length * config.other.delay + 1 : config.other.intervalDelay
)

let isPrinting = false;
function LetterByLetter(string,delay) {
    if(isPrinting) return; isPrinting = true;
    if(!string || string === null || string === undefined) return console.log();
    if(!delay) delay = 0;
    let a = 0;
    function printNext() {
        if(a<string.length) {
            process.stdout.write(string[a]);
            a++;
            setTimeout(printNext, delay);
        } else {
            isPrinting = false;
            console.log();
        }
    }
    printNext();
    // WARNING ! ENSURE "isPrinting" is defined as a global variable before using this function !
    // WARNING ! "isPrinting" method of preventing duplicates is unreliable !
    // TO DO ! Implement promise version of this function to ensure duplicate prints dont happen !
    // IN THE MEANTIME ! intervalDelayOverride solves this issue and either (a) a long enough delay should be chosen, or (b) intervalDelayOverride should be set to TRUE !
}

let a = 0;
const fizzBuzzInt = setInterval(() => {
    if(a > 100) return clearInterval(fizzBuzzInt);
    let b = a; a++;
    if(b == 0 && config.other.zeroOverride) return LetterByLetter(`${b}`,config.other.delay);
    if(b % config.num.fizz == 0 && b % config.num.buzz == 0) return LetterByLetter(config.str.fizzBuzz,config.other.delay);
    if(b % config.num.fizz == 0) return LetterByLetter(config.str.fizz,config.other.delay);
    if(b % config.num.buzz == 0) return LetterByLetter(config.str.buzz,config.other.delay);
    return LetterByLetter(`${b}`, config.other.delay);
},
    config.other.intervalDelayOverride 
    ? [config.str.fizz,config.str.buzz,config.str.fizzBuzz].reduce(
        (longest,current) => current.length > longest.length ? current : longest
    ).length * config.other.delay + 1 : config.other.intervalDelay
);
