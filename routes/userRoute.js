const usersController = require("../controllers/usersController")
const authMiddleware = require("../middlewares/authMiddleware")

const router = require("express").Router()

const getUsers = router.get("/users", authMiddleware, usersController)

module.exports = {
    getUsers
}