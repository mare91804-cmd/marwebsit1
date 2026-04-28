console.log("Hellow Java Exersice Class");
document.write("<h3>student detail" + "<br>" + "<br>");
let x = 20;
console.log(typeof x);
let name = prompt("Enter your  name");
let age = prompt("Enter your age:");
let department = prompt("Enter your deppartment"); //array
console.log("name" + name + "<br>");
console.log("age" + age + "<br>");
console.log("department" + department + "<br>");
let hobbies = ["swwiming", "driving", "coding"];
console.log(hobbies.join());
programming = ["c", "c++", "java", "php"];
console.log(programming.join());
x = 3;
let y = 6;
let m = 5;
console.log(x < y && y > m);
console.log(x > y || x < m);
console.log((x < y) & (y > m));
console.log((x > y) | (x < m));
console.log(y & m);
console.log(y && m);
console.log(y + x);
console.log(x - m);
console.log(x++);
console.log(y--);
let op = prompt("Enter select oprator"+"<br");
switch (op) {
  case "+":
    document.write("addition");
    break;
  case "-":
    document.write("subtraction");
    break;
  case "/":
    document.write("divson");
    break;
  case "*":
    document.write("multipplication");
    break;
  default:
    Document.write("unkown oprater display"+"<br>" );
}
for (let i = 0; i <= 4; i++) {
  //console.log(i )
  document.write(i + "<br>");
}
