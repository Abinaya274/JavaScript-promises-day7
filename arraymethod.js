function arrayMethods(){

    let fruits = ["Apple","Orange","Banana"];

    let output = document.getElementById("output");

    output.innerHTML = "";

    output.innerHTML += "<b>Original Array:</b> " + fruits + "<br><br>";

    // push()
    fruits.push("Mango");
    output.innerHTML += "<b>After push('Mango'):</b> " + fruits + "<br><br>";

    // pop()
    fruits.pop();
    output.innerHTML += "<b>After pop():</b> " + fruits + "<br><br>";

    // shift()
    fruits.shift();
    output.innerHTML += "<b>After shift():</b> " + fruits + "<br><br>";

    // unshift()
    fruits.unshift("Grapes");
    output.innerHTML += "<b>After unshift('Grapes'):</b> " + fruits + "<br><br>";

    // splice()
    fruits.splice(1,1,"Pineapple");
    output.innerHTML += "<b>After splice(1,1,'Pineapple'):</b> " + fruits + "<br><br>";

    // slice()
    let newFruits = fruits.slice(1,3);
    output.innerHTML += "<b>slice(1,3):</b> " + newFruits + "<br><br>";

    output.innerHTML += "<b>Final Array:</b> " + fruits;

}