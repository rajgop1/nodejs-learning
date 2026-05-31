const { default: mongoose } = require("mongoose")
const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const sendEmail = require("../utils/sendEmail")
const generateOTP = require("../utils/generateOTP")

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

        const otp = generateOTP()

        const user = await userModel.create({
            email,
            password: hashPassword,
            otp
        })

        const result = await sendEmail(email, otp)
        console.log("result email js", result)
        if(result !== "OK"){
            return res.status(400).json({
                error: result
            })
        }

        return res.status(201).json({
            message: "User created. Please verify the user."
        })
    }
    catch (err) {
        console.log("err", err)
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

    if(!user.isVerified){
        return res.status(401).json({
            message: "User is not verified yet."
        })
    }


    const token = jwt.sign({
        id: user._id,
        email: user.email,
        isVerified: user.isVerified
    }, process.env.JWT_SECRET, {
        expiresIn: "1d"
    })

    return res.json({
        token,
        message: "Signed in."
    })

}

async function verifyController(req, res) {
    const { email, otp } = req.body
    const user = await userModel.findOne({
        email
    })

    if(!user){
        return res.status(400).json({
            error: `User with ${email} email does not exist.`
        })
    }

    if(user.isVerified){
        return res.json({
            message: "User is already verified. Please proceed with signin."
        })
    }

    if (otp !== user.otp) {
        return res.status(400).json({
            error: "Incorrect OTP."
        })
    }

    await user.updateOne({
        isVerified: true,
        otp: null
    })

    return res.json({
        message: "User verified. Please log in."
    })

}

module.exports = {
    signupController,
    signinController,
    verifyController
}