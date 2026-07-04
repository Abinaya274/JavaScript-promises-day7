let employees=[
{name:"A",salary:20000},
{name:"B",salary:35000},
{name:"C",salary:50000},
{name:"D",salary:70000}
];

function showResults(){

let output=document.getElementById("output");

output.innerHTML="";

// map()
let increase=employees.map(emp=>({
name:emp.name,
salary:emp.salary+5000
}));

output.innerHTML+="<h3>map()</h3>";
increase.forEach(emp=>{
output.innerHTML+=`${emp.name} - ₹${emp.salary}<br>`;
});

// filter()
let filterSalary=employees.filter(emp=>emp.salary>30000);

output.innerHTML+="<h3>filter()</h3>";

filterSalary.forEach(emp=>{
output.innerHTML+=`${emp.name} - ₹${emp.salary}<br>`;
});

// find()

let findSalary=employees.find(emp=>emp.salary===50000);

output.innerHTML+="<h3>find()</h3>";

output.innerHTML+=`${findSalary.name} - ₹${findSalary.salary}<br>`;

// reduce()

let total=employees.reduce((sum,emp)=>sum+emp.salary,0);

output.innerHTML+="<h3>reduce()</h3>";

output.innerHTML+=`Total Salary : ₹${total}<br>`;

// some()

let some=employees.some(emp=>emp.salary>60000);

output.innerHTML+="<h3>some()</h3>";

output.innerHTML+=`${some}<br>`;

// every()

let every=employees.every(emp=>emp.salary>15000);

output.innerHTML+="<h3>every()</h3>";

output.innerHTML+=`${every}`;

}