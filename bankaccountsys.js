let account = {
    name:"Abinaya",
    balance:50000
};

let output=document.getElementById("output");

function accountDetails(){

    output.innerHTML=`
    <h2>Account Details</h2>

    Name : ${account.name}<br>
    Balance : ₹${account.balance}
    `;
}

function deposit(){

    account.balance+=10000;

    output.innerHTML=`
    <h2>Deposit Successful</h2>

    ₹10,000 Deposited.<br><br>

    Current Balance : ₹${account.balance}
    `;
}

function withdraw(){

    account.balance-=5000;

    output.innerHTML=`
    <h2>Withdraw Successful</h2>

    ₹5,000 Withdrawn.<br><br>

    Current Balance : ₹${account.balance}
    `;
}

function currentBalance(){

    output.innerHTML=`
    <h2>Current Balance</h2>

    ₹${account.balance}
    `;
}

function checkBalance(){

    if(account.balance<20000){

        output.innerHTML=`
        <h2>Warning</h2>

        Balance is below ₹20,000.
        `;

    }
    else{

        output.innerHTML=`
        <h2>Status</h2>

        Balance is sufficient.
        `;

    }

}