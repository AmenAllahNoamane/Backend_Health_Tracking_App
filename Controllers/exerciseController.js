const exerciseModel=require("../models/exerciseModel");
const activityModel=require("../models/activityModel");
const userModel=require("../models/userModel");

module.exports.getAllExercise= async(req,res)=>{
    try {
        const Exercise=await exerciseModel.find().populate("userId");
        if(Exercise.length==0){
            throw new Error("Exercise not found");
            
        }




        res.status(200).json(Exercise)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}














module.exports.addExercise =async(req,res)=>{
    try {
        const{ userId,activityName,duration,date}=req.body;
        const activity=await activityModel.findOne({name:activityName});
    
        if(!activity){
            throw new Error("Activity not found");
        }
        
        const user=await userModel.findById(userId);
        console.log(user)
        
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
        activityName:activityName,
        duration,
        caloriesBurned,
        date:date|| new Date(),




    })

       const savedExercise=await newExercise.save();
       await userModel.findByIdAndUpdate(userId, { $push: { exercises: newExercise._id }});




        res.status(200).json(savedExercise);

    } catch (error) {
        res.status(500).json({message:error.message})
        
    }




}






module.exports.deleteExerciseById= async (req,res)=>{
    try {
        const {id} = req.params
        const exercise = await exerciseModel.findByIdAndDelete(id)
        console.log(exercise)
        
        if(!exercise){
            throw new Error("Exercise not found");            
        }
         await userModel.updateMany({}, { $pull: { exercises:exercise._id } });

        res.status(200).json(exercise)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}