/*=====================================================
                DOM ELEMENTS
======================================================*/

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const savingEl = document.getElementById("saving");
const tableBody = document.getElementById("transactionTable");


/*=====================================================
                FAKE USERS
======================================================*/

const users = [
    "Aarav",
    "Vivaan",
    "Aditya",
    "Kabir",
    "Rohan",
    "Priya",
    "Ananya",
    "Sneha",
    "Rahul",
    "Sahil",
    "Aisha",
    "Neha",
    "Arjun",
    "Meera",
    "Karan",
    "Ishita",
    "Riya",
    "Dev",
    "Krishna",
    "Ankit"
];


/*=====================================================
                CATEGORIES
======================================================*/

const categories = [
    "Shopping",
    "Food",
    "Investment",
    "Salary",
    "Travel",
    "Medical",
    "Bills",
    "Transfer",
    "Freelancing",
    "Entertainment"
];


/*=====================================================
                STATUS
======================================================*/

const statusList = [
    "Completed",
    "Pending",
    "Failed"
];


/*=====================================================
                PROFILE IMAGES
======================================================*/

const profileImages = [];

for(let i = 1; i <= 70; i++){

    profileImages.push(
        `https://i.pravatar.cc/150?img=${i}`
    );

}


/*=====================================================
                TRANSACTIONS
======================================================*/

let transactions = [];


/*=====================================================
                RANDOM INTEGER
======================================================*/

function random(min, max){

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}


/*=====================================================
                RANDOM ARRAY ITEM
======================================================*/

function randomItem(arr){

    return arr[
        random(0, arr.length - 1)
    ];

}


/*=====================================================
                RANDOM DATE
======================================================*/

function randomDate(){

    const month =
        random(1,12)
        .toString()
        .padStart(2,"0");

    const day =
        random(1,28)
        .toString()
        .padStart(2,"0");

    return `${day}/${month}/2026`;

}


/*=====================================================
                RANDOM AMOUNT
======================================================*/

function randomAmount(){

    return random(
        500,
        50000
    );

}


/*=====================================================
                TRANSACTION TYPE
======================================================*/

function randomType(){

    return Math.random() > .45
        ? "income"
        : "expense";

}


/*=====================================================
                CURRENCY FORMATTER
======================================================*/

function money(value){

    return value.toLocaleString(
        "en-IN",
        {
            style:"currency",
            currency:"INR",
            maximumFractionDigits:0
        }
    );

}


/*=====================================================
                CREATE ONE TRANSACTION
======================================================*/

function createTransaction(){

    const type = randomType();

    return{

        id:Date.now() + Math.random(),

        name:randomItem(users),

        image:randomItem(profileImages),

        date:randomDate(),

        category:randomItem(categories),

        status:randomItem(statusList),

        amount:randomAmount(),

        type:type

    };

}


/*=====================================================
                GENERATE 120 FAKE TRANSACTIONS
======================================================*/

for(let i=0;i<120;i++){

    transactions.push(

        createTransaction()

    );

}


/*=====================================================
                SORT NEWEST FIRST
======================================================*/

transactions.reverse();


/*=====================================================
                CHECK DATA
======================================================*/

console.log(transactions);


/*=====================================================
                TOTAL CALCULATIONS
======================================================*/

function calculateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    const balance = income - expense;
    const saving = balance * 0.30;

    return {
        income,
        expense,
        balance,
        saving
    };

}


/*=====================================================
                UPDATE DASHBOARD
======================================================*/

function updateDashboard() {

    const data = calculateSummary();

    balanceEl.textContent = money(data.balance);

    incomeEl.textContent = money(data.income);

    expenseEl.textContent = money(data.expense);

    savingEl.textContent = money(data.saving);

}


/*=====================================================
                STATUS CLASS
======================================================*/

function getStatusClass(status) {

    switch (status.toLowerCase()) {

        case "completed":
            return "completed";

        case "pending":
            return "pending";

        case "failed":
            return "failed";

        default:
            return "";

    }

}


/*=====================================================
                AMOUNT CLASS
======================================================*/

function getAmountClass(type) {

    return type === "income"
        ? "amount-income"
        : "amount-expense";

}


