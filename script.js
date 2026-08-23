// Grab everything from our HTML page
const mortgageForm = document.getElementById('mortgage-form');
const emptyView = document.getElementById('empty-state');
const resultsView = document.getElementById('completed-state');
const amount = document.getElementById('amount');
const term = document.getElementById('term');
const rate1 = document.getElementById('rate');
const errorMsg = document.getElementsByClassName('error-msg');
const clearBtn = document.getElementById('clearBtn')


function Calculation(e) {

    e.preventDefault(); // Stop the page from reloading

    // Collect values from the inputs
    const principal = amount.value;
    const years = term.value;
    const rate2 = rate1.value;

    // Check fields and show/hide error messages
    let isValid = true;
    if (principal === "") {
        document.querySelector('#group-amount .error-msg').style.display = "block";
        isValid = false;
    } else {
        document.querySelector('#group-amount .error-msg').style.display = "none";
    }
    if (years === "") {
        document.querySelector('#group-term .error-msg').style.display = "block";
        isValid = false;
    } else {
        document.querySelector('#group-term .error-msg').style.display = "none";
    }
    if (rate2 === "") {
        document.querySelector('#group-rate .error-msg').style.display = "block";
        isValid = false;
    } else {
        document.querySelector('#group-rate .error-msg').style.display = "none";
    }
    // Stop execution if any field is empty
    if (!isValid) return;

    //  Transform annual values to monthly figures
    const monthlyRate = rate2 / 100 / 12;
    const totalMonths = years * 12;

    //  repayment formula
    const powerValue = (1 + monthlyRate) ** totalMonths;
    const monthlyPayment = principal * (monthlyRate * powerValue) / (powerValue - 1);
    const totalRepay = monthlyPayment * totalMonths;

    //put the calculated money text onto the screen
    document.getElementById('monthly-result').textContent = "£" + monthlyPayment.toFixed(2); // rounds number to second decimal place
    document.getElementById('total-result').textContent = "£" + totalRepay.toFixed(2);

    // 7. Hide the empty state and reveal the real results panel
    emptyView.classList.add('hidden');
    resultsView.classList.remove('hidden');

}

//Run the calculation when the form is submitted
mortgageForm.addEventListener('submit', Calculation);

// Need to Fix
clearBtn.addEventListener('click', clearFunction());

function clearFunction() {

    mortgageForm.reset();
    amount.value = "";
    term.value = "";
    rate1.value = "";

    return;
}

//ClearAll Button

clearBtn.onclick = function () {
    clearFunction();
    resultsView.classList.add('hidden');
    emptyView.classList.remove('hidden');
};