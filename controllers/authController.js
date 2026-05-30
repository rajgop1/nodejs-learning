const { default: mongoose } = require("mongoose")
const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

async function signupController(req, res) {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({
            error: "Both Email and password is required."
        })
    }

    const doesUserExists = await userModel.findOne({
        email
    })

    if (doesUserExists) {
        return res.status(400).json({
            message: "Email already exists."
        })
    }

    try {

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            email,
            password: hashPassword
        })

        return res.json({
            message: "User is created"
        })
    }
    catch (err) {

        return res.status(400).json({
            error: err
        })

    }
}

async function signinController(req, res) {

    const { email, password } = req.body

    const user = await userModel.findOne({
        email
    })


    if (!user) {
        return res.status(401).json({
            message: "Invalid email."
        })
    }

    console.log("user", user)

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
        return res.status(401).json({
            message: "Invalid creds."
        })
    }


    const token = jwt.sign({
        id: user._id,
        email: user.email,
    }, process.env.JWT_SECRET, {
        expiresIn: "1d"
    })

    return res.json({
        token,
        message: "Signed in."
    })

}

module.exports = {
    signupController,
    signinController
}