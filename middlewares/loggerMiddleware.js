async function loggerMiddleware(req, res, next) {
    console.log({
        body: req.body,
        query: req.query,
        params: req.params
    })
    next()
}

module.exports = loggerMiddleware