/*=====================================================
                AMOUNT SIGN
======================================================*/

function amountSign(type) {

    return type === "income"
        ? "+"
        : "-";

}


/*=====================================================
                CREATE TABLE ROW
======================================================*/

function createRow(transaction) {

    const tr = document.createElement("tr");

    tr.innerHTML = `

<td data-label="User">

<div class="user-cell">

<img src="${transaction.image}" alt="${transaction.name}">

<div>

<h4>${transaction.name}</h4>

<p>${transaction.category}</p>

</div>

</div>

</td>

<td data-label="Date">
${transaction.date}
</td>

<td data-label="Category">
${transaction.category}
</td>

<td data-label="Status">

<span class="status ${getStatusClass(transaction.status)}">

${transaction.status}

</span>

</td>

<td data-label="Amount"
class="${getAmountClass(transaction.type)}">

${amountSign(transaction.type)}
${money(transaction.amount)}

</td>

`;

    return tr;

}


/*=====================================================
                CLEAR TABLE
======================================================*/

function clearTable() {

    tableBody.innerHTML = "";

}

/*=====================================================
                RENDER TRANSACTIONS
======================================================*/

function renderTransactions(limit = transactions.length) {

    clearTable();

    const recentTransactions = transactions.slice(0, limit);

    recentTransactions.forEach(transaction => {

        const row = createRow(transaction);

        tableBody.appendChild(row);

    });

}


/*=====================================================
                REFRESH DASHBOARD
======================================================*/

function refreshDashboard() {

    updateDashboard();

    renderTransactions(15);   // Show latest 15 transactions

}


/*=====================================================
                SORT TRANSACTIONS
======================================================*/

function sortTransactions() {

    transactions.sort((a, b) => b.id - a.id);

}


/*=====================================================
                ADD NEW TRANSACTION
======================================================*/

function addTransaction(transaction) {

    transactions.unshift(transaction);

    refreshDashboard();

}


/*=====================================================
                REMOVE TRANSACTION
======================================================*/

function removeTransaction(id) {

    transactions = transactions.filter(

        transaction => transaction.id !== id

    );

    refreshDashboard();

}


/*=====================================================
                GENERATE RANDOM TRANSACTION
======================================================*/

function generateRandomTransaction() {

    addTransaction(

        createTransaction()

    );

}


/*=====================================================
                UPDATE EVERY 20 SECONDS
======================================================*/

setInterval(() => {

    generateRandomTransaction();

}, 20000);


/*=====================================================
                WINDOW LOAD
======================================================*/

window.addEventListener("load", () => {

    sortTransactions();

    refreshDashboard();

});


/*=====================================================
                DEBUG INFO
======================================================*/

console.log("NeoBank Dashboard Loaded");

console.log("Transactions:", transactions.length);

console.table(transactions.slice(0, 10));

/*=====================================================
                MONTHLY OVERVIEW CHART
======================================================*/

const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
];

/*=====================================================
                MONTHLY DATA
======================================================*/

function generateMonthlyData() {

    const income = [];
    const expense = [];

    for (let i = 0; i < 12; i++) {

        income.push(random(60000, 180000));

        expense.push(random(25000, 110000));

    }

    return {
        income,
        expense
    };

}

const monthlyData = generateMonthlyData();

/*=====================================================
                OVERVIEW CHART
======================================================*/

const overviewCanvas = document.getElementById("overviewChart");

let overviewChart;

/*=====================================================
                CREATE OVERVIEW CHART
======================================================*/

