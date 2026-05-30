const { signupController, signinController, verifyController } = require("../controllers/authController")
const authMiddleware = require("../middlewares/authMiddleware")

const router = require("express").Router()

const signupRoute = router.post("/signup", signupController)
const verifyRoute = router.post("/verify", verifyController)
const signinRoute = router.post("/signin", signinController)

module.exports = {
    signupRoute,
    signinRoute,
    verifyRoute
}

