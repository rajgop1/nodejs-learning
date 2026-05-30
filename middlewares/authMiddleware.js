const jwt = require("jsonwebtoken")
async function authMiddleware(req, res, next) {

    const authorization = req.headers.authorization

    console.log("authorization", authorization)

    if (!authorization) {
        return res.status(401).json({
            error: "No token provided."
        })
    }

    try {
        const token = authorization.split(" ")[1]
        const isValidToken = jwt.verify(token, process.env.JWT_SECRET)
        console.log("isvalidToken", isValidToken)

        if (!isValidToken) {
            return res.status(403).json({
                error: "Invalid token or token expired"
            })
        }

        const user = jwt.decode(token)

        if(!user.isVerified){
            return res.status(403).json({
                error: "User is not verified yet."
            })
        }

        req.user = user

        next()
    } catch (err) {
        return res.status(400).json({
            error: err
        })
    }




}

module.exports = authMiddleware
