import express from "express"

const authRouter=express.Router()

authRouter.post("/signup", signup)
authRouter.post("/signIn", signIn)
authRouter.get("/signOut", signOut)

export default authRouter
