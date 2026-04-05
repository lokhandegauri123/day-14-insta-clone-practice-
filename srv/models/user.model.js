const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        unique : [true , "username already exist"],
        required : true
    },
    email : {
        type : String,
        unique : [true , "email already exist"],
        required : true
    },
    password : {
        type : String,
        required : true
    },
    bio : {
        type : String,
        // default : ''
    },
    followers : [],
    profile_image : {
        type : String,
        default : "https://ik.imagekit.io/ndu2xecdf/default-avatar-social-media-display-600nw-2632690107.webp?updatedAt=1773251885668"
    }

})

const userModel = mongoose.model("user",userSchema)

module.exports = userModel