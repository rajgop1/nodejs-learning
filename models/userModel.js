const { default: mongoose } = require("mongoose");

const user = new mongoose.Schema({
    email: {
        type: "String",
        required: true,
        unique: true
    },
    password: {
        type: "String",
        required: true
    },
    otp: {
        type: "String",
        required: true
    },
    isVerified: {
        type: "Boolean",
        default: false
    }

},{
    timestamps: true
})

module.exports = mongoose.model("user", user)