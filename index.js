let example1 = parseInt('Helo 33 world 22');
let example2 = parseFloat('28 Akash 11');
let example3 = 55.3333.toFixed(0);
let example4 = 200.0.toFixed(2);

console.log(example1)
// this returns null but if it starts with a number it will return a initial number
const example1s = parseInt('28 Helo 33 world 22');
// this return 28 and exclude others
console.log(example1s)
console.log(example2)
console.log(example3)
console.log(example4)
console.log(typeof example1)
console.log(typeof example2)
console.log(typeof example3)
console.log(typeof example4)