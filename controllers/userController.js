const User=require('../models/User');

//Create
exports.createUser=async(req,res)=>{
    const user=new User(req.body);
    await user.save();
    res.json(user);
};

//Read
exports.getUsers=async(req,res)=>{
    const users=await User.find();
    res.json(users);
}

//Update
exports.updateUsers=async(req,res)=>{
    const user=await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(user);
}

//Delete
exports.deleteUser=async(req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    res.json({message:"User Deleted Successfully"});
}