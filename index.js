let example1 = ['Ákash', 28, true];
// let example2 = [...example1];
let example2 = example1.map((element)=> {
    return element
})

example2.push(11);

console.log(example1);
// output : 'Ákash', 28, true

console.log(example2);
// output: 'Ákash', 28, true , 11