function createOverviewChart() {

    if (!overviewCanvas) return;

    overviewChart = new Chart(overviewCanvas, {

        type: "line",

        data: {

            labels: monthNames,

            datasets: [

                {
                    label: "Income",

                    data: monthlyData.income,

                    borderColor: "#2563eb",

                    backgroundColor: "rgba(37,99,235,.18)",

                    borderWidth: 3,

                    fill: true,

                    tension: .4,

                    pointRadius: 5,

                    pointHoverRadius: 8

                },

                {
                    label: "Expense",

                    data: monthlyData.expense,

                    borderColor: "#ef4444",

                    backgroundColor: "rgba(239,68,68,.12)",

                    borderWidth: 3,

                    fill: true,

                    tension: .4,

                    pointRadius: 5,

                    pointHoverRadius: 8

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            interaction: {

                intersect: false,

                mode: "index"

            },

            plugins: {

                legend: {

                    position: "top",

                    labels: {

                        usePointStyle: true,

                        padding: 20,

                        font: {

                            size: 13,

                            weight: "600"

                        }

                    }

                },

                tooltip: {

                    callbacks: {

                        label(context) {

                            return (
                                context.dataset.label +
                                ": " +
                                money(context.parsed.y)
                            );

                        }

                    }

                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    ticks: {

                        callback(value) {

                            return "₹" + (value / 1000) + "K";

                        }

                    },

                    grid: {

                        color: "rgba(0,0,0,.05)"

                    }

                },

                x: {

                    grid: {

                        display: false

                    }

                }

            }

        }

    });

}

/*=====================================================
                UPDATE CHART DATA
======================================================*/

function updateOverviewChart() {

    monthlyData.income =
        monthlyData.income.map(() =>
            random(60000, 180000)
        );

    monthlyData.expense =
        monthlyData.expense.map(() =>
            random(25000, 110000)
        );

    overviewChart.data.datasets[0].data =
        monthlyData.income;

    overviewChart.data.datasets[1].data =
        monthlyData.expense;

    overviewChart.update();

}

/*=====================================================
                AUTO REFRESH
======================================================*/

setInterval(() => {

    if (overviewChart) {

        updateOverviewChart();

    }

}, 30000);

/*=====================================================
                INITIALIZE
======================================================*/

createOverviewChart();

/*=====================================================
                EXPENSE CATEGORY CHART
======================================================*/

const expenseCanvas = document.getElementById("expenseChart");

let expenseChart;

/*=====================================================
                CATEGORY DATA
======================================================*/

function generateExpenseCategoryData() {

    return {
        labels: [
            "Food",
            "Shopping",
            "Travel",
            "Bills",
            "Medical",
            "Investment"
        ],

        values: [
            random(8000, 30000),
            random(12000, 45000),
            random(6000, 25000),
            random(7000, 18000),
            random(5000, 15000),
            random(9000, 35000)
        ]
    };

}

let expenseCategoryData = generateExpenseCategoryData();

/*=====================================================
                CREATE DOUGHNUT CHART
======================================================*/

function createExpenseChart() {

    if (!expenseCanvas) return;

    expenseChart = new Chart(expenseCanvas, {

        type: "doughnut",

        data: {

            labels: expenseCategoryData.labels,

            datasets: [

                {

                    data: expenseCategoryData.values,

                    backgroundColor: [

                        "#2563eb",
                        "#22c55e",
                        "#f59e0b",
                        "#ef4444",
                        "#8b5cf6",
                        "#06b6d4"

                    ],

                    borderWidth: 0,

                    hoverOffset: 18,

                    borderRadius: 8

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            cutout: "70%",

            animation: {

                animateRotate: true,

                animateScale: true

            },

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        usePointStyle: true,

                        padding: 18,

                        font: {

                            size: 13,

                            weight: "600"

                        }

                    }

                },

                tooltip: {

                    callbacks: {

                        label(context) {

                            return `${context.label}: ${money(context.parsed)}`;

                        }

                    }

                }

            }

        }

    });

}

/*=====================================================
                UPDATE DOUGHNUT CHART
======================================================*/

function updateExpenseChart() {

    expenseCategoryData = generateExpenseCategoryData();

    expenseChart.data.labels =
        expenseCategoryData.labels;

    expenseChart.data.datasets[0].data =
        expenseCategoryData.values;

    expenseChart.update();

}

/*=====================================================
                TOTAL EXPENSE
======================================================*/

function getTotalExpense() {

    return expenseCategoryData.values.reduce(

        (sum, value) => sum + value,

        0

    );

}

/*=====================================================
                LOG EXPENSE SUMMARY
======================================================*/

console.log(

    "Expense Total:",

    money(getTotalExpense())

);

/*=====================================================
                AUTO UPDATE
======================================================*/

setInterval(() => {

    if (expenseChart) {

        updateExpenseChart();

    }

}, 30000);

/*=====================================================
                INITIALIZE CHART
======================================================*/

createExpenseChart();

/*=====================================================
                OPTIONAL:
                UPDATE BOTH CHARTS TOGETHER
======================================================*/

function refreshCharts() {

    if (overviewChart) {

        updateOverviewChart();

    }

    if (expenseChart) {

        updateExpenseChart();

    }

}

/*=====================================================
                MANUAL REFRESH (Console)
======================================================*/

window.refreshCharts = refreshCharts;


/*=====================================================
                PART 3A
        SEARCH + DARK MODE + NOTIFICATIONS
======================================================*/

/*=====================================================
                DOM ELEMENTS
======================================================*/

const searchInput =
    document.querySelector(".search-box input");

const themeBtn =
    document.getElementById("themeBtn");

const notificationBtn =
    document.querySelector(".notification");

const notificationDot =
    document.querySelector(".dot");


/*=====================================================
                DARK MODE
======================================================*/

const THEME_KEY = "neoBankTheme";

/* Load saved theme */

(function loadTheme(){

    const savedTheme =
        localStorage.getItem(THEME_KEY);

    if(savedTheme === "dark"){

        document.body.classList.add("dark");

        themeBtn.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;

    }

})();

/* Toggle Theme */

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    const isDark =
        document.body.classList.contains("dark");

    themeBtn.innerHTML = isDark
        ? `<i class="fa-solid fa-sun"></i>`
        : `<i class="fa-solid fa-moon"></i>`;

    localStorage.setItem(

        THEME_KEY,

        isDark ? "dark" : "light"

    );

});


