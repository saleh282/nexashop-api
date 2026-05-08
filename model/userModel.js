const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        minLength: [3, "must be 3 char or above"],
        maxLength: [20, "must be 20 char or below"],
        required: true
    },
    age: {
        type: Number,
    },
   email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
}
,
    password: {
        type: String,
        required: true,
        minLength: [6, "passowrd must be 6 char or above"],
        select:false
    },
    city: {
        type: String,
        minLength: [3, "must be 3 char or above"],
        maxLength: [20, "must be 20 char"],
    },

    isDeleted: {
        type: Boolean,
        default:false

    },
    deletedAt: {
        type: Date
    },
    role:{
        type:String,
        default:"user"
    }


}
 , {
    timestamps: true
    });
    

// UserSchema.index({
//     title:"text" ,
//     name:"text" ,
//     description:"text" 
// })

const User = mongoose.model("User", UserSchema);
module.exports = User;
