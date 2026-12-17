
// ==================================
// دریافت عناصر HTML
// ==================================

const balanceForm = document.getElementById("balance-form");
const initialBalanceInput = document.getElementById("initial-balance");

const transactionForm = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const totalBalanceElement = document.getElementById("total-balance");
const totalIncomeElement = document.getElementById("total-income");
const totalExpenseElement = document.getElementById("total-expense");

const transactionList = document.getElementById("transaction-list");


// ==================================
// اطلاعات برنامه
// ==================================

let data = JSON.parse(localStorage.getItem("expenseData")) || {
    initialBalance: 0,
    transactions: []
};


// ==================================
// جداکننده سه رقمی هنگام تایپ
// ==================================

function formatInput(input) {

    input.addEventListener("input", function () {

        let value = this.value;

        value = value.replace(/,/g, "");
        value = value.replace(/\D/g, "");

        this.value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    });

}

formatInput(initialBalanceInput);
formatInput(amountInput);


// ==================================
// تبدیل مبلغ ورودی به عدد
// ==================================

function getNumber(value) {

    return Number(value.replace(/,/g, ""));

}


// ==================================
// نمایش مبلغ با جداکننده
// ==================================

function formatMoney(amount) {

    return amount.toLocaleString("en-US") + " تومان";

}


// ==================================
// ذخیره اطلاعات
// ==================================

function saveData() {

    localStorage.setItem("expenseData", JSON.stringify(data));

}


// ==================================
// محاسبه مجموع درآمد
// ==================================

function calculateIncome() {

    let total = 0;

    data.transactions.forEach(function (transaction) {

        if (transaction.type === "income") {
            total += transaction.amount;
        }

    });

    return total;

}


// ==================================
// محاسبه مجموع هزینه
// ==================================

function calculateExpense() {

    let total = 0;

    data.transactions.forEach(function (transaction) {

        if (transaction.type === "expense") {
            total += transaction.amount;
        }

    });

    return total;

}


// ==================================
// محاسبه موجودی فعلی
// ==================================

function calculateBalance() {

    return data.initialBalance +
        calculateIncome() -
        calculateExpense();

}


// ==================================
// به روزرسانی داشبورد
// ==================================

function updateDashboard() {

    totalBalanceElement.textContent =
        formatMoney(calculateBalance());

    totalIncomeElement.textContent =
        formatMoney(calculateIncome());

    totalExpenseElement.textContent =
        formatMoney(calculateExpense());

}


// ==================================
// نمایش تراکنش ها
// ==================================

function displayTransactions() {

    transactionList.innerHTML = "";

    if (data.transactions.length === 0) {

        transactionList.innerHTML =
            '<li class="empty-message">هنوز تراکنشی ثبت نشده است.</li>';

        return;
    }

    data.transactions.forEach(function (transaction, index) {

        const li = document.createElement("li");

        li.classList.add("transaction-item");

        const sign = transaction.type === "income" ? "+" : "-";

        const amountClass =
            transaction.type === "income" ? "income" : "expense";

        li.innerHTML = `
            <div class="transaction-info">
                <h4>${transaction.description}</h4>
                <small>
                    ${transaction.type === "income" ? "درآمد" : "هزینه"}
                </small>
            </div>

            <span class="transaction-amount ${amountClass}">
                ${sign} ${formatMoney(transaction.amount)}
            </span>

            <button class="delete-button" data-index="${index}">
                حذف
            </button>
        `;

        transactionList.appendChild(li);

    });

}


// ==================================
// ثبت موجودی اولیه
// ==================================

balanceForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let amount = getNumber(initialBalanceInput.value);

    if (amount <= 0) {
        alert("لطفاً موجودی اولیه معتبر وارد کنید.");
        return;
    }

    data.initialBalance = amount;

    saveData();
    updateDashboard();

    initialBalanceInput.value = "";

    alert("موجودی اولیه با موفقیت ثبت شد.");

});


// ==================================
// ثبت تراکنش جدید
// ==================================

transactionForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let description = descriptionInput.value.trim();

    let amount = getNumber(amountInput.value);

    let type = typeInput.value;

    if (description === "" || amount <= 0) {
        alert("لطفاً عنوان و مبلغ معتبر وارد کنید.");
        return;
    }

    let transaction = {
        description: description,
        amount: amount,
        type: type
    };

    data.transactions.push(transaction);

    saveData();

    updateDashboard();
    displayTransactions();

    transactionForm.reset();

});


// ==================================
// حذف تراکنش
// ==================================

transactionList.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-button")) {

        let index = Number(event.target.dataset.index);

        data.transactions.splice(index, 1);

        saveData();

        updateDashboard();
        displayTransactions();

    }

});


// ==================================
// نمایش اطلاعات هنگام باز شدن صفحه
// ==================================

updateDashboard();
displayTransactions();
