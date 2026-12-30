// // Chapter 1: Alerts
// alert("Welcome to JavaScript!");

// // Chapter 2: Variables for Strings
// var userName = "Ali";
// var greeting = "Hello ";
// alert(greeting + userName);

// // Chapter 3: Variables for Numbers
// var age = 20;
// var futureAge = age + 5;
// alert(futureAge);

// // Chapter 4: Variable Names Legal and Illegal
// var firstName = "Sara";
// var totalScore = 95;
// alert(firstName);
// alert(totalScore);

// // Chapter 5: Math Expressions: Familiar Operators
// var num1 = 10;
// var num2 = 3;

// var sum = num1 + num2;
// var difference = num1 - num2;
// var product = num1 * num2;
// var quotient = num1 / num2;
// var remainder = num1 % num2;

// alert("Sum: " + sum);
// alert("Difference: " + difference);
// alert("Product: " + product);
// alert("Quotient: " + quotient);
// alert("Remainder: " + remainder);

// // Chapter 6: Math Expressions: Unfamiliar Operators
// var num = 1;
// var newNum = num++;
// alert("Post-increment newNum: " + newNum);
// alert("Updated num: " + num);

// var a = 1;
// var b = ++a;
// alert("Pre-increment b: " + b);
// alert("Updated a: " + a);

// // Chapter 7: Math Expressions: Eliminating Ambiguity
// var totalCost1 = (1 + 3) * 4;
// alert("Result 1: " + totalCost1);

// var totalCost2 = 1 + (3 * 4);
// alert("Result 2: " + totalCost2);

// // Chapter 8: Concatenating Text Strings
// var message = "Thanks, ";
// var userName = "Susan";
// var banger = "!";
// var customMess = message + userName + banger;
// alert(customMess);

// // Chapter 9: Prompts
// var question = "Your species?";
// var defaultAnswer = "human";
// var spec = prompt(question, defaultAnswer);
// alert("You entered: " + spec);

// // Chapter 10: if Statements
// var x = prompt("Where does the Pope live?");
// if (x === "Vatican") {
//   alert("Correct!");
// } // <-- Added missing closing brace

// Chapter 11: Comparison Operators
var yourTicketNumber = 487208;
if (yourTicketNumber !== 487208) {
  alert("Better luck next time.");
}

// Chapter 12: if...else and else if Statements
var x = prompt("Where does the Pope live?");
var correctAnswer = "Vatican";

if (x === correctAnswer) {
  alert("Correct!");
} else if (x === "Rome") {
  alert("Incorrect but close");
} else {
  alert("Incorrect");
}

// Program 1: Logical AND (&&)

var weight = 320;
var time = 5;

if (weight > 300 && time < 6) {
  alert("Come to our tryout!");
} else {
  alert("Come to our cookout!");
}

// Program 2: Logical OR (||)

var SAT = 1100;
var avg = 1200;
var GPA = 3.2;
var sport = "cricket";

if (SAT > avg || GPA > 2.5 || sport === "football") {
  alert("Welcome to Bubba State!");
} else {
  alert("Have you looked into appliance repair?");
}

// Program 3: Combining Conditions with Parentheses ()

var age = 19;
var res = "U.S.";

if ((age > 65 || age < 21) && res === "U.S.") {
  alert("Qualified");
} else {
  alert("Not qualified");
}

