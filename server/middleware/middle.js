const jwt = require('jsonwebtoken')

module.exports = (req, res, next) => {
    try {
        let token = req.body.token
        if (!token) {
            return res.status(501).json({ message: "Un authorized access" })
        }
        let data = jwt.decode(token, "ToKeNpAsS")
        req.user = data.user
        next()
    }
    catch (err) {
        return res.status(500).json({ message: "Internal server error" })
    }
}