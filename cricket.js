let score = [10,25,40,60,80,100];

let output = document.getElementById("output");

// Highest Score
function highestScore(){

    let highest = score[0];

    for(let i=1;i<score.length;i++){

        if(score[i] > highest){

            highest = score[i];

        }

    }

    output.innerHTML = `
    🏆 Highest Score <br><br>
    ${highest}
    `;

}

// Lowest Score
function lowestScore(){

    let lowest = score[0];

    for(let i=1;i<score.length;i++){

        if(score[i] < lowest){

            lowest = score[i];

        }

    }

    output.innerHTML = `
    🥎 Lowest Score <br><br>
    ${lowest}
    `;

}

// Total Score
function totalScore(){

    let total = 0;

    for(let i=0;i<score.length;i++){

        total += score[i];

    }

    output.innerHTML = `
    📊 Total Score <br><br>
    ${total}
    `;

}

// Average Score
function averageScore(){

    let total = 0;

    for(let i=0;i<score.length;i++){

        total += score[i];

    }

    let average = total / score.length;

    output.innerHTML = `
    ⭐ Average Score <br><br>
    ${average}
    `;

}