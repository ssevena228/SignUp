
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../util";
import { ToastContainer } from "react-toastify";
import ExpensesTable from "./ExpensesTable";
import ExpensesTrackerFrom from "./ExpensesTrackerFrom";
import ExpenseDetails from "./ExpensesDetails";

function Home() {

    const navigate = useNavigate();
    const [loggedInUser, setLoggedInUser] = useState();
    //const [products, setproducts] = useState();
    const [expenses, setExpenses] = useState([]);

    const [expenseAmt, setExpenseAmt] = useState(0);
    const [incomAmt, setincomAmt] = useState(0)


    useEffect(() => {
        setLoggedInUser(localStorage.getItem('loggedInUser'))

    }, [])

    useEffect(() => {

        const amounts = expenses.map((item) => item.amount);

        console.log(amounts);
        setincomAmt(amounts);

        const income = amounts.filter(item => item > 0)
            .reduce((acc, item) => (acc += item), 0);
        console.log('income:', income)
        setincomAmt(income);

        const exp = amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1;
        console.log("expenses: ", exp)
        setExpenseAmt(exp);

    }, [expenses]);




    const handdleLogout = (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        handleSuccess("user loggedout Successful");
        setTimeout(() => {
            navigate('/login');
        }, 1000)
    }

    const addExpenses = async (data) => {
        try {
            const url = "http://localhost:8080/expenses";
            const headers = {
                headers: {
                    "Authorization": localStorage.getItem('token'),
                    "Content-Type": "application/json"
                },
                method: 'POST',
                body: JSON.stringify(data)

            }

            const response = await fetch(url, headers);
            if (response.status === 403) {
                navigate('/login');
            }

            const result = await response.json();
            console.log("result data", result.data);
            setExpenses(result.data);
            handleSuccess(result.message);




        } catch (err) {
            handleError(err);

        }


    }

    const fetchExpenses = async () => {
        try {

            const url = "http://localhost:8080/expenses";
            localStorage.getItem('token');
            const headers = {
                "Authorization": localStorage.getItem('token'),      //localStorage.getItem('token'),
                "Content-Type": "application/json"
            }
            const response = await fetch(url,
                { headers }
            );
            const result = await response.json();
            console.log(result);
            setExpenses(result.data.expenses);

        } catch (err) {

            handleError(err);

        }
    }
    useEffect(() => {
        fetchExpenses()
    }, [])

    const handleDeleteExpense = async (expenseId) => {

        try {
            const url = `http://localhost:8080/expenses/${expenseId}`;
            const headers = {
                headers: {
                    "Authorization": localStorage.getItem('token'),
                    "Content-Type": "application/json"
                },
                method: 'DELETE',

            }

            const response = await fetch(url, headers);
            if (response.status === 403) {
                navigate('/login');
                return;
            }

            const result = await response.json();
            console.log("result data", result.data);
            setExpenses(result.data.expenses);
            handleSuccess(result.message);
        } catch (err) {
            handleError(err);

        }



    }


    return (
        <div>
            <div className="user-section"> <h1>Wellcom{loggedInUser}</h1>

                <button onClick={handdleLogout}>Logout</button>
            </div>
            <ExpenseDetails
                incomeAmount={incomAmt}
                expenseAmount={expenseAmt} />
            <ExpensesTrackerFrom
                addExpenses={addExpenses} />
            <ExpensesTable
                expenses={expenses} handleDeleteExpense={handleDeleteExpense} />
            <ToastContainer />
        </div>

    )
}

export default Home;