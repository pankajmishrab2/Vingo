import mongoose from "mongoose";

const userName = new mongoose.Schema({
    fullName:{
        type: String,
        required: true,
    },
    email: {
        type : String,
        required: true,
        unique:true,
    },
    password: {
        type: String,
    },
    mobile: {
        type: String,
        required: true,
    },
    role:{
        type: string,
        enum: ["user", "deliveryBoy", "owner"],
        required: true
    },
}, {timestamps: true})

const User =new mongoose.model("user",userSchema) //this the model in database coming from userschema
export default User