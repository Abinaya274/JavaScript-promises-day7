function login(){

    let username = prompt("Enter Username:");
    let password = prompt("Enter Password:");

    let output = document.getElementById("output");

    if(username === "admin"){

        if(password === "12345"){

            output.innerHTML = "✅ Welcome " + username;

        }
        else{

            output.innerHTML = "❌ Invalid Password";

        }

    }
    else{

        output.innerHTML = "❌ Invalid Username";

    }

}