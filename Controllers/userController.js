const userModel=require("../models/userModel");
module.exports.getAllUsers= async(req,res)=>{
    try {
        const userList=await userModel.find();
        if(userList.length==0){
            throw new Error("Users not found");
            
        }




        res.status(200).json(userList)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}
module.exports.addUser= async(req,res)=>{
    try {
        const {email, password, name, age, height, weight, gender, goal, activityLevel,waterGoal,role}=req.body;
        const roleClient="client";
        const newUser= new userModel({
            email,
            password,
            name,
            age,
            height,
            weight,
            gender,
            goal,
            activityLevel,
            waterGoal,
            role:roleClient



        });
        // console.log(newUser);
        newUser.caloriesGoal=newUser.calculateCaloriesNeeds();
        console.log(newUser);

        
        const savedUser=await newUser.save();




        res.status(200).json(savedUser);
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}

module.exports.addAdmin= async(req,res)=>{
    try {
        const {email, password, name, age, height, weight, gender, goal, activityLevel,waterGoal,role}=req.body;
        const roleClient="admin";
        const newUser= new userModel({
            email,
            password,
            name,
            age,
            height,
            weight,
            gender,
            goal,
            activityLevel,
            waterGoal,
            role:roleClient



        });
        // console.log(newUser);
        newUser.caloriesGoal=newUser.calculateCaloriesNeeds();
        console.log(newUser);

        
        const savedUser=await newUser.save();




        res.status(200).json(savedUser);
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}


