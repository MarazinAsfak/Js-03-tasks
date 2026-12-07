// 5. Course Selection System
// let age = 21;
// let qulification = "Degree";
// let programmingExperience = false;
// let budget = 75000;

// // below the conditional and nested
// if(age >=16){
//  if(qulification === "A/L" || qulification === "Degree" && programmingExperience === true && budget == 75000){
//   console.log("allow Advanced Programming");
//  }
//  else if(qulification === "A/L" || qulification=== "Degree"  && programmingExperience === false && budget == 75000){
//     console.log("Allow Enter the course but Programming Expirenece poor!");
//  }
//  else if(age >=18 && qulification === "O/L"  && programmingExperience === true && budget == 75000){
//     console.log("This O/L student can join the course");
//  }
//  else if(age >=18 && qulification === "O/L"  && programmingExperience === false && budget == 75000){
//     console.log("this O/L student can join the course but poor programming Exprience!");
//  }
// }
// else{
//     console.log("Rejected!");
// }

// 6th Student Ranking System
// let student1 =20;
// let student2 =140;
// let student3 =130;

// let highest = Math.max(student1,student2,student3);
//  console.log("this is highest mark :- "+highest);

//  let lower = Math.min(student1,student2,student3);
//  console.log("this is lower mark :- "+lower);

//  let average = (student1 + student2 + student3);
//  let finalaverage = average/3;
//  console.log("this is Average mark :- "+finalaverage);

// // into the logical part
//  if(student1 == student2){
//    console.log("student 1 and student 2 got the equal mark tie:-"+ student1);
//  }
//  else if(student2 == student3){
//    console.log("Student 2 and student 3 got the equal mark tie :-"+ student2);
//  }
//  else if(student1 == student3){
//    console.log("Student 1 and student 3 got the equal mark tie :-"+ student1);
//  }
// //  here the finished the equal mark concepts
// else if(highest>=90){
//    console.log(" “Outstanding Class Performance” :- " + highest );
// }
// else if(lower<=40 ){
//    console.log("“Class Needs Improvement” :- " + lower);
// };

// 7th  Banking & Financial Systems
let isAccountActive = true;
let dailyLimit = 200000;
let withdrawalAmount = 450000;
let accountBalnce = 0;

let finnalAmount = accountBalnce - withdrawalAmount;
// console.log(finnalAmount);

// nested if condition
if (isAccountActive === true) {
  if (withdrawalAmount <=dailyLimit ) {

    if (withdrawalAmount <= accountBalnce) {
      console.log(
        `You can get your money :- ${withdrawalAmount} /- thank you! your balance ${finnalAmount}/-`,
      );
    } else if (withdrawalAmount > accountBalnce) {
      console.log(
        `Your can not get the moneny more then your Bank Balance because it's your current Bank balance ${accountBalnce} /-`,
      );
    } else if (accountBalnce <= 1000) {
      console.log(`low-balance warning ${accountBalnce}/-`);
    }
  } else {
    console.log(`You can not get the money more then you daily limit :- ${dailyLimit} /-`);
  }

}
 else {
  console.log("Your Account is inactive so you can go home!");
}

// then move next 