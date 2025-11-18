import react from "react";

function ExpensesTable({ expenses, handleDeleteExpense }) {
    console.log("Expenses table --->", expenses);
    return (

        <div className='expenses-list'>{

            expenses?.map((expenses, index) => (
                <div key={index} className='expense-item'>
                    <button className="delete-button" onClick={() => handleDeleteExpense(expenses._id)}> X </button>

                    <div className='expenses-description'>{expenses.text}
                    </div>

                    <div className='expenses-amount' style={{ color: expenses.amount > 0 ? '#27ae69' : '#e74c3c' }}>
                        {expenses.amount}
                    </div>
                </div>
            ))
        }
        </div>

    )
}




export default ExpensesTable;