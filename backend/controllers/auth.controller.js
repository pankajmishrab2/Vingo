import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import genToken from "../utils/token.js"
export const signup = async (req,res) => {
            try {
                const {fullName, email, password, role, mobile} = req.body
                const User =await User.findOne({email}) //this finds the same email and let system to know it already exist
                if(User){
                    return res.status(404).json({message: "user already exist."})
                }
                if(password.length<6){
                    return res.status(404).json({message: "password must be atleast 6 characters."})
                }
                if(mobile.length<10){
                    return res.status(404).json({message: "mobile number must having 10 digits."})
                }

                const hashedPassword= await bcrypt.hash(password,10) //10 is the number denotes the stronger level of password
                user = await User.create({
                    fullName,
                    email,
                    mobile,
                    role,
                    password: hashedPassword
                })
                const token= await genToken(user._id)
                res.cookies("token",token, {
                    secure: false,
                    sameSite:"strict",
                    maxAge:7*24*60*60*1000,
                    httpOnly:true
                })
                return res.status(201).json(user)

            } catch (error) {
                return res.status(500).json(`sign up error ${error}`)
            }
}

export const signIn = async (req,res) => {
            try {
                const {email, password} = req.body
                const User =await User.findOne({email}) //this finds the same email and let system to know it already exist
                if(!User){
                    return res.status(404).json({message: "user does not exist."})
                }
                
                const isMatch=await bcrypt.compare(password, user.password)
                if(!isMatch){
                    return res.status(400).json({message:"incorrect password"})
                }
                const token= await genToken(user._id)
                res.cookies("token",token, {
                    secure: false,
                    sameSite:"strict",
                    maxAge:7*24*60*60*1000,
                    httpOnly:true
                })
                return res.status(200).json(user)

            } catch (error) {
                return res.status(500).json(`sign up error ${error}`)
            }
}

export const signOut=async (req,) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({message:"log out successfully"})
    } catch (error) {
        return res.status(500).json(`sign out error ${error}`)
    }
}