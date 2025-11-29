let example1 = {
    firstName : 'Akash'
}

// let example2 = example1;
let example2 = Object.assign({}, example1)

example2.lastName = "Sarker"
console.log(example1)
console.log(example2)