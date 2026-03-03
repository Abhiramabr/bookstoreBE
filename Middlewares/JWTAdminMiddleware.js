const jwt = require('jsonwebtoken')
const { modelName } = require('../Models/bookModel')

const JWTAdminMiddleware  = (req,res,next)=>{
    try {
        let token = req.headers.authorization.split(' ')[1]
        let decoded = jwt.verify(token,process.env.jwtSecret)
        if(decoded){
            if(decoded.userType=='Admin'){
                next()

            }else{
                res.status(401).json({message:"This operation can be only be done by admin"})
            }

        }else{
            console.log(error)
             res.status(403).json({message:"Invalid token, Please login again"})
            
        }
    } catch (error) {
        console.log(error)
        res.status(500).json("Something went wrong while validating token")
        
    }
}

module.exports = JWTAdminMiddleware