const mongoose = require('mongoose');
const activitySchema=new mongoose.Schema({
    name:{type:String,require:true,unique:true},
    met:{type:Number,require:true},
    category:String


})
module.exports=mongoose.model('Activity',activitySchema)