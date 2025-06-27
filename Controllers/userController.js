const userModel=require("../models/userModel");
module.exports.getAllUsers= async(req,res)=>{
    try {
        const userList=await userModel.find().populate("exercises");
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

module.exports.addUserWithImage= async(req,res)=>{
    try {
        const userData={...req.body}
        userData.role="client"
        if(req.file){
            const {filename}=req.file
            userData.image_user=filename
        }
        const newUser= new userModel(userData);
        // console.log(newUser);
        newUser.caloriesGoal=newUser.calculateCaloriesNeeds();
        console.log(newUser);

        
        const savedUser=await newUser.save();




        res.status(200).json(savedUser);
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}






module.exports.getUserById= async(req,res)=>{
    try {
        const {id}=req.params;
        const user=await userModel.findById(id);
        if(!user){
            throw new Error("User not found");
            
        }




        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}

module.exports.getUserByEmail = async (req,res)=>{
    try {
        const {email} = req.body
        const user = await userModel.find({email:email })
        
        if(! user){
            throw new Error("User not found");            
        }

        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}


module.exports.updateUserById= async(req,res)=>{
    try {
        const {id}=req.params;
        const {name, age, height, weight, goal, activityLevel,waterGoal}=req.body;
        const user=await userModel.findById(id);
        if(!user){
            throw new Error("User not found");
            
        }
       const caloriesUpdated = user.caloriesGoal=user.calculateCaloriesNeeds();
        console.log(caloriesUpdated)
        const userUpdated= await userModel.findByIdAndUpdate(
            id,
            {$set:{name, age, height, weight, goal, activityLevel,waterGoal,

                caloriesGoal:caloriesUpdated

            }
        }
    )




        res.status(200).json(userUpdated)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}






module.exports.deleteUserById= async (req,res)=>{
    try {
        const {id} = req.params
        const user = await userModel.findByIdAndDelete(id)
        
        if(! user){
            throw new Error("User not found");            
        }

        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}
