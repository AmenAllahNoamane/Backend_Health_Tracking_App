const mongoose = require('mongoose');
const mealEntrySchema=new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
foods: [
{
foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Food' },
quantity: { type: Number, default: 1 } 
}
],
totalCalories:Number,
totalProtein:Number,
totalFat:Number,
totalCarbs:Number,
time:Date,
mealType:{type:String,enum:['breakfast', 'lunch', 'dinner', 'snack']}



})
module.exports = mongoose.model('MealEntry', mealEntrySchema);