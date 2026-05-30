const express = require("express")
const app = express()
const dotenv = require("dotenv")
const { default: mongoose } = require("mongoose")
const { signinRoute, signupRoute } = require("./routes/authRoute")

dotenv.config()

const PORT = process.env.PORT
const MONGODB_URI = process.env.MONGODB_URI

app.use(express.json())
app.use("/api/auth", signupRoute)
app.use("/api/auth", signinRoute)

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
