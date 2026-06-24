import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name: {type: String, required: true, trim: true},  //trim white space hta dega starting se aur end se
    email: {type: String, required: true, unique: true, lowercase: true, trim: true},  //unique kyuki har user ki email id alag honi chiye
    password: {type: String, required: true},
    plan: {type: String, enum: ["free", "pro"], default: "free"},  //enum kyuki sirf 2 hi plan allowed hai
    analysisCount: {type: Number, default: 0},
    lastAnalysisDate: {type: Date, default: null},
}, {timestamps: true})

const User= mongoose.model("User", userSchema)

export default User;
