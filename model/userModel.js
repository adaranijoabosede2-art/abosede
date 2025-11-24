import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
    {
    firstName:{
        type: String,
        required: true,
    },
    lastName:{
        type: String,
        required: true,
    },
    email: {
        type: String,
        require: true,
        unique: true,
    },
    password: {
        type: String,
        reqired: true,
    },
    age: {
        type: Number,
        required:true,
    },
},
{
 timestamps: true,   
}
);

const User = mongoose.model("user", userSchema);
export default User;
