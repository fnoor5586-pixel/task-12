//Total Cart Price
// function cartTotal(){
//     let item1 = Number(prompt("Enter the price of item1"));
//     let item2 = Number(prompt("Enter the price of item2"));
//     let item3 = Number(prompt("Enter the price of item3"));
    
//     let total = item1 + item2 + item3;
//     console.log("Total Cart Price= "+ total)
// }
// cartTotal()

// Discounted Price
//  function discountPrice(){
//     let price = Number(prompt("Enter price"));
//     let discount = price * 0.10;

//     let finalPrice = price - discount;
//      console.log("Discounted Price="+ finalPrice)
//  }
//  discountPrice()

//Bill With Tax
// function billWithTax(){
//     let price = Number ( prompt("Enter bill amount "));

//     let tax = price* 0.18;

//     let total = price + tax;

//     console.log("Total Bill With Tax="+ total)
// }
// billWithTax()

//BMI calculator
// function bmiCalculator(){
//     let weight = Number(prompt("Enter weight in kg"));
//     let height = Number(prompt("Enter height in meters"));

//     let bmi = weight / (height * height);

//     console.log("Your BMI=" + bmi);
// }
// bmiCalculator()

//Salary After Tax
// function salaryCalculator(){
//     let salary = Number(prompt("Enter monthly salary"));
//     let tax = salary*0.05;
//     let finalSalary = salary - tax;

//     console.log("Salary after tax =" + finalSalary)
// }
// salaryCalculator()

//Average Rating
// function averageRating(){
//     let r1 = Number(prompt("Rating 1"));
//     let r2 = Number(prompt("Rating 2"));
//     let r3 = Number(prompt("Rating 3"));
//     let r4 = Number(prompt("Rating 4"));
//     let r5 = Number(prompt("Rating 5"));

//     let avg = (r1+r2+r3+r4+r5)/5;

//     console.log("Average Rating ="+ avg)
// }
// averageRating()

//Delivery Charges
// function deliveryCharges(){
//     let order = Number(prompt("Enter order amount"));
//     if(order>100){
//         console.log("Free delivery");
//     }else{
//         console.log("Delivery Charges = 10")
//      }

// }
// deliveryCharges()

//Simple interest
// function simpleInterest(){
//     let p = Number(prompt("Enter Principal"));
//     let r = Number(prompt("Enter Rate"));
//     let t = Number(prompt("Enter Time"));

//     let si = (p*r*t)/100

//     console.log("Simple Interest=" + si)
// }
// simpleInterest()

//Remaining Balance
// function remainingBalance(){
//     let balance = Number(prompt("Enter balance"));
//     let withdraw = Number(prompt("Enter withdraw balance"));

//     let remaining = balance - withdraw;

//     console.log("Remaining Balance="+ remaining);
// }
// remainingBalance()

//Time Converter
// function timeConverter(){
//     let minutes = Number(prompt("Enter minutes"));
//     let hours = Math.floor(minutes/60);
//     let remainingMinutes = minutes%60;

//     console.log(hours +"hours and"+ remainingMinutes +"minutes")
// }
// timeConverter()

//IF ELSE SECTION

//Login System
// function loginSystem(){
//     let username = prompt("Enter username");
//     let password = prompt("Enter password");

//     if(username== "noor" && password == "1234"){
//         console.log("Login successful");
//     }else{
//         console.log("Invalid Login");
//     }
// }
// loginSystem()

// Age Restriction
function ageRestriction(){

let age = Number(prompt("Enter age"));

if(age >= 18){

console.log("Access Allowed");

}else{

console.log("Access Denied");

}

}
ageRestriction()


// Discount System
// function discountSystem(){

// let order = Number(prompt("Enter order amount"));

// if(order > 200){

// console.log("20% Discount");

// }else if(order > 100){

// console.log("10% Discount");

// }else{

// console.log("No Discount");

// }

// }
// discountSystem()


// 4 Grade Checker
// function gradeChecker(){

// let marks = Number(prompt("Enter marks"));

// if(marks >= 80){

// console.log("Grade A");

// }else if(marks >= 70){

// console.log("Grade B");

// }else if(marks >= 60){

// console.log("Grade C");

// }else{

// console.log("Fail");

// }

// }
// gradeChecker()


// 5 Weather Advisory
// function weatherAdvisory(){

// let weather = prompt("Enter weather (hot/cold/rainy)");

// if(weather == "hot"){

// console.log("Drink water and stay cool");

// }else if(weather == "cold"){

// console.log("Wear warm clothes");

// }else if(weather == "rainy"){

// console.log("Take an umbrella");

// }else{

// console.log("Weather not recognized");

// }

// }
// weatherAdvisory()