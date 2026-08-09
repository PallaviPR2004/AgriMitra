// ========================================
// AgriMitra Expense Tracker
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("date").valueAsDate = new Date();

    loadExpenses();

});


// ========================================
// Language Messages
// ========================================

function getMessages() {

    const lang = localStorage.getItem("languages") || "en";

    const messages = {

        en: {
            fill: "Please fill all fields.",
            empty: "No expenses added.",
            delete: "Delete",
            confirm: "Delete this expense?"
        },

        hi: {
            fill: "कृपया सभी फ़ील्ड भरें।",
            empty: "कोई खर्च नहीं जोड़ा गया।",
            delete: "हटाएँ",
            confirm: "क्या आप यह खर्च हटाना चाहते हैं?"
        }

    };

    return messages[lang] || messages.en;
}


// ========================================
// Add Expense
// ========================================

async function addExpense() {

    const msg = getMessages();

    const category = document.getElementById("category").value;
    const amount = document.getElementById("amount").value.trim();
    const date = document.getElementById("date").value;

    if (amount === "" || date === "") {

        alert(msg.fill);

        return;
    }

    try {

        const response = await fetch("/add-expense", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                category: category,
                amount: parseFloat(amount),
                date: date

            })

        });

        const result = await response.json();

        if (result.success) {

            // Clear amount field
            document.getElementById("amount").value = "";

            // Reset date
            document.getElementById("date").valueAsDate = new Date();

            // Reload expenses
            loadExpenses();

            // SUCCESS POPUP REMOVED
            // No alert here

        } else {

            alert(result.message);

        }

    } catch (err) {

        console.error(err);

        alert("Server Error");

    }

}


// ========================================
// Load Expenses
// ========================================

async function loadExpenses() {

    const msg = getMessages();

    try {

        const response = await fetch("/get-expenses");

        const expenses = await response.json();

        const expenseList = document.getElementById("expenseList");
        const total = document.getElementById("total");

        expenseList.innerHTML = "";

        let totalAmount = 0;

        if (expenses.length === 0) {

            expenseList.innerHTML = `<li>${msg.empty}</li>`;

            total.innerHTML = "0";

            return;

        }

        expenses.forEach(expense => {

            totalAmount += Number(expense.amount);

            expenseList.innerHTML += `

                <li>

                    <strong>${expense.category}</strong><br>

                    ₹${expense.amount}<br>

                    📅 ${expense.date}

                    <br><br>

                    <button
                        class="delete-btn"
                        onclick="deleteExpense(${expense.id})">

                        ${msg.delete}

                    </button>

                </li>

            `;

        });

        total.innerHTML = totalAmount.toFixed(2);

    } catch (err) {

        console.error(err);

    }

}


// ========================================
// Delete Expense
// ========================================

async function deleteExpense(id) {

    const msg = getMessages();

    if (!confirm(msg.confirm)) return;

    try {

        await fetch(`/delete-expense/${id}`, {

            method: "POST"

        });

        loadExpenses();

    } catch (err) {

        console.error(err);

    }

}