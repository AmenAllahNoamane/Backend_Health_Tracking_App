const mongoose = require('mongoose');
const foodSchema=new mongoose.Schema({
    name:{type:String,require:true},
    calories:Number,
    category:String


})
module.exports=mongoose.model('Food',foodSchema)