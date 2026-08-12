// user ko register krane ke liye

import User from "../models/User.js";
import brycpt from "bcrypt";
import jwt from "jsonwebtoken";

//JWT token generate krne ke liye function
const generateToken= (id)=>{
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "30d"})
}

// register user
export const register= async(req, res)=>{
    try{
        const {name, email, password}= req.body;

        if(!name || !email || !password) return res.status(400).json({
            success: false, message: "All fields are required"});

            // dekhna h ki user already h kya?
            const existingUser= await User.findOne({email})
            if(existingUser) return res.status(400).json({success: false, message: "User already exists"});

             // password of encrypt krne ke liye hash password
             const hashedPassword= await brycpt.hash(password, await brycpt.genSalt(10))

             //user bnana h
             const user= await User.create({name, email, password: hashedPassword})

             const token= generateToken(user._id);
             res.status(201).json({success: true, token, user})
    }catch(error){
        console.error("Register error:", error.message)
        res.status(500).json({success: false, message: "Server error"})
    }
}

// user ko login krane ke liye

export const login= async(req, res)=>{
    try{
        const {email, password}= req.body;

        if(!email || !password) return res.status(400).json({
            success: false, message: "All fields are required"});

            // dekhna h ki user already h kya?
            const user= await User.findOne({email})
            if(!user) return res.status(400).json({success: false, message: "Invaid credentials"});

            // password dekhna h
            const isMatch= await brycpt.compare(password, user.password)
            if(!isMatch){
                return res.status(400).json({success: false, message: "Invalid credentials"});
            }

             const token= generateToken(user._id);
             res.status(201).json({success: true, token, user})
    }catch(error){
        console.error("Register error:", error.message)
        res.status(500).json({success: false, message: "Server error"})
    }
}


// current user
export const getUser= async(req, res)=>{
    try{
        const user= await User.findById(req.userId).select("-password");
        if(!user){
            return res.status(400).json({success: false, message: "User not found"})
        }
        res.json({success: true, user})
    }catch(error){
        console.error("Get user error:", error.message)
        res.status(500).json({success: false, message: "Server error"})
    }
}
