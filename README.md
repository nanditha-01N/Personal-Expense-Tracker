# Personal Expense Tracker (HTML + CSS + JavaScript)

A simple, modern **Personal Expense Tracker** built using only **HTML, CSS and Vanilla JavaScript**.  
All data is stored in the browser using **LocalStorage** – no backend required.

---

## 🎯 Features

- Add, edit and delete expenses  
- Fields: title, amount, date, category, payment mode, note  
- Monthly summary:
  - This month's total spending
  - Number of transactions
  - Highest single expense this month
- Filter by:
  - Category
  - Month / year
- Responsive, glassmorphism-style UI  
- Clean code structure – suitable for MCA / BCA / B.Tech mini-project

---

## 🗂 Project Structure

```bash
expense-tracker/
│── index.html      # Main UI
│── style.css       # Styling
│── script.js       # Logic + LocalStorage
│── README.md       # Documentation
```

---

## 🚀 How to Run

1. Download or clone this repository.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox).
3. Start adding your daily expenses.

> 💾 All the data is saved automatically in your browser (LocalStorage).  
> When you reopen the page in the same browser, your data will still be there.

---

## 📚 How it Works (Short Explanation for Viva)

- The project uses **HTML** to create the structure (form + table).  
- **CSS** is used to design a modern dashboard-style UI.  
- **JavaScript**:
  - Reads and writes expense data to `localStorage`.
  - Renders the expense table dynamically from an in-memory array.
  - Calculates monthly total, count and max expense.
  - Supports editing and deletion of individual expense entries.
  - Applies filters based on category and month.

---

## ✅ Possible Improvements

If you want to extend this project further:

- Add authentication + cloud storage using Firebase.
- Export expenses to CSV / Excel.
- Add charts (bar / pie chart for category-wise spending).
- Add custom monthly budget and show remaining amount.

---

## 👩‍💻 Author

Mini-project prepared for academic use.  
You can freely **fork**, **modify**, and **use** it in your portfolio or GitHub.

