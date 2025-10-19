const express = require("express");
const userRouter = express.Router();
const { userMiddleware } = require("../middleware");
const zod = require("zod");
const { User, Account } = require("../db");
const jwt = require("jsonwebtoken");


const signupBody = zod.object({
    firstName: zod.string().max(50),
    lastName: zod.string().max(50),
    email: zod.string().email(),
    password: zod.string().min(6)
})

userRouter.post('/signup', async (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    const { data } = signupBody.safeParse({ firstName, lastName, email, password });

    try {

        if (data) {
          const user = await User.create(data);
            const token = jwt.sign({
                userId: user._id
            }, process.env.JWT_SECRET);
        
            const account = await Account.create({
                userId: user._id,
                balance: 1 + (Math.random() * 10000).toFixed(2)
            })

            res.status(201).cookie("token", token).json({ message: "User created successfully", token });
        } else {
            res.status(411).json({ message: "Email already taken /Incorrect inputs" });
        }
    } catch (error) {
        res.json({ message: error.message });
    }
});

const signinBody = zod.object({
    email: zod.string().email(),
    password: zod.string().min(6)
})
userRouter.post('/signin', async (req, res) => {
    const { email, password } = req.body;
    
    try{
    const { data } = signinBody.safeParse({ email, password });

        if(!data){
            res.status(411).json({message : "Incorrect inputs"});
            return;
        }
        const user = await User.findOne({ email, password });
        if (user) {
            const token = jwt.sign({
                userId: user._id
            }, process.env.JWT_SECRET);

            res.status(200).cookie("token", token).json({
                token
            });
        } else {
            res.status(411).json({ message: "Error while logging in " });
        }
    } catch (error) {
        res.json({ message: error.message });
    }
    return;
});

const updateBody = zod.object({
    firstName: zod.string().min(3).optional(),
    lastName: zod.string().min(3).optional(),
    password: zod.string().min(6).optional()
})


userRouter.post('/update', userMiddleware, async (req, res) => {
    const userId = req.userId;
    try {
        const { data } = updateBody.safeParse(req.body);
        if(!data){
            res.status(411).json({ message: "Error while updating the information"});
            return;
        }
        const user = await User.findByIdAndUpdate(userId, req.body);

        if (user) {
            res.status(200).json({ message: "Updated successfully" });
        }
        else {
            res.status(411).json({ message: "Error while updating the information" });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
    return;
});


userRouter.get('/bulk' ,async (req ,res) =>{
    const filter = req.query.filter ||  "";

    try {
        const users = await User.find({
            $or : [{
                firstName : {
                    $regex : filter
                },
                lastName : {
                    $regex : filter
                }
            }]
        })
        console.log(users);
        res.json({user : users.map(user => ({
            firstName : user.firstName,
            lastName : user.lastName,
            email : user.email,
            _id : user._id
        }))});
    } catch (error) {
        res.status(500).json({message : error.message});
    }
})


module.exports = userRouter; 