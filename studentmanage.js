let students = [
{
    name:"Abinaya",
    id:101,
    mark:85
},
{
    name:"Vijay",
    id:102,
    mark:45
},
{
    name:"Vikram",
    id:103,
    mark:25
}
];

let output = document.getElementById("output");

// Print All Students
function printStudents(){

    output.innerHTML = "<h3>All Students</h3>";

    for(let i=0;i<students.length;i++){

        output.innerHTML += `
        <div class="student">
            <b>Name :</b> ${students[i].name}<br>
            <b>ID :</b> ${students[i].id}<br>
            <b>Mark :</b> ${students[i].mark}
        </div>
        `;
    }

}

// Print Student Names
function printNames(){

    output.innerHTML="<h3>Student Names</h3>";

    for(let i=0;i<students.length;i++){

        output.innerHTML += `
        <div class="student">
        ${students[i].name}
        </div>
        `;
    }

}

// Find Student ID 102
function findStudent(){

    output.innerHTML="<h3>Student Details</h3>";

    let found = false;

    for(let i=0;i<students.length;i++){

        if(students[i].id===102){

            output.innerHTML += `
            <div class="student">
            <b>Name :</b> ${students[i].name}<br>
            <b>ID :</b> ${students[i].id}<br>
            <b>Mark :</b> ${students[i].mark}
            </div>
            `;

            found=true;
        }

    }

    if(found===false){
        output.innerHTML+="Student Not Found";
    }

}

// Passed Students
function passedStudents(){

    output.innerHTML="<h3>Passed Students</h3>";

    for(let i=0;i<students.length;i++){

        if(students[i].mark>=35){

            output.innerHTML += `
            <div class="student">
            ${students[i].name} - ${students[i].mark}
            </div>
            `;

        }

    }

}

// Count Students
function countStudents(){

    output.innerHTML=`
    <h3>Total Students</h3>
    <div class="student">
    Total Students : ${students.length}
    </div>
    `;

}