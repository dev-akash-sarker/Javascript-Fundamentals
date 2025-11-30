let total = 0;

let numArray = [10,20,30,45,48,69,85]

// for( let i = 0; i < 5; i++){
//     total += i
// }
for( let i = 0; i < numArray.length; i++){
    console.log(numArray[i])
    total += numArray[i]
}

console.log(total)