const exerciseModel=require("../models/exerciseModel");
const activityModel=require("../models/activityModel");
const userModel=require("../models/userModel");

module.exports.addExercise =async(req,res)=>{
    try {
        const{ userId,activityName,duration,date}=req.body;
        const activity=await activityModel.findOne({name:activityName});
    
        if(!activity){
            throw new Error("Activity not found");
        }
        
        const user=await userModel.findById(userId);
        
        if(!user){
            throw new Error("User not found");
        }

        // Calcule les calories burned
    const met = activity.met;
    const weight = user.weight;
    const durationInHours = duration / 60;
    const caloriesBurned = Math.round(met * weight * durationInHours);

    const newExercise=new exerciseModel({
        userId:userId,
        activity:activityName,
        duration,
        caloriesBurned,
        date:date|| new Date(),




    })

       const savedExercise=await newExercise.save();




        res.status(200).json(savedExercise);

    } catch (error) {
        res.status(500).json({message:error.message})
        
    }




}