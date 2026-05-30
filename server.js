const express = require("express")
const app = express()
const dotenv = require("dotenv")
const helmet = require("helmet")
const cors = require("cors")
const { default: mongoose } = require("mongoose")
const { signinRoute, signupRoute, verifyRoute } = require("./routes/authRoute")
const { getUsers } = require("./routes/userRoute")
const rateLimit = require("express-rate-limit")
const morgan = require("morgan")
const loggerMiddleware = require("./middlewares/loggerMiddleware")
dotenv.config()

const PORT = process.env.PORT
const MONGODB_URI = process.env.MONGODB_URI

app.use(helmet())
app.use(cors())
app.use(
    morgan("combined")
)

const MAX_LIMIT = 100
const MINUTES = 15 * 60 * 1000

const limiter = rateLimit({
    windowMs: MINUTES,
    max: MAX_LIMIT,
    message: "Too Many requests"
})

app.use(limiter)
app.use(express.json())
app.use(loggerMiddleware)
app.use("/api/auth", signupRoute)
app.use("/api/auth", signinRoute)
app.use("/api/auth", verifyRoute)
app.use("/api", getUsers)

async function connectMongoAndStartServer() {
    try {
        const result = await mongoose.connect(MONGODB_URI)
        app.listen(PORT, () => {
            console.log(`Server listening at http://localhost:${PORT}`)
        })
    }
    catch (err) {
        console.log("Mongoose error:", err)
    }
}

connectMongoAndStartServer()
