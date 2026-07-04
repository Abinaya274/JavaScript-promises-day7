let employees=[

{
id:101,
name:"Abinaya",
salary:30000
},

{
id:102,
name:"Ammu",
salary:45000
},

{
id:103,
name:"Vijay",
salary:60000
},

{
id:104,
name:"Vikram",
salary:75000
}

];

let output=document.getElementById("output");


// View Employees

function viewEmployees(){

output.innerHTML="<h2>Employees</h2>";

employees.forEach(emp=>{

output.innerHTML+=`
ID : ${emp.id}<br>
Name : ${emp.name}<br>
Salary : ₹${emp.salary}<br><hr>
`;

});

}


// Search

function searchEmployee(){

let id=Number(prompt("Enter Employee ID"));

let emp=employees.find(e=>e.id===id);

if(emp){

output.innerHTML=`
<h2>Employee Found</h2>

ID : ${emp.id}<br>
Name : ${emp.name}<br>
Salary : ₹${emp.salary}
`;

}
else{

output.innerHTML="Employee Not Found";

}

}


// Add Bonus

function addBonus(){

let bonus=5000;

let newSalary=employees.map(emp=>({

...emp,

salary:emp.salary+bonus

}));

output.innerHTML="<h2>Salary After Bonus</h2>";

newSalary.forEach(emp=>{

output.innerHTML+=`
${emp.name} - ₹${emp.salary}<br>
`;

});

}


// Highest Salary

function highestSalary(){

let max=employees.reduce((a,b)=>a.salary>b.salary?a:b);

output.innerHTML=`
Highest Salary<br><br>

${max.name}<br>

₹${max.salary}
`;

}


// Lowest Salary

function lowestSalary(){

let min=employees.reduce((a,b)=>a.salary<b.salary?a:b);

output.innerHTML=`
Lowest Salary<br><br>

${min.name}<br>

₹${min.salary}
`;

}


// Total Salary

function totalSalary(){

let total=employees.reduce((sum,e)=>sum+e.salary,0);

output.innerHTML=`
Total Salary

<h2>₹${total}</h2>
`;

}


// Filter

function salaryAbove40000(){

let filter=employees.filter(e=>e.salary>40000);

output.innerHTML="<h2>Salary Above ₹40,000</h2>";

filter.forEach(emp=>{

output.innerHTML+=`
${emp.name} - ₹${emp.salary}<br>
`;

});

}


// Report

function employeeReport(){

output.innerHTML="<h2>Employee Report</h2>";

employees.forEach(displayEmployee);

}

function displayEmployee(emp){

output.innerHTML+=`
ID : ${emp.id}<br>

Name : ${emp.name}<br>

Salary : ₹${emp.salary}<br><hr>
`;

}


// Date

function showDate(){

let date=new Date();

output.innerHTML=`
Current Date & Time

<h2>${date}</h2>
`;

}


// Fetch API

async function fetchEmployees(){

let response=await fetch("https://jsonplaceholder.typicode.com/users");

let data=await response.json();

output.innerHTML="<h2>Employee API Data</h2>";

data.forEach(user=>{

output.innerHTML+=`
${user.id} - ${user.name}<br>
`;

});

}


// Exit

function exitSystem(){

output.innerHTML="<h2>Thank You 😊</h2>";

}