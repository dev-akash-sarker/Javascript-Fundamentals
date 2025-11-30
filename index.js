let text = '';
let i = 0;
while (i < 10) {
  text += i
  i++;
}

do {
  text += "The number is " + i;
  i++;
}
while (i < 10);

console.log(text)