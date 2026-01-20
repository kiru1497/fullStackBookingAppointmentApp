const User = require("../models/appointment"); 

const addUser = async (req,res)=>{
    try {
        const {userName, email, phoneNumber} = req.body; 

        const user = await User.create({
            userName,
            email,
            phoneNumber
        })

        res.status(201).json(user); 
    } catch (error) {
        console.log(error); 
        res.status(500).json({ message: "Failed to create user"}); 
    }
}

const getAllUsers = async (req,res) =>{
    try {
        const users = await User.findAll();
        res.status(200).json(users); 
    } catch (error) {
        console.log(error); 
        res.status(500).json({message: "Failed to fetch users"}); 
    }
}

const getUsersPage = async (req, res) => {
  try {
    const users = await User.findAll();
    res.render("index", { users });
  }catch (error) {
  console.error(error);
  res.status(500).send(error.message);
};
}

module.exports = {
    addUser,
    getAllUsers,
    getUsersPage
}; 
