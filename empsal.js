let employees = [
{
    name:"Abinaya",
    salary:30000
},
{
    name:"Vijay",
    salary:45000
},
{
    name:"Vikram",
    salary:60000
}
];

let output = document.getElementById("output");

// Show All Employees
function showEmployees(){

    output.innerHTML="<h2>All Employees</h2>";

    for(let i=0;i<employees.length;i++){

        output.innerHTML+=`
        <div class="employee">
        <b>Name:</b> ${employees[i].name}<br>
        <b>Salary:</b> ₹${employees[i].salary}
        </div>
        `;
    }
}

// Highest Salary
function highestSalary(){

    let highest=employees[0];

    for(let i=1;i<employees.length;i++){

        if(employees[i].salary>highest.salary){
            highest=employees[i];
        }

    }

    output.innerHTML=`
    <h2>Highest Salary</h2>

    <div class="employee">
    <b>Name:</b> ${highest.name}<br>
    <b>Salary:</b> ₹${highest.salary}
    </div>
    `;
}

// Lowest Salary
function lowestSalary(){

    let lowest=employees[0];

    for(let i=1;i<employees.length;i++){

        if(employees[i].salary<lowest.salary){
            lowest=employees[i];
        }

    }

    output.innerHTML=`
    <h2>Lowest Salary</h2>

    <div class="employee">
    <b>Name:</b> ${lowest.name}<br>
    <b>Salary:</b> ₹${lowest.salary}
    </div>
    `;
}

// Add Bonus
function addBonus(){

    output.innerHTML="<h2>Employees After ₹5000 Bonus</h2>";

    for(let i=0;i<employees.length;i++){

        let newSalary=employees[i].salary+5000;

        output.innerHTML+=`
        <div class="employee">
        <b>Name:</b> ${employees[i].name}<br>
        <b>New Salary:</b> ₹${newSalary}
        </div>
        `;
    }

}

// Total Salary
function totalSalary(){

    let total=0;

    for(let i=0;i<employees.length;i++){

        total+=employees[i].salary;

    }

    output.innerHTML=`
    <h2>Total Salary</h2>

    <div class="employee">
    Total Salary = ₹${total}
    </div>
    `;
}

// Employees Salary Above ₹40,000
function salaryAbove40000(){

    output.innerHTML="<h2>Employees Earning Above ₹40,000</h2>";

    let found=false;

    for(let i=0;i<employees.length;i++){

        if(employees[i].salary>40000){

            found=true;

            output.innerHTML+=`
            <div class="employee">
            <b>Name:</b> ${employees[i].name}<br>
            <b>Salary:</b> ₹${employees[i].salary}
            </div>
            `;
        }
    }

    if(!found){

        output.innerHTML+="No Employee Found";

    }

}