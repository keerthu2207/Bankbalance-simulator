let balance = 0;

function clearMessage() {
    document.getElementById("message").innerHTML = "";
}

function deposit() {

    let amount = Number(document.getElementById("amount").value);

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter a valid amount.");
        return;
    }

    balance += amount;

    alert("₹" + amount + " deposited successfully!");

    document.getElementById("amount").value = "";
}

function withdraw(){

    let amount = Number(document.getElementById("amount").value);

    if(amount <=0 || isNaN(amount)){
        alert("Please enter a valid amount.");
        return;
    }

    if(amount > balance){
        alert("Insufficient Balance!");
        return;
    }

    balance = balance - amount;

    alert("₹" + amount + " withdrawn successfully.");
}

function checkBalance(){

    document.getElementById("message").innerHTML =
    "Current Balance: ₹" + balance;
}