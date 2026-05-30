const userModel = require("../models/userModel")

async function usersController(req,res){
    try{
        const users = await userModel.find()    
        return res.json({
            data: users,
            status: 1
        })
    }
    catch(err){
        return res.status(400).json({
            error: err
        })
    }
}

module.exports = usersController