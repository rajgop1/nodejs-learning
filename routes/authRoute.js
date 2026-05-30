const { signupController, signinController } = require("../controllers/authController")

const router = require("express").Router()

const signupRoute = router.post("/signup", signupController)
const signinRoute = router.post("/signin", signinController)

module.exports = {
    signupRoute,
    signinRoute
}

