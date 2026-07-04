function bookTicket(){

    let name = prompt("Enter Your Name:");

    let age = Number(prompt("Enter Your Age:"));

    let output = document.getElementById("output");

    if(age >= 18){

        let booking = confirm("Are you sure you want to book the movie ticket?");

        if(booking){

            output.innerHTML = `
            ✅ <br><br>
            Welcome <b>${name}</b><br><br>
            Your movie ticket has been booked successfully!
            `;

        }
        else{

            output.innerHTML = `
            ❌ <br><br>
            Ticket booking cancelled.
            `;

        }

    }
    else{

        output.innerHTML = `
        🚫 <br><br>
        Sorry <b>${name}</b>,<br><br>
        You are not allowed to watch this movie.
        `;

    }

}