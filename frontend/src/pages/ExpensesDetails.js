import react from 'react'

function ExpenseDetails({ incomeAmount, expenseAmount }) {
    console.log(incomeAmount, expenseAmount);
    return (


        <div>

            <div>
                Your blance is {incomeAmount - expenseAmount}
            </div>
            <div className='amount-container'>
                Income:-
                <span className='income-amount'>{incomeAmount}</span>

                Expense:-
                <span className='expense-amount'>{expenseAmount}</span>

            </div>

        </div>



    )


}

export default ExpenseDetails


