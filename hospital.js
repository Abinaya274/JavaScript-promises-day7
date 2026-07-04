function appointment(){

    let token = Number(prompt(
`🏥 Hospital Appointment

Enter Token Number

1 - Doctor A
2 - Doctor B
3 - Doctor C`));

    let output = document.getElementById("output");

    switch(token){

        case 1:
            output.innerHTML = `
            👨‍⚕️ Appointment Confirmed<br><br>
            Doctor Assigned: <b>Doctor A</b>
            `;
            break;

        case 2:
            output.innerHTML = `
            👩‍⚕️ Appointment Confirmed<br><br>
            Doctor Assigned: <b>Doctor B</b>
            `;
            break;

        case 3:
            output.innerHTML = `
            🩺 Appointment Confirmed<br><br>
            Doctor Assigned: <b>Doctor C</b>
            `;
            break;

        default:
            output.innerHTML = `
            ❌ Invalid Token Number!<br><br>
            Please enter 1, 2, or 3.
            `;
    }

}