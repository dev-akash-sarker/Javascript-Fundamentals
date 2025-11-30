// conditions are focused on boolean.

let number1 = 10;

if (number1 > 5){
    console.log('here is the:', number1)
}

let number2 = 20;

if (number2 > 100){
    // here the condition are false so it should not return the console
 console.log("hoise")
}

if(number2 > 100){
   console.log("hello world")
} else {
    // if the condition false then the else keyword used for treger
 console.log("bye")
}

// if we have muliple condition then
if(number1 > 15){
    // here number is 10 and its not bigger then 15 so it returns false so the log will be never comes.
    console.log("15 er boro")
} else if(number1 > 9){
    // here the condition return true so it should be work if its true
    console.log("number", number1)
} else {
    // this is triggered when no of the condition are matched.
    console.log("ok dekhi")
}

number1 > 5 ? console.log("hoise") : console.log("hoy nai");
// here is the short if else as turnary oparator here we can do this in a short