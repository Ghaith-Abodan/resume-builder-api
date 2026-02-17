import mongoose from "mongoose";
import bcrypt from "bcrypt"
const UserSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true, unique:true,lowercase:true,trim:true},
    password:{type:String,required:true},
},{timestamps:true})

UserSchema.methods.comparePassword= async function(password){
    try{
     return   bcrypt.compareSync(password,this.password)
    }catch(error){
        throw new Error(error)
    }
  
   
}
UserSchema.pre('save', async function() {
    if (!this.isModified('password')) return;
    try{
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    }catch(error){
        throw new Error(error)
    }
  
   
});

const User=mongoose.model("User",UserSchema)

export default User