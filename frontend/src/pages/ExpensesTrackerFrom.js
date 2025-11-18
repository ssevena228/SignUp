
import React, { useState } from 'react';
import { handleError } from '../util';

function ExpensesTrackerFrom({ addExpenses }) {

    const [expenseInfo, setExpenseInfo] = useState({
        text: "",
        amount: ""
    })


    const handleChange = (e) => {
        console.log(e.target);
        const { name, value } = e.target;
        console.log(name, value);
        const copyExpensesInfo = {
            ...expenseInfo
        };
        copyExpensesInfo[name] = value;
        setExpenseInfo(copyExpensesInfo);
    }


    const handleExpense = async (e) => {
        e.preventDefault();
        // console.log(addExpenses);
        const { text, amount } = expenseInfo;
        if (!text || !amount) {
            return handleError("All Fields Are require");
        }

        setTimeout(() => { setExpenseInfo({ 'text': '', 'amount': '' }); }, 1000)
        addExpenses(expenseInfo);
    }
    return (

        <div className="container" >
            <h1>Expenses Tracker From</h1>
            <form onSubmit={handleExpense}>
                <div>
                    <label htmlFor="text">Text</label>
                    <input
                        onChange={handleChange}
                        id="text"
                        type="text"
                        name="text"
                        placeholder="write your text"
                        value={expenseInfo.text}
                    />
                </div>
                <div>
                    <label htmlFor="amount">
                        Amount
                    </label>
                    <input
                        onChange={handleChange}
                        type="number"
                        name="amount"
                        placeholder="Enter your amount"
                        value={expenseInfo.amount}
                    />

                </div>
                <button >Add Expenses</button>





            </form>
        </div>

    )
}


export default ExpensesTrackerFrom;


