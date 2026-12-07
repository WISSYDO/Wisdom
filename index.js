//Error debugging
//TypeError
const totalsales = "$450";
//console.log(totalsales - 180);

//syntaxerror;writing a syntax in a wrong way
//console.log("Hello)

//referenceerror;when you reference a variable that does not exist
//console.log(username);

//conditionals
//1.)if/else if/else statement
const age = 54;

if (age >= 18) {
  console.log("You are eligible to vote");
}
const score = 57;
if (score >= 78) {
  console.log(GradeA);
} else if (score >= 60) {
  console.log("Grade B");
} else if (score >= 50) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

const userAge = 25;
const hasTicket = true;
const isVip = false;

if (hasTicket && age < 18) {
  console.log;
  ("Entry Refused");
} else if (isVip) {
  console.log("Welcome to the VIP lounge");
}

//2.)Switch statement
const dayNumber = 6;

switch (dayNumber) {
  case 6:
  case 7:
    console.log("Weekend");
    break;
  case 1:
    console.log("Start of the week");
    break;
  default:
    console.log("Ordinary weekday");
}

//Tenary operator
const stock = 800;
console.log(stock > 0 ? "in-stock" : "sold out");

const age2 = 17;
const category = age2 >= 18 ? "adult" : "minor";
console.log(category);

//Short-circuit
const typedName = "";
const displayName = typedName || "Guest";
console.log(`Hello ${displayName}`);

const islogin = true;
islogin && console.log("Welcome Back");

//Loops
for (let i = 0; i <= 5; i++) {
  console.log("count:", i);
}
console.log("End of loop");

let balance = 1000;
let month = 0;

while (balance < 2000) {
  balance *= 1.1;
  month++;
}
console.log(`Month:${month},cur Bal:${balance}`);

for (let n = 50; n <= 100; n++) {
  if (n % 7 === 0) {
    console.log("First multiple of 7 above 50:", n);
    break;
  }
}
for (let m = 1; m <= 10; m++) {
  if (m % 2 > 0) {
    console.log("Odd numbers:", m);
    break;
  }
}

for (let row = 1; row <= 3; row++) {
  let line = "";

  for (let col = 1; col <= 5; col++) {
    line += String(row * col).padStart(3);
  }
  console.log(line);
}

for (let size = 1; size <= 4; size++) {
  console.log("*".repeat(size));
}

//Common String Methods
const course = "  JavaScript Masterclass  ";
console.log(course.length);
console.log(course.trim());
console.log(course.trim().toUpperCase());
console.log(course.includes("Master"));
console.log(course.trim().indexOf("Script"));
console.log(course.trim().slice(0, 10));
console.log(course.trim().replace("Master", "Super"));
console.log("Lagos"[0], "Lagos".at(-1), "Lagos".charAt(2));
console.log("1234".padStart(11, "*"));
console.log("1234".padEnd(18, "*"));

//Math Methods
console.log(Math.round(4.6));
console.log(Math.floor(4.6));
console.log(Math.ceil(4.1));
console.log(Math.max(3, 9, 2));
console.log(Math.min(3, 9, 2));
console.log(Math.abs(-7));
console.log(Math.sqrt(81));

const roll = Math.floor(Math.random() * 6) + 1;
console.log("You rolled:", roll);

//console.log(Math.random() * 6);

function greet() {
  console.log("Welcome to 720Degree Innovation Hub");
}

greet();
greet();
greet();

//Parameters& Arguements
function greetStudent(name, course) {
  console.log(`Hello ${name},welcome to ${course}`);
}

greetStudent("wisdom", "Javascript");
greetStudent("waris", "Phyton");
greetStudent("PHP", "IQ");

function add(a, b) {
  return a + b;
}

const result = add(78, 22);
console.log(result);
console.log(add(45, add(7, 3)));
