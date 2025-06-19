const activityModel=require("../models/activityModel");

module.exports.getAllActivity= async(req,res)=>{
    try {
        const Activity=await activityModel.find();
        if(Activity.length==0){
            throw new Error("Activity not found");
            
        }




        res.status(200).json(Activity)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}
module.exports.getActivityByName = async (req,res)=>{
    try {
        const {name} = req.body
        const activity = await activityModel.findOne({name})
        
        if(! activity){
            throw new Error("Activity not found");            
        }

        res.status(200).json(activity)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}





module.exports.addActivity= async(req,res)=>{
    try {
    const {
    name,
    met,
    category,
        }=req.body;
       
        const newActivity= new  activityModel({
           name,
           met,
           category,
        });
        // console.log(newUser);

        
        const savedActivity=await newActivity.save();




        res.status(200).json(savedActivity);
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}

module.exports.updateActivityById= async(req,res)=>{
    try {
        const {id}=req.params;
        const {name,met,category}=req.body;
        const activity=await activityModel.findById(id);
        if(!activity){
            throw new Error("Activity not found");
            
        }
      
        
        const activityUpdated= await activityModel.findByIdAndUpdate(
            id,
            {$set:{name,met,category
            }
        }
    )




        res.status(200).json(activityUpdated)
    } catch (error) {
        res.status(500).json({message:error.message})
        
    }
}








module.exports.deleteActivityById= async (req,res)=>{
    try {
        const {id} = req.params
        const activity = await activityModel.findByIdAndDelete(id)
        
        if(!activity){
            throw new Error("Activity not found");            
        }

        res.status(200).json(activity)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}