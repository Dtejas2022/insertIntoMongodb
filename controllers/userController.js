const User = require("../models/userSchema");

const registerUser = async (req, res) => {
  try {
    const {Name, Email} = req.body;
    if(!Name || !Email){
      console.log("Name and Email required");
      return res.status(400).json({message:"Name and email required"})
    }

    const userExist = await User.findOne({Email});
    if (!userExist){
      const newUser = new User ({
        Name,
        Email,
      });
     const saveUser =  await newUser.save();
      return res.status(201).json({message:"user saved succesfuly"});
      console.log(saveUser);
    }
    else{
      return res.status(400).json({message:"User alredy exists"});
    }
  } catch (error) {
    console.error("Registration Error", error);
    return res.status(500).json({message:"registration faild"});
  }
}

module.exports = {registerUser};