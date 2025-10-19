const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

mongoose.connect(process.env.DATABASE_URL);


const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minLength: 6
    },
    firstName: {
        type: String,
        required: true,
        trim: true,
        maxLength: 50
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        maxLength: 50
    }
}, {timestamps: true});


const accountSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    balance: {
        type: Number,
        default: 0,
        required : true
    }
}, {timestamps: true});




const User = mongoose.model("User", userSchema);
const Account = mongoose.model("Account", accountSchema);



module.exports = {User, Account};