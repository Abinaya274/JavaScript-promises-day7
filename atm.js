let balance = 50000;

function atmMenu(){

    let choice = Number(prompt(
`🏧 ATM MENU

1. Balance
2. Deposit
3. Withdraw
4. Exit

Enter your choice:`));

    let output = document.getElementById("output");

    switch(choice){

        case 1:
            output.innerHTML = `
            <h2>Balance Enquiry</h2>
            Current Balance: ₹${balance}
            `;
            break;

        case 2:

            let deposit = Number(prompt("Enter Deposit Amount"));

            balance += deposit;

            output.innerHTML = `
            <h2>Deposit Successful</h2>
            Deposited: ₹${deposit}<br><br>
            Current Balance: ₹${balance}
            `;
            break;

        case 3:

            let withdraw = Number(prompt("Enter Withdraw Amount"));

            if(withdraw <= balance){

                balance -= withdraw;

                output.innerHTML = `
                <h2>Withdrawal Successful</h2>
                Withdrawn: ₹${withdraw}<br><br>
                Current Balance: ₹${balance}
                `;

            }else{

                output.innerHTML = `
                <h2 style="color:red;">
                Insufficient Balance
                </h2>
                `;
            }

            break;

        case 4:

            output.innerHTML = `
            <h2>👋 Thank You!</h2>
            Visit Again.
            `;
            break;

        default:

            output.innerHTML = `
            <h2 style="color:red;">
            Invalid Choice
            </h2>
            `;
    }

}