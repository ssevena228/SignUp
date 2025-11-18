const UserModel = require("../Models/User.js");


const addExpenses = async (req, res) => {

    // res.send('addExpense');
    const body = req.body;

    const { _id } = req.user;
    console.log(body, _id);
    // res.send('success');

    try {
        const userData = await UserModel.findByIdAndUpdate(_id, //user_id
            {
                $push: { expenses: body }
            },
            { new: true, runValidators: true },
            // for returning the updated documents
        );
        return res.status(200).json({
            message: "Expanse Added SuccessFully",
            success: true,
            data: userData?.expenses

        });

    } catch (err) {
        return res.status(500).json({
            message: "Something went weong",
            error: err,
            success: false
        })
    }

}


const fetchExpenses = async (req, res) => {
    // res.send('fetchExpenses');
    const body = req.body;
    const { _id } = req.user;
    try {

        const userData = await UserModel.findById(_id).select('expenses');
        return res.status(200).json({
            message: "Fetched Expences successfully",
            success: true,
            data: userData  //?.expenses
        });


    } catch (err) {
        return res.status(500).json({
            message: "Something wrong",
            error: err,
            success: false
        })

    }


}


const deleteExpenses = async (req, res) => {
    // res.send("deleteExpences");

    const { _id } = req.user;
    const { expenseId } = req.params;

    try {
        const userData = await UserModel.findByIdAndUpdate(_id, {

            $pull: { expenses: { _id: expenseId } }
        },
            { new: true }  // for returning the updated documents

        );
        return res.status(200).json({
            message: "expencess Deleted Successfully",
            success: true,
            data: userData //?.expenses

        })

    } catch (err) {
        return res.status(500).json({
            message: "something is worng",
            error: err,
            success: false

        })
    }
}




module.exports = {
    addExpenses,
    fetchExpenses
    , deleteExpenses
}