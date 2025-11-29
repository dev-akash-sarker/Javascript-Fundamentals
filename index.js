let example = {
    firstName: 'Akash',
    lastName: 'Sarker',
    address: {
        city: 'Dhaka',
        state: 'Dhaka'
    },
    age: 28,
    cats: ["mampe"]

}


console.log(Object.keys(example))
console.log(Object.values(example))
console.log(example.hasOwnProperty('firstName'))