/*=====================================================
                SEARCH TRANSACTIONS
======================================================*/

function filterTransactions(keyword){

    keyword = keyword.toLowerCase().trim();

    clearTable();

    const filtered = transactions.filter(transaction=>{

        return (

            transaction.name
            .toLowerCase()
            .includes(keyword)

            ||

            transaction.category
            .toLowerCase()
            .includes(keyword)

            ||

            transaction.status
            .toLowerCase()
            .includes(keyword)

            ||

            transaction.date
            .includes(keyword)

        );

    });

    if(filtered.length===0){

        tableBody.innerHTML=`

<tr>

<td colspan="5"
style="
padding:40px;
text-align:center;
font-weight:600;
color:#64748b;
">

No transactions found

</td>

</tr>

`;

        return;

    }

    filtered.forEach(transaction=>{

        tableBody.appendChild(

            createRow(transaction)

        );

    });

}


/* Live Search */

searchInput.addEventListener("input",e=>{

    const value = e.target.value;

    if(value===""){

        renderTransactions(15);

    }

    else{

        filterTransactions(value);

    }

});


/*=====================================================
                NOTIFICATIONS
======================================================*/

let unreadNotifications = 3;

function updateNotificationBadge(){

    if(unreadNotifications<=0){

        notificationDot.style.display="none";

    }

    else{

        notificationDot.style.display="block";

    }

}

notificationBtn.addEventListener("click",()=>{

    alert(

`Notifications

• Salary Credited

• Electricity Bill Paid

• New Cashback Received`

    );

    unreadNotifications = 0;

    updateNotificationBadge();

});

updateNotificationBadge();


/*=====================================================
                KEYBOARD SHORTCUTS
======================================================*/

document.addEventListener("keydown",(e)=>{

    /* CTRL + D = Toggle Theme */

    if(e.ctrlKey && e.key==="d"){

        e.preventDefault();

        themeBtn.click();

    }

    /* CTRL + F = Search */

    if(e.ctrlKey && e.key==="f"){

        e.preventDefault();

        searchInput.focus();

    }

});


/*=====================================================
                ESC CLEAR SEARCH
======================================================*/

searchInput.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        searchInput.value="";

        renderTransactions(15);

        searchInput.blur();

    }

});


/*=====================================================
                SMALL WELCOME MESSAGE
======================================================*/

setTimeout(()=>{

    console.log(

        "%cWelcome to NeoBank Dashboard",

        "color:#2563eb;font-size:18px;font-weight:bold;"

    );

},500);

