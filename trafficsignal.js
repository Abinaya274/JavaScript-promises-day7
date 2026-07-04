function checkSignal(){

    let signal = document.getElementById("signal").value;
    let output = document.getElementById("output");

    switch(signal){

        case "Red":
            output.innerHTML = "🛑 Stop";
            output.style.color = "red";
            break;

        case "Yellow":
            output.innerHTML = "🟡 Ready";
            output.style.color = "orange";
            break;

        case "Green":
            output.innerHTML = "🟢 Go";
            output.style.color = "green";
            break;

        default:
            output.innerHTML = "Please Select a Signal";
            output.style.color = "black";
    }

}