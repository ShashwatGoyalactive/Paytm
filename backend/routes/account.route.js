const express = require("express");
const { userMiddleware } = require("../middleware");
const accountRouter = express.Router();
const {Account} = require("../db");
const zod = require("zod");
const mongoose = require("mongoose");

accountRouter.get('/balance', userMiddleware, async (req, res) => {
    const userId = req.userId;

    try {
        const account = await Account.findOne({ userId });
        if (account) {
            res.status(200).json({
                balance: account.balance
            })
        } else {
            res.status(411).json({
                message: "Error while fetching balance"
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

const transferBody = zod.object({
    to: zod.string(),
    amount: zod.string()
})

accountRouter.post('/trasfer', userMiddleware, async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    const { to, amount } = req.body;
    const floatAmount = parseFloat(amount);
    try {
        const { data } = transferBody.safeParse({ to, amount });
    
        if (!data) {
            res.status(411).json({ message: "Invalid inputs" });
            return;
        }

        const userAccount = await Account.findOne({ userId: req.userId }).session(session);
        const toAccount = await Account.findOne({ userId: to }).session(session);

        if (!toAccount) {
            session.abortTransaction();
            res.status(411).json({ message: "Invalid account" });
            return;
        }

        if (userAccount.balance < amount) {
            session.abortTransaction();
            res.status(411).json({ message: "Insufficient balance" });
            return;
        }

        const userPrevBalance = userAccount.balance;
        const toPrevBalance = toAccount.balance;

        await Account.updateOne({ userId: req.userId }, { $inc: { balance:  - amount }}).session(session);
        await Account.updateOne({ userId: to }, {$inc: { balance:  amount} }).session(session);

        session.commitTransaction();
        res.status(200).json({ message: "Transfer successful" });
        return;


    } catch (error) {
        res.status(500).json({ message: error.message });
    }

})

module.exports = accountRouter;