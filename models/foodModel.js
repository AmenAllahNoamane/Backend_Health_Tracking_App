const mongoose = require('mongoose');
const foodSchema=new mongoose.Schema({
    name:{type:String,require:true},
    calories:Number,
    category:String,
   // mealsUsedIn: [{ type: mongoose.Schema.Types.ObjectId, ref: 'MealEntry' }],
    protein: { type: Number, default: 0 }, // en grammes
    fat: { type: Number, default: 0 }, // en grammes
    carbs: { type: Number, default: 0 }



})
module.exports=mongoose.model('Food',foodSchema)